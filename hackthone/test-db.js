require("dotenv").config();
const { PrismaClient } = require("./generated/prisma4");

async function run() {
  const prisma = new PrismaClient();
  try {
    const products = await prisma.product.findMany({ select: { sku: true, name: true } });
    console.log("Seeded Products in DB:", products);
  } catch (err) {
    console.error("Prisma error:", err);
  }
}

run();
