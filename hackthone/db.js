const { PrismaClient } = require("./generated/prisma4");
const prisma = new PrismaClient();

module.exports = prisma;
