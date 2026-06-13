require("dotenv").config();
const { PrismaClient } = require("./generated/prisma4");

async function run() {
  const prisma = new PrismaClient();
  try {
    console.log("Prisma keys:", Object.keys(prisma));
    console.log("Prisma prototype keys:", Object.getOwnPropertyNames(Object.getPrototypeOf(prisma)));
  } catch (err) {
    console.error("Prisma error:", err);
  }
}

run();
