const express = require("express");
const router = express.Router();
const prisma = require("../db");
const { verifyToken } = require("../middleware/authMiddleware");
const { logAction } = require("../utils/auditLogger");

router.use(verifyToken);

// GET /manufacturing-orders - List with status and search filters
router.get("/manufacturing-orders", async (req, res) => {
  try {
    const { status, scope, search } = req.query;
    const userId = req.user.id;
    const now = new Date();

    let whereClause = {};

    if (scope === "my") {
      whereClause.assignedUserId = userId;
    }

    if (status) {
      if (status === "LATE") {
        whereClause.status = "CONFIRMED";
        whereClause.scheduledDate = { lt: now };
      } else {
        whereClause.status = status;
      }
    }

    if (search && search.trim() !== "") {
      const searchTrim = search.trim();
      whereClause.OR = [
        { reference: { contains: searchTrim, mode: "insensitive" } },
        { product: { name: { contains: searchTrim, mode: "insensitive" } } },
        { product: { sku: { contains: searchTrim, mode: "insensitive" } } }
      ];
    }

    const manufacturingOrders = await prisma.manufacturingOrder.findMany({
      where: whereClause,
      include: {
        product: true,
        bom: true,
        assignedUser: true
      },
      orderBy: { reference: "desc" }
    });

    res.render("manufacturing-orders", {
      manufacturingOrders,
      filters: { status, scope, search },
      success: req.query.success || null,
      error: req.query.error || null
    });
  } catch (error) {
    console.error("Fetch MOs list error:", error);
    res.status(500).render("error", {
      message: "Could not fetch Manufacturing Orders.",
      status: 500,
      user: req.user
    });
  }
});

// GET /manufacturing-orders/new - Form to create a new MO
router.get("/manufacturing-orders/new", async (req, res) => {
  try {
    const boms = await prisma.billOfMaterial.findMany({
      include: { product: true }
    });
    const users = await prisma.user.findMany();
    const products = await prisma.product.findMany({
      where: { procurementType: "MANUFACTURE" }
    });

    // Auto-generate reference
    const count = await prisma.manufacturingOrder.count();
    const nextRef = `MO-${String(count + 1).padStart(4, "0")}`;

    res.render("manufacturing-order-form", {
      boms,
      users,
      products,
      nextRef,
      error: null
    });
  } catch (error) {
    console.error("Load MO creator form error:", error);
    res.status(500).render("error", {
      message: "Could not open Manufacturing Order form.",
      status: 500,
      user: req.user
    });
  }
});

// POST /manufacturing-orders - Save new MO
router.post("/manufacturing-orders", async (req, res) => {
  const { reference, productId, bomId, assignedUserId, quantity, scheduledDate, notes } = req.body;

  try {
    if (!reference || !productId || !assignedUserId || !quantity) {
      throw new Error("Missing required manufacturing order fields.");
    }

    // Check duplicate reference
    const duplicate = await prisma.manufacturingOrder.findUnique({
      where: { reference: reference.trim().toUpperCase() }
    });
    if (duplicate) {
      throw new Error(`Manufacturing Order reference "${reference}" already exists.`);
    }

    const parsedProductId = parseInt(productId);
    const parsedBOMId = bomId ? parseInt(bomId) : null;
    const parsedUserId = parseInt(assignedUserId);
    const parsedQty = parseInt(quantity);
    const parsedSched = scheduledDate ? new Date(scheduledDate) : null;

    const newMO = await prisma.manufacturingOrder.create({
      data: {
        reference: reference.trim().toUpperCase(),
        productId: parsedProductId,
        bomId: parsedBOMId,
        assignedUserId: parsedUserId,
        quantity: parsedQty,
        scheduledDate: parsedSched,
        notes: notes ? notes.trim() : null,
        status: "DRAFT"
      },
      include: { product: true }
    });

    await logAction(
      req.user.id,
      "CREATE",
      "MO",
      newMO.reference,
      `Created Manufacturing Order for product ${newMO.product.sku} (Quantity: ${parsedQty}).`
    );

    res.redirect("/manufacturing-orders?success=Manufacturing Order created successfully as DRAFT.");
  } catch (error) {
    console.error("Create MO error:", error);
    try {
      const boms = await prisma.billOfMaterial.findMany({ include: { product: true } });
      const users = await prisma.user.findMany();
      const products = await prisma.product.findMany({ where: { procurementType: "MANUFACTURE" } });
      res.render("manufacturing-order-form", {
        boms,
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

// GET /manufacturing-orders/:id - View details
router.get("/manufacturing-orders/:id", async (req, res) => {
  try {
    const moId = parseInt(req.params.id);
    const mo = await prisma.manufacturingOrder.findUnique({
      where: { id: moId },
      include: {
        product: true,
        assignedUser: true,
        bom: {
          include: {
            lines: {
              include: { product: true }
            }
          }
        }
      }
    });

    if (!mo) {
      return res.status(404).render("error", { message: "Manufacturing Order not found.", status: 404, user: req.user });
    }

    res.render("manufacturing-order-detail", {
      mo,
      success: req.query.success || null,
      error: req.query.error || null
    });
  } catch (error) {
    console.error("View MO Error:", error);
    res.status(500).render("error", {
      message: "Could not retrieve Manufacturing Order details.",
      status: 500,
      user: req.user
    });
  }
});

// POST /manufacturing-orders/:id/confirm - Confirm MO (Reserves raw components)
router.post("/manufacturing-orders/:id/confirm", async (req, res) => {
  const moId = parseInt(req.params.id);

  try {
    const mo = await prisma.manufacturingOrder.findUnique({
      where: { id: moId },
      include: {
        bom: {
          include: { lines: true }
        }
      }
    });

    if (!mo) throw new Error("MO not found.");
    if (mo.status !== "DRAFT") throw new Error("Only DRAFT MOs can be confirmed.");

    // Update status to CONFIRMED
    await prisma.manufacturingOrder.update({
      where: { id: moId },
      data: { status: "CONFIRMED" }
    });

    // Reserve components from stock (increase raw product reservedQty)
    if (mo.bom) {
      for (const line of mo.bom.lines) {
        const requiredQty = line.quantity * mo.quantity;
        await prisma.product.update({
          where: { id: line.productId },
          data: {
            reservedQty: { increment: requiredQty }
          }
        });
      }
    }

    await logAction(req.user.id, "CONFIRM", "MO", mo.reference, "Confirmed MO, raw components reserved in warehouse.");
    res.redirect(`/manufacturing-orders/${moId}?success=Manufacturing Order confirmed and raw materials reserved.`);
  } catch (error) {
    console.error("Confirm MO error:", error);
    res.redirect(`/manufacturing-orders/${moId}?error=${encodeURIComponent(error.message)}`);
  }
});

// POST /manufacturing-orders/:id/start - Start assembly
router.post("/manufacturing-orders/:id/start", async (req, res) => {
  const moId = parseInt(req.params.id);

  try {
    const mo = await prisma.manufacturingOrder.findUnique({ where: { id: moId } });
    if (!mo) throw new Error("MO not found.");
    if (mo.status !== "CONFIRMED") throw new Error("Only CONFIRMED MOs can be started.");

    await prisma.manufacturingOrder.update({
      where: { id: moId },
      data: { status: "IN_PROGRESS" }
    });

    await logAction(req.user.id, "START", "MO", mo.reference, "Assembly started.");
    res.redirect(`/manufacturing-orders/${moId}?success=Manufacturing assembly started.`);
  } catch (error) {
    console.error("Start MO error:", error);
    res.redirect(`/manufacturing-orders/${moId}?error=${encodeURIComponent(error.message)}`);
  }
});

// POST /manufacturing-orders/:id/close - Mark as close (ready to complete)
router.post("/manufacturing-orders/:id/close", async (req, res) => {
  const moId = parseInt(req.params.id);

  try {
    const mo = await prisma.manufacturingOrder.findUnique({ where: { id: moId } });
    if (!mo) throw new Error("MO not found.");
    if (mo.status !== "IN_PROGRESS") throw new Error("Only IN_PROGRESS MOs can be marked to close.");

    await prisma.manufacturingOrder.update({
      where: { id: moId },
      data: { status: "TO_CLOSE" }
    });

    await logAction(req.user.id, "MARK_CLOSE", "MO", mo.reference, "Assembly completed, marked to close.");
    res.redirect(`/manufacturing-orders/${moId}?success=Manufacturing marked as ready to close.`);
  } catch (error) {
    console.error("Close MO error:", error);
    res.redirect(`/manufacturing-orders/${moId}?error=${encodeURIComponent(error.message)}`);
  }
});

// POST /manufacturing-orders/:id/done - Complete MO (Produce finished goods, consume components)
router.post("/manufacturing-orders/:id/done", async (req, res) => {
  const moId = parseInt(req.params.id);

  try {
    const mo = await prisma.manufacturingOrder.findUnique({
      where: { id: moId },
      include: {
        bom: {
          include: { lines: true }
        }
      }
    });

    if (!mo) throw new Error("MO not found.");
    if (mo.status !== "TO_CLOSE") throw new Error("Only TO_CLOSE MOs can be completed.");

    // Update status to DONE
    await prisma.manufacturingOrder.update({
      where: { id: moId },
      data: { status: "DONE" }
    });

    // Produce finished product (increment onHandQty)
    await prisma.product.update({
      where: { id: mo.productId },
      data: {
        onHandQty: { increment: mo.quantity }
      }
    });

    // Consume raw materials (decrement onHandQty and reservedQty)
    if (mo.bom) {
      for (const line of mo.bom.lines) {
        const consumedQty = line.quantity * mo.quantity;
        await prisma.product.update({
          where: { id: line.productId },
          data: {
            onHandQty: { decrement: consumedQty },
            reservedQty: { decrement: consumedQty }
          }
        });
      }
    }

    await logAction(
      req.user.id,
      "DONE",
      "MO",
      mo.reference,
      `Manufacturing Order completed. Produced ${mo.quantity} finished items and consumed raw materials.`
    );

    res.redirect(`/manufacturing-orders/${moId}?success=Manufacturing Order complete. Finished goods pushed to inventory.`);
  } catch (error) {
    console.error("Complete MO error:", error);
    res.redirect(`/manufacturing-orders/${moId}?error=${encodeURIComponent(error.message)}`);
  }
});

// POST /manufacturing-orders/:id/delete - Delete draft MO
router.post("/manufacturing-orders/:id/delete", async (req, res) => {
  const moId = parseInt(req.params.id);

  try {
    const mo = await prisma.manufacturingOrder.findUnique({ where: { id: moId } });
    if (!mo) throw new Error("MO not found.");
    if (mo.status !== "DRAFT") throw new Error("Only DRAFT MOs can be deleted.");

    await prisma.manufacturingOrder.delete({ where: { id: moId } });

    await logAction(req.user.id, "DELETE", "MO", mo.reference, "Deleted draft manufacturing order.");
    res.redirect("/manufacturing-orders?success=Draft Manufacturing Order deleted.");
  } catch (error) {
    console.error("Delete MO Error:", error);
    res.redirect(`/manufacturing-orders/${moId}?error=${encodeURIComponent(error.message)}`);
  }
});

module.exports = router;
