const express = require("express");
const router = express.Router();
const prisma = require("../db");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

// Audit logs are protected and restricted to administrators only
router.get("/audit-logs", verifyToken, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const auditLogs = await prisma.auditLog.findMany({
      include: {
        user: true
      },
      orderBy: { createdAt: "desc" }
    });

    res.render("audit-logs", {
      auditLogs
    });
  } catch (error) {
    console.error("Fetch audit logs error:", error);
    res.status(500).render("error", {
      message: "Could not retrieve system security audit logs.",
      status: 500,
      user: req.user
    });
  }
});

module.exports = router;
