const express = require("express");
const router = express.Router();
const prisma = require("../db");
const { verifyToken } = require("../middleware/authMiddleware");

// Ensure all product and inventory routes are protected by auth middleware
router.use(verifyToken);

// GET /products - Product listing
router.get("/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" }
    });

    // Compute Free-To-Use quantity dynamically
    const productsWithFreeQty = products.map(product => ({
      ...product,
      freeToUseQty: product.onHandQty - product.reservedQty
    }));

    res.render("products", {
      products: productsWithFreeQty,
      error: null,
      success: null
    });
  } catch (error) {
    console.error("Products render error:", error);
    res.status(500).render("error", {
      message: "Unable to retrieve products list.",
      status: 500,
      user: req.user
    });
  }
});

// POST /products - Create a new product
router.post("/products", async (req, res) => {
  let { sku, name, description, price, procurementType, onHandQty, reservedQty } = req.body;

  // Validate fields
  if (!sku || !name) {
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    return res.render("products", {
      products: products.map(p => ({ ...p, freeToUseQty: p.onHandQty - p.reservedQty })),
      error: "SKU and Name are required.",
      success: null
    });
  }

  // Parse numeric values
  const parsedPrice = parseFloat(price) || 0.0;
  const parsedOnHand = parseInt(onHandQty, 10) || 0;
  const parsedReserved = parseInt(reservedQty, 10) || 0;

  if (parsedPrice < 0 || parsedOnHand < 0 || parsedReserved < 0) {
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    return res.render("products", {
      products: products.map(p => ({ ...p, freeToUseQty: p.onHandQty - p.reservedQty })),
      error: "Price, On-Hand, and Reserved quantities cannot be negative.",
      success: null
    });
  }

  const normalizedSku = sku.toUpperCase().trim();

  try {
    // Check duplicate SKU
    const existing = await prisma.product.findUnique({
      where: { sku: normalizedSku }
    });

    if (existing) {
      const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
      return res.render("products", {
        products: products.map(p => ({ ...p, freeToUseQty: p.onHandQty - p.reservedQty })),
        error: `A product with SKU "${normalizedSku}" already exists.`,
        success: null
      });
    }

    // Save product
    await prisma.product.create({
      data: {
        sku: normalizedSku,
        name: name.trim(),
        description: description ? description.trim() : null,
        price: parsedPrice,
        procurementType: procurementType === "MANUFACTURE" ? "MANUFACTURE" : "PURCHASE",
        onHandQty: parsedOnHand,
        reservedQty: parsedReserved
      }
    });

    // Refresh products list
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    res.render("products", {
      products: products.map(p => ({ ...p, freeToUseQty: p.onHandQty - p.reservedQty })),
      error: null,
      success: `Product "${normalizedSku}" created successfully!`
    });
  } catch (error) {
    console.error("Create product error:", error);
    res.status(500).render("error", {
      message: "Internal server error creating product.",
      status: 500,
      user: req.user
    });
  }
});

// GET /products/:id - Product detail page
router.get("/products/:id", async (req, res) => {
  const productId = parseInt(req.params.id, 10);
  if (isNaN(productId)) {
    return res.status(404).render("error", { message: "Invalid product ID", status: 404, user: req.user });
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      return res.status(404).render("error", { message: "Product not found", status: 404, user: req.user });
    }

    const productWithFreeQty = {
      ...product,
      freeToUseQty: product.onHandQty - product.reservedQty
    };

    res.render("product-detail", {
      product: productWithFreeQty,
      error: null,
      success: null
    });
  } catch (error) {
    console.error("View product detail error:", error);
    res.status(500).render("error", {
      message: "Error fetching product details.",
      status: 500,
      user: req.user
    });
  }
});

// POST /products/:id - Update product details
router.post("/products/:id", async (req, res) => {
  const productId = parseInt(req.params.id, 10);
  if (isNaN(productId)) {
    return res.status(404).render("error", { message: "Invalid product ID", status: 404, user: req.user });
  }

  let { name, description, price, procurementType, onHandQty, reservedQty } = req.body;

  if (!name) {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    return res.render("product-detail", {
      product: { ...product, freeToUseQty: product.onHandQty - product.reservedQty },
      error: "Product Name is required.",
      success: null
    });
  }

  const parsedPrice = parseFloat(price) || 0.0;
  const parsedOnHand = parseInt(onHandQty, 10) || 0;
  const parsedReserved = parseInt(reservedQty, 10) || 0;

  if (parsedPrice < 0 || parsedOnHand < 0 || parsedReserved < 0) {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    return res.render("product-detail", {
      product: { ...product, freeToUseQty: product.onHandQty - product.reservedQty },
      error: "Price, On-Hand, and Reserved quantities cannot be negative.",
      success: null
    });
  }

  try {
    const updated = await prisma.product.update({
      where: { id: productId },
      data: {
        name: name.trim(),
        description: description ? description.trim() : null,
        price: parsedPrice,
        procurementType: procurementType === "MANUFACTURE" ? "MANUFACTURE" : "PURCHASE",
        onHandQty: parsedOnHand,
        reservedQty: parsedReserved
      }
    });

    const updatedWithFreeQty = {
      ...updated,
      freeToUseQty: updated.onHandQty - updated.reservedQty
    };

    res.render("product-detail", {
      product: updatedWithFreeQty,
      error: null,
      success: "Product details and stock levels updated successfully."
    });
  } catch (error) {
    console.error("Update product details error:", error);
    res.status(500).render("error", {
      message: "Error updating product records.",
      status: 500,
      user: req.user
    });
  }
});

// POST /products/:id/delete - Delete product
router.post("/products/:id/delete", async (req, res) => {
  const productId = parseInt(req.params.id, 10);
  if (isNaN(productId)) {
    return res.status(404).render("error", { message: "Invalid product ID", status: 404, user: req.user });
  }

  try {
    await prisma.product.delete({
      where: { id: productId }
    });

    res.redirect("/products");
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).render("error", {
      message: "Failed to delete product.",
      status: 500,
      user: req.user
    });
  }
});

module.exports = router;
