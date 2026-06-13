const express = require("express");
const router = express.Router();
const prisma = require("../db");
const { verifyToken } = require("../middleware/authMiddleware");
const { logAction } = require("../utils/auditLogger");

router.use(verifyToken);

// GET /purchase-orders - Listing page with filters & search
router.get("/purchase-orders", async (req, res) => {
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
        whereClause.receiveDate = { lt: now };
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

    const purchaseOrders = await prisma.purchaseOrder.findMany({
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

    res.render("purchase-orders", {
      purchaseOrders,
      filters: { status, scope, search },
      success: req.query.success || null,
      error: req.query.error || null
    });
  } catch (error) {
    console.error("Purchase Orders fetch error:", error);
    res.status(500).render("error", {
      message: "Could not fetch Purchase Orders list.",
      status: 500,
      user: req.user
    });
  }
});

// GET /purchase-orders/new - Render new purchase order form
router.get("/purchase-orders/new", async (req, res) => {
  try {
    const contacts = await prisma.contact.findMany({ where: { type: "SUPPLIER" } });
    const users = await prisma.user.findMany();
    const products = await prisma.product.findMany();

    // Auto-generate reference
    const count = await prisma.purchaseOrder.count();
    const nextRef = `PO-${String(count + 1).padStart(4, "0")}`;

    res.render("purchase-order-form", {
      contacts,
      users,
      products,
      nextRef,
      error: null
    });
  } catch (error) {
    console.error("New Purchase Order Form Error:", error);
    res.status(500).render("error", {
      message: "Could not open new Purchase Order creator.",
      status: 500,
      user: req.user
    });
  }
});

// POST /purchase-orders - Handle Purchase Order creation
router.post("/purchase-orders", async (req, res) => {
  const { reference, contactId, assignedUserId, receiveDate, notes, productsList } = req.body;

  try {
    // Basic validation
    if (!reference || !contactId || !assignedUserId || !productsList || productsList.length === 0) {
      throw new Error("Missing required order fields or product lines.");
    }

    // Check duplicate reference
    const duplicate = await prisma.purchaseOrder.findUnique({
      where: { reference: reference.trim().toUpperCase() }
    });
    if (duplicate) {
      throw new Error(`Purchase Order reference "${reference}" already exists.`);
    }

    // Create the Purchase Order
    const parsedContactId = parseInt(contactId);
    const parsedUserId = parseInt(assignedUserId);
    const parsedReceive = receiveDate ? new Date(receiveDate) : null;

    const newPO = await prisma.purchaseOrder.create({
      data: {
        reference: reference.trim().toUpperCase(),
        contactId: parsedContactId,
        assignedUserId: parsedUserId,
        status: "DRAFT",
        receiveDate: parsedReceive,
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
      "PURCHASE_ORDER",
      newPO.reference,
      `Created Purchase Order for Supplier ID ${parsedContactId} with ${productsList.length} items.`
    );

    res.redirect("/purchase-orders?success=Purchase Order created successfully as DRAFT.");
  } catch (error) {
    console.error("Create Purchase Order Error:", error);
    try {
      const contacts = await prisma.contact.findMany({ where: { type: "SUPPLIER" } });
      const users = await prisma.user.findMany();
      const products = await prisma.product.findMany();
      res.render("purchase-order-form", {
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

// GET /purchase-orders/:id - View Purchase Order details
router.get("/purchase-orders/:id", async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    const purchaseOrder = await prisma.purchaseOrder.findUnique({
      where: { id: orderId },
      include: {
        contact: true,
        assignedUser: true,
        lines: {
          include: { product: true }
        }
      }
    });

    if (!purchaseOrder) {
      return res.status(404).render("error", { message: "Purchase Order not found.", status: 404, user: req.user });
    }

    res.render("purchase-order-detail", {
      purchaseOrder,
      success: req.query.success || null,
      error: req.query.error || null
    });
  } catch (error) {
    console.error("View Purchase Order Error:", error);
    res.status(500).render("error", {
      message: "Could not retrieve Purchase Order details.",
      status: 500,
      user: req.user
    });
  }
});

// POST /purchase-orders/:id/confirm - Confirm Purchase Order
router.post("/purchase-orders/:id/confirm", async (req, res) => {
  const orderId = parseInt(req.params.id);

  try {
    const order = await prisma.purchaseOrder.findUnique({
      where: { id: orderId }
    });

    if (!order) throw new Error("Order not found.");
    if (order.status !== "DRAFT") throw new Error("Only DRAFT orders can be confirmed.");

    await prisma.purchaseOrder.update({
      where: { id: orderId },
      data: { status: "CONFIRMED" }
    });

    await logAction(req.user.id, "CONFIRM", "PURCHASE_ORDER", order.reference, "Confirmed purchase order, pipeline stock registered.");
    res.redirect(`/purchase-orders/${orderId}?success=Purchase Order confirmed.`);
  } catch (error) {
    console.error("Confirm Purchase Order Error:", error);
    res.redirect(`/purchase-orders/${orderId}?error=${encodeURIComponent(error.message)}`);
  }
});

// POST /purchase-orders/:id/receive - Process receipt of items
router.post("/purchase-orders/:id/receive", async (req, res) => {
  const orderId = parseInt(req.params.id);
  const { receiveQtys } = req.body; // Map: lineId -> quantityToReceive

  try {
    const order = await prisma.purchaseOrder.findUnique({
      where: { id: orderId },
      include: { lines: { include: { product: true } } }
    });

    if (!order) throw new Error("Order not found.");
    if (order.status !== "CONFIRMED" && order.status !== "PARTIALLY_RECEIVED") {
      throw new Error("Only CONFIRMED or PARTIALLY_RECEIVED orders can be received.");
    }

    let allReceived = true;
    let anyReceived = false;

    // Process each line item receipt
    for (const line of order.lines) {
      const inputQty = parseInt(receiveQtys[line.id]) || 0;
      if (inputQty < 0) throw new Error("Received quantity cannot be negative.");
      
      const newReceivedTotal = line.receivedQty + inputQty;
      if (newReceivedTotal > line.quantity) {
        throw new Error(`Cannot receive more than ordered quantity of ${line.product.name}.`);
      }

      // Update line received quantity
      await prisma.purchaseOrderLine.update({
        where: { id: line.id },
        data: { receivedQty: newReceivedTotal }
      });

      // Update product inventory levels (Increment On-Hand ONLY)
      if (inputQty > 0) {
        anyReceived = true;
        await prisma.product.update({
          where: { id: line.productId },
          data: {
            onHandQty: { increment: inputQty }
          }
        });
      }

      if (newReceivedTotal < line.quantity) {
        allReceived = false;
      }
    }

    // Determine new order status
    let newStatus = order.status;
    if (allReceived) {
      newStatus = "RECEIVED";
    } else if (anyReceived || order.status === "PARTIALLY_RECEIVED") {
      newStatus = "PARTIALLY_RECEIVED";
    }

    await prisma.purchaseOrder.update({
      where: { id: orderId },
      data: { status: newStatus }
    });

    await logAction(
      req.user.id,
      "RECEIVE",
      "PURCHASE_ORDER",
      order.reference,
      `Received incoming stock shipments. New status: ${newStatus}`
    );

    res.redirect(`/purchase-orders/${orderId}?success=Receipt of products processed and inventory levels updated.`);
  } catch (error) {
    console.error("Process receipt error:", error);
    res.redirect(`/purchase-orders/${orderId}?error=${encodeURIComponent(error.message)}`);
  }
});

// POST /purchase-orders/:id/delete - Delete draft purchase order
router.post("/purchase-orders/:id/delete", async (req, res) => {
  const orderId = parseInt(req.params.id);

  try {
    const order = await prisma.purchaseOrder.findUnique({ where: { id: orderId } });
    if (!order) throw new Error("Order not found.");
    if (order.status !== "DRAFT") throw new Error("Only DRAFT orders can be deleted.");

    await prisma.purchaseOrder.delete({ where: { id: orderId } });

    await logAction(req.user.id, "DELETE", "PURCHASE_ORDER", order.reference, "Deleted draft purchase order.");
    res.redirect("/purchase-orders?success=Draft Purchase Order deleted.");
  } catch (error) {
    console.error("Delete Purchase Order Error:", error);
    res.redirect(`/purchase-orders/${orderId}?error=${encodeURIComponent(error.message)}`);
  }
});

module.exports = router;
