const jwt = require("jsonwebtoken");
const prisma = require("../db");

// Verify JWT token in cookie
const verifyToken = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect("/login");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "super-secret-key-12345!");
    
    // Find user in database to ensure they still exist and have the correct role
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, name: true, role: true }
    });

    if (!user) {
      res.clearCookie("token");
      return res.redirect("/login");
    }

    req.user = user;
    res.locals.user = user; // Make user available in all EJS templates
    next();
  } catch (error) {
    console.error("Token verification error:", error);
    res.clearCookie("token");
    return res.redirect("/login");
  }
};

// Check if user has one of the allowed roles
const requireRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.redirect("/login");
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).render("error", {
        message: "Forbidden: You do not have permission to access this resource.",
        status: 403,
        user: req.user
      });
    }

    next();
  };
};

module.exports = {
  verifyToken,
  requireRole
};
