const prisma = require("../db");

/**
 * Render complete Inventory overview
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 */
const getInventoryOverview = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { sku: "asc" }
    });

    let totalSKUs = products.length;
    let totalOnHand = 0;
    let totalReserved = 0;
    let totalFree = 0;
    let lowStockCount = 0;
    const warnings = [];

    const productsWithMetrics = products.map(product => {
      const freeToUseQty = product.onHandQty - product.reservedQty;
      totalOnHand += product.onHandQty;
      totalReserved += product.reservedQty;
      totalFree += freeToUseQty;

      let status = "HEALTHY";
      if (freeToUseQty < 0) {
        status = "ERR DISCREPANCY";
        warnings.push({
          sku: product.sku,
          name: product.name,
          type: "danger",
          message: `Discrepancy: Reserved stock (${product.reservedQty}) exceeds On-Hand stock (${product.onHandQty}). Free-to-Use stock is negative (${freeToUseQty}).`
        });
      } else if (freeToUseQty < 5) {
        status = "LOW STOCK";
        lowStockCount++;
        warnings.push({
          sku: product.sku,
          name: product.name,
          type: "warning",
          message: `Low Stock Warning: Only ${freeToUseQty} items are free-to-use.`
        });
      }

      return {
        ...product,
        freeToUseQty,
        status
      };
    });

    res.render("inventory/index", {
      stats: {
        totalSKUs,
        totalOnHand,
        totalReserved,
        totalFree,
        lowStockCount,
        warnings
      },
      products: productsWithMetrics
    });
  } catch (error) {
    console.error("Inventory Controller Error:", error);
    res.status(500).render("error", {
      status: 500,
      message: "Internal server error fetching inventory metrics.",
      user: req.user
    });
  }
};

module.exports = {
  getInventoryOverview
};
