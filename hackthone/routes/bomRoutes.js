const express = require("express");
const router = express.Router();
const prisma = require("../db");
const { verifyToken } = require("../middleware/authMiddleware");
const { logAction } = require("../utils/auditLogger");

router.use(verifyToken);

// GET /bom - List all Bills of Materials
router.get("/bom", async (req, res) => {
  try {
    const boms = await prisma.billOfMaterial.findMany({
      include: {
        product: true,
        lines: {
          include: { product: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    res.render("bom-list", {
      boms,
      success: req.query.success || null,
      error: req.query.error || null
    });
  } catch (error) {
    console.error("Fetch BOMs list error:", error);
    res.status(500).render("error", {
      message: "Could not fetch Bills of Materials.",
      status: 500,
      user: req.user
    });
  }
});

// GET /bom/new - Form to create a new BOM
router.get("/bom/new", async (req, res) => {
  try {
    const manufactureProducts = await prisma.product.findMany({
      where: { procurementType: "MANUFACTURE" }
    });
    const purchaseProducts = await prisma.product.findMany({
      where: { procurementType: "PURCHASE" }
    });
    res.render("bom-form", {
      manufactureProducts,
      purchaseProducts,
      error: null
    });
  } catch (error) {
    console.error("Load new BOM form error:", error);
    res.status(500).render("error", {
      message: "Could not open BOM builder form.",
      status: 500,
      user: req.user
    });
  }
});

// POST /bom - Save new Bill of Materials
router.post("/bom", async (req, res) => {
  const { name, productId, quantity, components } = req.body;

  try {
    if (!name || !productId || !quantity || !components || components.length === 0) {
      throw new Error("Missing required BOM fields or component lines.");
    }

    const parsedProductId = parseInt(productId);
    const parsedQty = parseInt(quantity);

    const newBOM = await prisma.billOfMaterial.create({
      data: {
        name: name.trim(),
        productId: parsedProductId,
        quantity: parsedQty,
        lines: {
          create: components.map(comp => ({
            productId: parseInt(comp.productId),
            quantity: parseInt(comp.quantity)
          }))
        }
      },
      include: { product: true }
    });

    await logAction(
      req.user.id,
      "CREATE",
      "BOM",
      newBOM.name,
      `Created Bill of Materials for product: ${newBOM.product.sku}`
    );

    res.redirect("/bom?success=Bill of Materials created successfully.");
  } catch (error) {
    console.error("Create BOM error:", error);
    try {
      const manufactureProducts = await prisma.product.findMany({
        where: { procurementType: "MANUFACTURE" }
      });
      const purchaseProducts = await prisma.product.findMany({
        where: { procurementType: "PURCHASE" }
      });
      res.render("bom-form", {
        manufactureProducts,
        purchaseProducts,
        error: error.message
      });
    } catch (e) {
      res.status(500).send("Critical error loading form state.");
    }
  }
});

// GET /bom/:id - View BOM details
router.get("/bom/:id", async (req, res) => {
  try {
    const bomId = parseInt(req.params.id);
    const bom = await prisma.billOfMaterial.findUnique({
      where: { id: bomId },
      include: {
        product: true,
        lines: {
          include: { product: true }
        }
      }
    });

    if (!bom) {
      return res.status(404).render("error", { message: "Bill of Materials not found.", status: 404, user: req.user });
    }

    res.render("bom-detail", {
      bom,
      success: req.query.success || null,
      error: req.query.error || null
    });
  } catch (error) {
    console.error("View BOM Error:", error);
    res.status(500).render("error", {
      message: "Could not retrieve Bill of Materials details.",
      status: 500,
      user: req.user
    });
  }
});

// POST /bom/:id/delete - Delete BOM record
router.post("/bom/:id/delete", async (req, res) => {
  const bomId = parseInt(req.params.id);

  try {
    const bom = await prisma.billOfMaterial.findUnique({ where: { id: bomId } });
    if (!bom) throw new Error("BOM not found.");

    await prisma.billOfMaterial.delete({ where: { id: bomId } });

    await logAction(req.user.id, "DELETE", "BOM", bom.name, `Deleted Bill of Materials ID ${bomId}`);
    res.redirect("/bom?success=Bill of Materials deleted.");
  } catch (error) {
    console.error("Delete BOM error:", error);
    res.redirect(`/bom/${bomId}?error=${encodeURIComponent(error.message)}`);
  }
});

module.exports = router;
