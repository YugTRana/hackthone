// Express Server Bootstrap - OTP Updates Installed
require("dotenv").config();
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const expressLayouts = require("express-ejs-layouts");
const bcrypt = require("bcrypt");
const prisma = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware configuration
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Static file folder
app.use(express.static(path.join(__dirname, "public")));

// EJS view engine config
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "layout"); // Default layout view is layout.ejs

// Routes
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const productRoutes = require("./routes/productRoutes");
const inventoryRoutes = require("./routes/inventory");
const saleOrderRoutes = require("./routes/saleOrderRoutes");
const purchaseOrderRoutes = require("./routes/purchaseOrderRoutes");
const manufacturingOrderRoutes = require("./routes/manufacturingOrderRoutes");
const bomRoutes = require("./routes/bomRoutes");
const auditLogRoutes = require("./routes/auditLogRoutes");

app.use(authRoutes);
app.use(dashboardRoutes);
app.use(productRoutes);
app.use(inventoryRoutes);
app.use(saleOrderRoutes);
app.use(purchaseOrderRoutes);
app.use(manufacturingOrderRoutes);
app.use(bomRoutes);
app.use(auditLogRoutes);

// 404 Route handler
app.use((req, res) => {
    res.status(404).render("error", {
        status: 404,
        message: "Oops! The page you are looking for could not be found.",
        user: req.user || null
    });
});

// 500 Route handler
app.use((err, req, res, next) => {
    console.error("Internal Server Error:", err);
    res.status(500).render("error", {
        status: 500,
        message: "Something went wrong on our end. Please try again later.",
        user: req.user || null
    });
});

// Seed default users and products in database if empty
async function seedDatabase() {
    try {
        // 1. Seed Users
        const userCount = await prisma.user.count();
        let adminUser, managerUser, staffUser;
        if (userCount === 0) {
            console.log("🌱 Database is empty. Seeding default accounts...");

            const adminPassword = await bcrypt.hash("admin123", 10);
            const managerPassword = await bcrypt.hash("manager123", 10);
            const userPassword = await bcrypt.hash("user123", 10);

            // Create Admin
            // adminUser = await prisma.user.create({
            //     data: {
            //         loginId: "adminuser",
            //         email: "admin@example.com",
            //         password: adminPassword,
            //         name: "System Admin",
            //         role: "ADMIN"
            //     }
            // });

            // Create Manager
            // managerUser = await prisma.user.create({
            //     data: {
            //         loginId: "manageruser",
            //         email: "manager@example.com",
            //         password: managerPassword,
            //         name: "System Manager",
            //         role: "MANAGER"
            //     }
            // });

            // Create Standard User
            // staffUser = await prisma.user.create({
            //     data: {
            //         loginId: "useruser",
            //         email: "user@example.com",
            //         password: userPassword,
            //         name: "System Staff",
            //         role: "USER"
            //     }
            // });

            // console.log("✅ Default accounts seeded successfully!");
        } else {
            adminUser = await prisma.user.findUnique({ where: { loginId: "adminuser" } });
            managerUser = await prisma.user.findUnique({ where: { loginId: "manageruser" } });
            staffUser = await prisma.user.findUnique({ where: { loginId: "useruser" } });
        }

        // 2. Seed Products
        const productCount = await prisma.product.count();
        let keyboard, laptop, mouse, monitor;
        if (productCount === 0) {
            console.log("🌱 Product catalog is empty. Seeding default products...");

            keyboard = await prisma.product.create({
                data: {
                    sku: "KEY-MECH-87",
                    name: "Mechanical Keyboard 87-Key",
                    description: "Wired mechanical keyboard with tactile blue switches and custom backlit modes.",
                    price: 59.99,
                    procurementType: "PURCHASE",
                    onHandQty: 50,
                    reservedQty: 8
                }
            });

            laptop = await prisma.product.create({
                data: {
                    sku: "LAP-PRO-15",
                    name: "Pro Edition Laptop 15\"",
                    description: "High performance development workstation laptop with 32GB RAM and 1TB SSD.",
                    price: 1299.00,
                    procurementType: "MANUFACTURE",
                    onHandQty: 12,
                    reservedQty: 2
                }
            });

            mouse = await prisma.product.create({
                data: {
                    sku: "MOU-WIRE-01",
                    name: "Wireless Ergonomic Mouse",
                    description: "Rechargeable optical mouse with 2.4Ghz connector and silent click switches.",
                    price: 24.99,
                    procurementType: "PURCHASE",
                    onHandQty: 100,
                    reservedQty: 15
                }
            });

            monitor = await prisma.product.create({
                data: {
                    sku: "MON-CURV-34",
                    name: "Ultrawide Curved Monitor 34\"",
                    description: "34-inch curved monitor with 144Hz refresh rate, HDR400, and built-in speakers.",
                    price: 399.99,
                    procurementType: "PURCHASE",
                    onHandQty: 4,
                    reservedQty: 5
                }
            });

            console.log("✅ Default products catalog seeded successfully!");
        } else {
            keyboard = await prisma.product.findUnique({ where: { sku: "KEY-MECH-87" } });
            laptop = await prisma.product.findUnique({ where: { sku: "LAP-PRO-15" } });
            mouse = await prisma.product.findUnique({ where: { sku: "MOU-WIRE-01" } });
            monitor = await prisma.product.findUnique({ where: { sku: "MON-CURV-34" } });
        }

        // 3. Seed Contacts (Customers & Suppliers)
        const contactCount = await prisma.contact.count();
        let customerApex, customerHorizon, supplierGlobal, supplierSilicon;
        if (contactCount === 0) {
            console.log("🌱 Contacts empty. Seeding default contacts...");
            customerApex = await prisma.contact.create({
                data: { name: "Apex Retailers", email: "info@apex.com", phone: "+1555123456", type: "CUSTOMER" }
            });
            customerHorizon = await prisma.contact.create({
                data: { name: "Horizon Distributors", email: "sales@horizon.com", phone: "+1555987654", type: "CUSTOMER" }
            });
            supplierGlobal = await prisma.contact.create({
                data: { name: "Global Supply Inc.", email: "procure@globalsupply.com", phone: "+1555888777", type: "SUPPLIER" }
            });
            supplierSilicon = await prisma.contact.create({
                data: { name: "Silicon Semiconductors", email: "orders@siliconsemi.com", phone: "+1555444333", type: "SUPPLIER" }
            });
            console.log("✅ Default contacts seeded successfully!");
        } else {
            customerApex = await prisma.contact.findFirst({ where: { name: "Apex Retailers" } });
            customerHorizon = await prisma.contact.findFirst({ where: { name: "Horizon Distributors" } });
            supplierGlobal = await prisma.contact.findFirst({ where: { name: "Global Supply Inc." } });
            supplierSilicon = await prisma.contact.findFirst({ where: { name: "Silicon Semiconductors" } });
        }

        // 4. Seed Sale Orders
        const saleCount = await prisma.saleOrder.count();
        if (saleCount === 0 && customerApex && customerHorizon && adminUser && managerUser && staffUser && keyboard && laptop && mouse) {
            console.log("🌱 Sale Orders empty. Seeding default sale orders...");

            // SO-0001: Draft, assigned to admin
            await prisma.saleOrder.create({
                data: {
                    reference: "SO-0001",
                    contactId: customerApex.id,
                    assignedUserId: adminUser.id,
                    status: "DRAFT",
                    orderDate: new Date(),
                    lines: {
                        create: [
                            { productId: keyboard.id, quantity: 5, unitPrice: keyboard.price },
                            { productId: mouse.id, quantity: 10, unitPrice: mouse.price }
                        ]
                    }
                }
            });

            // SO-0002: Confirmed, assigned to admin, past delivery date (LATE)
            await prisma.saleOrder.create({
                data: {
                    reference: "SO-0002",
                    contactId: customerHorizon.id,
                    assignedUserId: adminUser.id,
                    status: "CONFIRMED",
                    orderDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                    deliveryDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
                    lines: {
                        create: [
                            { productId: laptop.id, quantity: 1, unitPrice: laptop.price }
                        ]
                    }
                }
            });

            // SO-0003: Partially Delivered, assigned to manager
            await prisma.saleOrder.create({
                data: {
                    reference: "SO-0003",
                    contactId: customerApex.id,
                    assignedUserId: managerUser.id,
                    status: "PARTIALLY_DELIVERED",
                    orderDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                    deliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // future
                    lines: {
                        create: [
                            { productId: keyboard.id, quantity: 10, deliveredQty: 5, unitPrice: keyboard.price }
                        ]
                    }
                }
            });

            // SO-0004: Delivered, assigned to staff
            await prisma.saleOrder.create({
                data: {
                    reference: "SO-0004",
                    contactId: customerHorizon.id,
                    assignedUserId: staffUser.id,
                    status: "DELIVERED",
                    orderDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                    deliveryDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
                    lines: {
                        create: [
                            { productId: mouse.id, quantity: 2, deliveredQty: 2, unitPrice: mouse.price }
                        ]
                    }
                }
            });
            console.log("✅ Default sale orders seeded successfully!");
        }

        // 5. Seed Purchase Orders
        const purchaseCount = await prisma.purchaseOrder.count();
        if (purchaseCount === 0 && supplierGlobal && supplierSilicon && adminUser && managerUser && staffUser && keyboard && mouse) {
            console.log("🌱 Purchase Orders empty. Seeding default purchase orders...");

            // PO-0001: Draft, assigned to admin
            await prisma.purchaseOrder.create({
                data: {
                    reference: "PO-0001",
                    contactId: supplierGlobal.id,
                    assignedUserId: adminUser.id,
                    status: "DRAFT",
                    orderDate: new Date(),
                    lines: {
                        create: [
                            { productId: keyboard.id, quantity: 50, unitPrice: 40.00 }
                        ]
                    }
                }
            });

            // PO-0002: Confirmed, assigned to manager, past receive date (LATE)
            await prisma.purchaseOrder.create({
                data: {
                    reference: "PO-0002",
                    contactId: supplierSilicon.id,
                    assignedUserId: managerUser.id,
                    status: "CONFIRMED",
                    orderDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                    receiveDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
                    lines: {
                        create: [
                            { productId: mouse.id, quantity: 200, unitPrice: 15.00 }
                        ]
                    }
                }
            });

            // PO-0003: Received, assigned to staff
            await prisma.purchaseOrder.create({
                data: {
                    reference: "PO-0003",
                    contactId: supplierGlobal.id,
                    assignedUserId: staffUser.id,
                    status: "RECEIVED",
                    orderDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
                    receiveDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                    lines: {
                        create: [
                            { productId: keyboard.id, quantity: 100, receivedQty: 100, unitPrice: 38.00 }
                        ]
                    }
                }
            });
            console.log("✅ Default purchase orders seeded successfully!");
        }

        // 6. Seed Bills of Materials (BOM)
        const bomCount = await prisma.billOfMaterial.count();
        let bomLaptop;
        if (bomCount === 0 && laptop && keyboard && mouse) {
            console.log("🌱 BOMs empty. Seeding default laptop BOM...");
            bomLaptop = await prisma.billOfMaterial.create({
                data: {
                    name: "Standard Pro Laptop Assembly",
                    productId: laptop.id,
                    quantity: 1,
                    lines: {
                        create: [
                            { productId: keyboard.id, quantity: 1 },
                            { productId: mouse.id, quantity: 1 }
                        ]
                    }
                }
            });
            console.log("✅ Laptop BOM seeded successfully!");
        } else if (laptop) {
            bomLaptop = await prisma.billOfMaterial.findFirst({ where: { productId: laptop.id } });
        }

        // 7. Seed Manufacturing Orders
        const moCount = await prisma.manufacturingOrder.count();
        if (moCount === 0 && laptop && bomLaptop && adminUser && managerUser && staffUser) {
            console.log("🌱 Manufacturing Orders empty. Seeding default MOs...");

            // MO-0001: Draft, assigned to admin
            await prisma.manufacturingOrder.create({
                data: {
                    reference: "MO-0001",
                    productId: laptop.id,
                    bomId: bomLaptop.id,
                    assignedUserId: adminUser.id,
                    status: "DRAFT",
                    quantity: 5,
                    scheduledDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
                }
            });

            // MO-0002: Confirmed, assigned to manager, past scheduled date (LATE)
            await prisma.manufacturingOrder.create({
                data: {
                    reference: "MO-0002",
                    productId: laptop.id,
                    bomId: bomLaptop.id,
                    assignedUserId: managerUser.id,
                    status: "CONFIRMED",
                    quantity: 2,
                    scheduledDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
                }
            });

            // MO-0003: In Progress, assigned to staff
            await prisma.manufacturingOrder.create({
                data: {
                    reference: "MO-0003",
                    productId: laptop.id,
                    bomId: bomLaptop.id,
                    assignedUserId: staffUser.id,
                    status: "IN_PROGRESS",
                    quantity: 10,
                    scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
                }
            });

            // MO-0004: Done, assigned to staff
            await prisma.manufacturingOrder.create({
                data: {
                    reference: "MO-0004",
                    productId: laptop.id,
                    bomId: bomLaptop.id,
                    assignedUserId: staffUser.id,
                    status: "DONE",
                    quantity: 8,
                    scheduledDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
                }
            });
            console.log("✅ Default manufacturing orders seeded successfully!");
        }

    } catch (error) {
        console.error("❌ Database seeding failed:", error);
    }
}

// Start Express server after checking database
async function startServer() {
    await seedDatabase();
    app.listen(PORT, () => {
        console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
}

startServer();
