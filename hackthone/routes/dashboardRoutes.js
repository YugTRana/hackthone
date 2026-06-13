const express = require("express");
const router = express.Router();
const prisma = require("../db");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

// All dashboard routes are protected
router.use(verifyToken);

// Dashboard homepage
router.get("/", async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();

    // 1. Fetch system stats
    const totalUsers = await prisma.user.count();
    const adminCount = await prisma.user.count({ where: { role: "ADMIN" } });
    const managerCount = await prisma.user.count({ where: { role: "MANAGER" } });
    const staffCount = await prisma.user.count({ where: { role: "USER" } });

    // 2. Fetch Sale Orders counts
    const salesAll = await prisma.saleOrder.findMany();
    const salesMy = salesAll.filter(o => o.assignedUserId === userId);

    const getSaleStats = (orders) => {
      return {
        draft: orders.filter(o => o.status === "DRAFT").length,
        confirmed: orders.filter(o => o.status === "CONFIRMED").length,
        partiallyDelivered: orders.filter(o => o.status === "PARTIALLY_DELIVERED").length,
        delivered: orders.filter(o => o.status === "DELIVERED").length,
        late: orders.filter(o => o.status === "CONFIRMED" && o.deliveryDate && o.deliveryDate < now).length
      };
    };

    // 3. Fetch Purchase Orders counts
    const purchasesAll = await prisma.purchaseOrder.findMany();
    const purchasesMy = purchasesAll.filter(o => o.assignedUserId === userId);

    const getPurchaseStats = (orders) => {
      return {
        draft: orders.filter(o => o.status === "DRAFT").length,
        confirmed: orders.filter(o => o.status === "CONFIRMED").length,
        partiallyReceived: orders.filter(o => o.status === "PARTIALLY_RECEIVED").length,
        received: orders.filter(o => o.status === "RECEIVED").length,
        late: orders.filter(o => o.status === "CONFIRMED" && o.receiveDate && o.receiveDate < now).length
      };
    };

    // 4. Fetch Manufacturing Orders counts
    const mosAll = await prisma.manufacturingOrder.findMany();
    const mosMy = mosAll.filter(o => o.assignedUserId === userId);

    const getMOStats = (orders) => {
      return {
        draft: orders.filter(o => o.status === "DRAFT").length,
        confirmed: orders.filter(o => o.status === "CONFIRMED").length,
        inProgress: orders.filter(o => o.status === "IN_PROGRESS").length,
        toClose: orders.filter(o => o.status === "TO_CLOSE").length,
        done: orders.filter(o => o.status === "DONE").length,
        late: orders.filter(o => o.status === "CONFIRMED" && o.scheduledDate && o.scheduledDate < now).length
      };
    };

    res.render("dashboard", {
      stats: {
        totalUsers,
        adminCount,
        managerCount,
        staffCount,
        sales: {
          all: getSaleStats(salesAll),
          my: getSaleStats(salesMy)
        },
        purchases: {
          all: getPurchaseStats(purchasesAll),
          my: getPurchaseStats(purchasesMy)
        },
        manufacturings: {
          all: getMOStats(mosAll),
          my: getMOStats(mosMy)
        }
      }
    });
  } catch (error) {
    console.error("Dashboard render error:", error);
    res.status(500).render("error", {
      message: "Internal Server Error rendering dashboard.",
      status: 500,
      user: req.user
    });
  }
});

// User Management Page (accessible by ADMIN and MANAGER)
router.get("/users", requireRole(["ADMIN", "MANAGER"]), async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.render("users", { users, error: null, success: null });
  } catch (error) {
    console.error("Fetch users error:", error);
    res.status(500).render("error", {
      message: "Could not fetch users",
      status: 500,
      user: req.user
    });
  }
});

// Update user role (ADMIN only)
router.post("/users/:id/role", requireRole(["ADMIN"]), async (req, res) => {
  const userId = parseInt(req.params.id);
  const { role } = req.body;

  if (!role || !["ADMIN", "MANAGER", "USER"].includes(role)) {
    return res.status(400).send("Invalid role specified.");
  }

  try {
    if (userId === req.user.id && role !== "ADMIN") {
      const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
      return res.render("users", {
        users,
        error: "You cannot change your own admin role.",
        success: null
      });
    }

    await prisma.user.update({
      where: { id: userId },
      data: { role }
    });

    const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
    res.render("users", {
      users,
      error: null,
      success: `User role updated to ${role} successfully.`
    });
  } catch (error) {
    console.error("Update role error:", error);
    res.status(500).send("Error updating role.");
  }
});

// Delete user (ADMIN only)
router.post("/users/:id/delete", requireRole(["ADMIN"]), async (req, res) => {
  const userId = parseInt(req.params.id);

  if (userId === req.user.id) {
    const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
    return res.render("users", {
      users,
      error: "You cannot delete your own account.",
      success: null
    });
  }

  try {
    // 1. Reassign Sale, Purchase, and Manufacturing Orders to the deleting Admin
    await prisma.saleOrder.updateMany({
      where: { assignedUserId: userId },
      data: { assignedUserId: req.user.id }
    });

    await prisma.purchaseOrder.updateMany({
      where: { assignedUserId: userId },
      data: { assignedUserId: req.user.id }
    });

    await prisma.manufacturingOrder.updateMany({
      where: { assignedUserId: userId },
      data: { assignedUserId: req.user.id }
    });

    // 2. Delete Audit Logs associated with the user
    await prisma.auditLog.deleteMany({
      where: { userId: userId }
    });

    // 3. Finally, delete the User
    await prisma.user.delete({
      where: { id: userId }
    });

    const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
    res.render("users", {
      users,
      error: null,
      success: "User deleted successfully."
    });
  } catch (error) {
    console.error("Delete user error:", error);
    res.status(500).send("Error deleting user: " + error.message);
  }
});

module.exports = router;
