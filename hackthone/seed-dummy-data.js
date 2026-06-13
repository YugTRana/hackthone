const { PrismaClient } = require('./generated/prisma4');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function forceSeed() {
    console.log("Seeding Shiv Furniture dummy data...");
    try {
        const adminPassword = await bcrypt.hash("admin123", 10);
        const managerPassword = await bcrypt.hash("manager123", 10);
        const userPassword = await bcrypt.hash("user123", 10);

        // Upsert users
        const adminUser = await prisma.user.upsert({
            where: { loginId: "adminuser" },
            update: {},
            create: { loginId: "adminuser", email: "admin@shivfurniture.com", password: adminPassword, name: "System Admin", role: "ADMIN" }
        });

        const managerUser = await prisma.user.upsert({
            where: { loginId: "manageruser" },
            update: {},
            create: { loginId: "manageruser", email: "manager@shivfurniture.com", password: managerPassword, name: "System Manager", role: "MANAGER" }
        });

        const staffUser = await prisma.user.upsert({
            where: { loginId: "useruser" },
            update: {},
            create: { loginId: "useruser", email: "user@shivfurniture.com", password: userPassword, name: "System Staff", role: "USER" }
        });

        // Upsert Furniture Products
        const diningTable = await prisma.product.upsert({
            where: { sku: "FURN-DT-001" },
            update: {},
            create: { sku: "FURN-DT-001", name: "Classic Teak Dining Table", description: "6-seater solid teak wood dining table with polished finish", price: 850.00, procurementType: "MANUFACTURE", onHandQty: 15, reservedQty: 2 }
        });

        const officeChair = await prisma.product.upsert({
            where: { sku: "FURN-OC-002" },
            update: {},
            create: { sku: "FURN-OC-002", name: "Ergonomic Office Chair", description: "Adjustable lumbar support with breathable mesh back", price: 199.99, procurementType: "PURCHASE", onHandQty: 45, reservedQty: 10 }
        });

        const bookshelf = await prisma.product.upsert({
            where: { sku: "FURN-BS-003" },
            update: {},
            create: { sku: "FURN-BS-003", name: "Oak Wood Bookshelf", description: "5-tier tall bookshelf made of premium oak", price: 320.00, procurementType: "MANUFACTURE", onHandQty: 8, reservedQty: 1 }
        });
        
        const leatherSofa = await prisma.product.upsert({
            where: { sku: "FURN-LS-004" },
            update: {},
            create: { sku: "FURN-LS-004", name: "Premium Leather Sofa", description: "3-seater genuine leather sofa in vintage brown", price: 1200.00, procurementType: "MANUFACTURE", onHandQty: 5, reservedQty: 3 }
        });

        // Raw materials
        const teakWood = await prisma.product.upsert({
            where: { sku: "RAW-TW-001" },
            update: {},
            create: { sku: "RAW-TW-001", name: "Teak Wood Planks", description: "Raw teak wood for manufacturing", price: 45.00, procurementType: "PURCHASE", onHandQty: 200, reservedQty: 50 }
        });

        const leatherRoll = await prisma.product.upsert({
            where: { sku: "RAW-LR-001" },
            update: {},
            create: { sku: "RAW-LR-001", name: "Vintage Leather Roll", description: "Premium genuine leather roll (per sq meter)", price: 85.00, procurementType: "PURCHASE", onHandQty: 120, reservedQty: 30 }
        });

        // Upsert contacts
        let customerUrban = await prisma.contact.findFirst({ where: { email: "purchasing@urbanhomes.com" } });
        if (!customerUrban) {
            customerUrban = await prisma.contact.create({
                data: { name: "Urban Homes Ltd.", email: "purchasing@urbanhomes.com", phone: "+1555111222", type: "CUSTOMER" }
            });
        }

        let customerElite = await prisma.contact.findFirst({ where: { email: "info@eliteinteriors.com" } });
        if (!customerElite) {
            customerElite = await prisma.contact.create({
                data: { name: "Elite Interiors", email: "info@eliteinteriors.com", phone: "+1555333444", type: "CUSTOMER" }
            });
        }

        let supplierTimber = await prisma.contact.findFirst({ where: { email: "sales@timbersupplies.com" } });
        if (!supplierTimber) {
            supplierTimber = await prisma.contact.create({
                data: { name: "Timber Supplies Co.", email: "sales@timbersupplies.com", phone: "+1555888999", type: "SUPPLIER" }
            });
        }

        let supplierFabric = await prisma.contact.findFirst({ where: { email: "orders@premiumfabrics.com" } });
        if (!supplierFabric) {
            supplierFabric = await prisma.contact.create({
                data: { name: "Premium Fabrics Ltd.", email: "orders@premiumfabrics.com", phone: "+1555666777", type: "SUPPLIER" }
            });
        }

        // Check if sale orders exist
        const saleCount = await prisma.saleOrder.count();
        if (saleCount === 0) {
            await prisma.saleOrder.create({
                data: {
                    reference: "SO-1001",
                    contactId: customerUrban.id,
                    assignedUserId: adminUser.id,
                    status: "DRAFT",
                    orderDate: new Date(),
                    lines: { create: [{ productId: diningTable.id, quantity: 2, unitPrice: diningTable.price }] }
                }
            });
            await prisma.saleOrder.create({
                data: {
                    reference: "SO-1002",
                    contactId: customerElite.id,
                    assignedUserId: managerUser.id,
                    status: "CONFIRMED",
                    orderDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                    lines: { create: [
                        { productId: leatherSofa.id, quantity: 3, unitPrice: leatherSofa.price },
                        { productId: officeChair.id, quantity: 10, unitPrice: officeChair.price }
                    ] }
                }
            });
            console.log("Created Sale Orders");
        }

        const purchaseCount = await prisma.purchaseOrder.count();
        if (purchaseCount === 0) {
            await prisma.purchaseOrder.create({
                data: {
                    reference: "PO-1001",
                    contactId: supplierTimber.id,
                    assignedUserId: staffUser.id,
                    status: "RECEIVED",
                    orderDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                    receiveDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                    lines: { create: [{ productId: teakWood.id, quantity: 200, receivedQty: 200, unitPrice: teakWood.price }] }
                }
            });
            
            await prisma.purchaseOrder.create({
                data: {
                    reference: "PO-1002",
                    contactId: supplierFabric.id,
                    assignedUserId: managerUser.id,
                    status: "CONFIRMED",
                    orderDate: new Date(),
                    lines: { create: [{ productId: leatherRoll.id, quantity: 50, receivedQty: 0, unitPrice: leatherRoll.price }] }
                }
            });
            console.log("Created Purchase Orders");
        }

        // BOM for Dining Table
        let bomTable = await prisma.billOfMaterial.findFirst({ where: { productId: diningTable.id }});
        if (!bomTable) {
            bomTable = await prisma.billOfMaterial.create({
                data: {
                    name: "Dining Table Assembly",
                    productId: diningTable.id,
                    quantity: 1,
                    lines: {
                        create: [
                            { productId: teakWood.id, quantity: 8 }
                        ]
                    }
                }
            });
            console.log("Created BOM for Dining Table");
        }

        // BOM for Sofa
        let bomSofa = await prisma.billOfMaterial.findFirst({ where: { productId: leatherSofa.id }});
        if (!bomSofa) {
            bomSofa = await prisma.billOfMaterial.create({
                data: {
                    name: "Leather Sofa Construction",
                    productId: leatherSofa.id,
                    quantity: 1,
                    lines: {
                        create: [
                            { productId: teakWood.id, quantity: 5 },
                            { productId: leatherRoll.id, quantity: 10 }
                        ]
                    }
                }
            });
            console.log("Created BOM for Sofa");
        }

        // Manufacturing Orders
        const moCount = await prisma.manufacturingOrder.count();
        if (moCount === 0) {
            await prisma.manufacturingOrder.create({
                data: {
                    reference: "MO-1001",
                    productId: diningTable.id,
                    bomId: bomTable.id,
                    assignedUserId: managerUser.id,
                    status: "IN_PROGRESS",
                    quantity: 5,
                    scheduledDate: new Date()
                }
            });
            
            await prisma.manufacturingOrder.create({
                data: {
                    reference: "MO-1002",
                    productId: leatherSofa.id,
                    bomId: bomSofa.id,
                    assignedUserId: staffUser.id,
                    status: "DONE",
                    quantity: 2,
                    scheduledDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
                }
            });
            console.log("Created Manufacturing Orders");
        }

        console.log("✅ Shiv Furniture dummy data seeded successfully!");

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}
forceSeed();
