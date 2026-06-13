const prisma = require("../db");

/**
 * Creates an entry in the AuditLog database table.
 * @param {number} userId - The ID of the user performing the action
 * @param {string} action - Action type: CREATE, UPDATE, DELETE, etc.
 * @param {string} module - Module affected: SALE_ORDER, PURCHASE_ORDER, PRODUCT, BOM, MO, etc.
 * @param {string} reference - Record reference, e.g., SO-0001
 * @param {string} details - Detailed text description of the changes
 */
async function logAction(userId, action, module, reference, details) {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        module,
        reference,
        details
      }
    });
  } catch (error) {
    console.error("Failed to create audit log:", error);
  }
}

module.exports = {
  logAction
};
