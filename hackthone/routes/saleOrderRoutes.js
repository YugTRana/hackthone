const express = require("express");
const router = express.Router();
const prisma = require("../db");
const { verifyToken } = require("../middleware/authMiddleware");
const { logAction } = require("../utils/auditLogger");

router.use(verifyToken);

// GET /sale-orders - Listing page with filters & search
router.get("/sale-orders", async (req, res) => {
  try {
    const { status, scope, search } = req.query;
    const userId = req.user.id;
    const now = new Date();

    // Base query
    let whereClause = {};

    // Filter by Assigned User (scope=my)
    if (scope === "my") {
      whereClause.assignedUserId = userId;
    }

    // Filter by Status / Late
    if (status) {
      if (status === "LATE") {
        whereClause.status = "CONFIRMED";
        whereClause.deliveryDate = { lt: now };
      } else {
        whereClause.status = status;
      }
    }

    // Search query (matches reference, contact name, contact email)
    if (search && search.trim() !== "") {
      const searchTrim = search.trim();
      whereClause.OR = [
        { reference: { contains: searchTrim, mode: "insensitive" } },
        { contact: { name: { contains: searchTrim, mode: "insensitive" } } },
        { contact: { email: { contains: searchTrim, mode: "insensitive" } } }
      ];
    }

    const saleOrders = await prisma.saleOrder.findMany({
      where: whereClause,
      include: {
        contact: true,
        assignedUser: true,
        lines: {
          include: { product: true }
        }
      },
      orderBy: { reference: "desc" }
    });

    res.render("sale-orders", {
      saleOrders,
      filters: { status, scope, search },
      success: req.query.success || null,
      error: req.query.error || null
    });
  } catch (error) {
    console.error("Sale Orders fetch error:", error);
    res.status(500).render("error", {
      message: "Could not fetch Sale Orders list.",
      status: 500,
      user: req.user
    });
  }
});

// GET /sale-orders/new - Render new sale order form
router.get("/sale-orders/new", async (req, res) => {
  try {
    const contacts = await prisma.contact.findMany({ where: { type: "CUSTOMER" } });
    const users = await prisma.user.findMany();
    const products = await prisma.product.findMany();

    // Auto-generate reference
    const count = await prisma.saleOrder.count();
    const nextRef = `SO-${String(count + 1).padStart(4, "0")}`;

    res.render("sale-order-form", {
      contacts,
      users,
      products,
      nextRef,
      error: null
    });
  } catch (error) {
    console.error("New Sale Order Form Error:", error);
    res.status(500).render("error", {
      message: "Could not open new Sale Order creator.",
      status: 500,
      user: req.user
    });
  }
});

// POST /sale-orders - Handle Sale Order creation
router.post("/sale-orders", async (req, res) => {
  const { reference, contactId, assignedUserId, deliveryDate, notes, productsList } = req.body;

  try {
    // Basic validation
    if (!reference || !contactId || !assignedUserId || !productsList || productsList.length === 0) {
      throw new Error("Missing required order fields or product lines.");
    }

    // Check duplicate reference
    const duplicate = await prisma.saleOrder.findUnique({
      where: { reference: reference.trim().toUpperCase() }
    });
    if (duplicate) {
      throw new Error(`Sale Order reference "${reference}" already exists.`);
    }

    // Create the Sale Order
    const parsedContactId = parseInt(contactId);
    const parsedUserId = parseInt(assignedUserId);
    const parsedDelivery = deliveryDate ? new Date(deliveryDate) : null;

    const newSO = await prisma.saleOrder.create({
      data: {
        reference: reference.trim().toUpperCase(),
        contactId: parsedContactId,
        assignedUserId: parsedUserId,
        status: "DRAFT",
        deliveryDate: parsedDelivery,
        notes: notes ? notes.trim() : null,
        lines: {
          create: productsList.map(line => ({
            productId: parseInt(line.productId),
            quantity: parseInt(line.quantity),
            unitPrice: parseFloat(line.unitPrice)
          }))
        }
      }
    });

    await logAction(
      req.user.id,
      "CREATE",
      "SALE_ORDER",
      newSO.reference,
      `Created Sale Order for Contact ID ${parsedContactId} with ${productsList.length} items.`
    );

    res.redirect("/sale-orders?success=Sale Order created successfully as DRAFT.");
  } catch (error) {
    console.error("Create Sale Order Error:", error);
    // Reload form on error
    try {
      const contacts = await prisma.contact.findMany({ where: { type: "CUSTOMER" } });
      const users = await prisma.user.findMany();
      const products = await prisma.product.findMany();
      res.render("sale-order-form", {
        contacts,
        users,
        products,
        nextRef: reference || "",
        error: error.message
      });
    } catch (e) {
      res.status(500).send("Critical error loading form state.");
    }
  }
});

// GET /sale-orders/:id - View Sale Order details
router.get("/sale-orders/:id", async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    const saleOrder = await prisma.saleOrder.findUnique({
      where: { id: orderId },
      include: {
        contact: true,
        assignedUser: true,
        lines: {
          include: { product: true }
        }
      }
    });

    if (!saleOrder) {
      return res.status(404).render("error", { message: "Sale Order not found.", status: 404, user: req.user });
    }

    res.render("sale-order-detail", {
      saleOrder,
      success: req.query.success || null,
      error: req.query.error || null
    });
  } catch (error) {
    console.error("View Sale Order Error:", error);
    res.status(500).render("error", {
      message: "Could not retrieve Sale Order details.",
      status: 500,
      user: req.user
    });
  }
});

// POST /sale-orders/:id/confirm - Confirm Sale Order (reserves stock)
router.post("/sale-orders/:id/confirm", async (req, res) => {
  const orderId = parseInt(req.params.id);

  try {
    const order = await prisma.saleOrder.findUnique({
      where: { id: orderId },
      include: { lines: { include: { product: true } } }
    });

    if (!order) throw new Error("Order not found.");
    if (order.status !== "DRAFT") throw new Error("Only DRAFT orders can be confirmed.");

    // Update status to CONFIRMED
    await prisma.saleOrder.update({
      where: { id: orderId },
      data: { status: "CONFIRMED" }
    });

    // Update reserved quantities on products
    for (const line of order.lines) {
      await prisma.product.update({
        where: { id: line.productId },
        data: {
          reservedQty: { increment: line.quantity }
        }
      });
    }

    await logAction(req.user.id, "CONFIRM", "SALE_ORDER", order.reference, "Confirmed sale order, reserving stock.");
    res.redirect(`/sale-orders/${orderId}?success=Sale Order confirmed and stock reserved.`);
  } catch (error) {
    console.error("Confirm Sale Order Error:", error);
    res.redirect(`/sale-orders/${orderId}?error=${encodeURIComponent(error.message)}`);
  }
});

// POST /sale-orders/:id/deliver - Process delivery of items
router.post("/sale-orders/:id/deliver", async (req, res) => {
  const orderId = parseInt(req.params.id);
  const { deliveryQtys } = req.body; // Map: lineId -> quantityToDeliver

  try {
    const order = await prisma.saleOrder.findUnique({
      where: { id: orderId },
      include: { lines: { include: { product: true } } }
    });

    if (!order) throw new Error("Order not found.");
    if (order.status !== "CONFIRMED" && order.status !== "PARTIALLY_DELIVERED") {
      throw new Error("Only CONFIRMED or PARTIALLY_DELIVERED orders can be delivered.");
    }

    let allDelivered = true;
    let anyDelivered = false;

    // Process each line item delivery
    for (const line of order.lines) {
      const inputQty = parseInt(deliveryQtys[line.id]) || 0;
      if (inputQty < 0) throw new Error("Delivery quantity cannot be negative.");
      
      const newDeliveredTotal = line.deliveredQty + inputQty;
      if (newDeliveredTotal > line.quantity) {
        throw new Error(`Cannot deliver more than ordered quantity of ${line.product.name}.`);
      }

      // Update line delivered quantity
      await prisma.saleOrderLine.update({
        where: { id: line.id },
        data: { deliveredQty: newDeliveredTotal }
      });

      // Update product inventory levels (Decrement On-Hand and Reserved)
      if (inputQty > 0) {
        anyDelivered = true;
        await prisma.product.update({
          where: { id: line.productId },
          data: {
            onHandQty: { decrement: inputQty },
            reservedQty: { decrement: inputQty }
          }
        });
      }

      if (newDeliveredTotal < line.quantity) {
        allDelivered = false;
      }
    }

    // Determine new order status
    let newStatus = order.status;
    if (allDelivered) {
      newStatus = "DELIVERED";
    } else if (anyDelivered || order.status === "PARTIALLY_DELIVERED") {
      newStatus = "PARTIALLY_DELIVERED";
    }

    await prisma.saleOrder.update({
      where: { id: orderId },
      data: { status: newStatus }
    });

    await logAction(
      req.user.id,
      "DELIVER",
      "SALE_ORDER",
      order.reference,
      `Delivered items. New status: ${newStatus}`
    );

    res.redirect(`/sale-orders/${orderId}?success=Delivery quantities processed successfully.`);
  } catch (error) {
    console.error("Process delivery error:", error);
    res.redirect(`/sale-orders/${orderId}?error=${encodeURIComponent(error.message)}`);
  }
});

// POST /sale-orders/:id/delete - Delete draft sale order
router.post("/sale-orders/:id/delete", async (req, res) => {
  const orderId = parseInt(req.params.id);

  try {
    const order = await prisma.saleOrder.findUnique({ where: { id: orderId } });
    if (!order) throw new Error("Order not found.");
    if (order.status !== "DRAFT") throw new Error("Only DRAFT orders can be deleted.");

    await prisma.saleOrder.delete({ where: { id: orderId } });

    await logAction(req.user.id, "DELETE", "SALE_ORDER", order.reference, "Deleted draft sale order.");
    res.redirect("/sale-orders?success=Draft Sale Order deleted.");
  } catch (error) {
    console.error("Delete Sale Order Error:", error);
    res.redirect(`/sale-orders/${orderId}?error=${encodeURIComponent(error.message)}`);
  }
});

module.exports = router;
