import { PrismaClient } from '@prisma/client';
import { prisma } from '../config/db'; 

export class InvoiceService {

    /**
     * <summary>Creates a Sales Invoice, its Journal Entry, and Inventory Movements.</summary>
     */
    static createSalesInvoice = async (companyId: number, data: any) => {
        const { customerId, invoiceNo, invoiceDate, dueDate, lines } = data;

        return await prisma.$transaction(async (tx) => {
            // 1. حساب المجموع الإجمالي
            const totalAmount = lines.reduce((sum: number, line: any) => sum + (line.quantity * line.unitPrice), 0);

            // 2. إنشاء الفاتورة مع الأسطر
            const invoice = await tx.salesInvoice.create({
                data: {
                    companyId,
                    invoiceNo,
                    customerId,
                    invoiceDate: new Date(invoiceDate),
                    dueDate: dueDate ? new Date(dueDate) : null,
                    totalAmount,
                    status: 'POSTED',
                    lines: {
                        create: lines.map((line: any) => ({
                            companyId,
                            productId: line.productId,
                            quantity: line.quantity,
                            unitPrice: line.unitPrice,
                            lineTotal: line.quantity * line.unitPrice,
                            unitCostSnapshot: line.unitCost || 0
                        }))
                    }
                }
            });

            // 3. إنشاء حركات المخزون (خروج بضاعة)
            for (const line of lines) {
                await tx.inventoryMovement.create({
                    data: {
                        companyId,
                        productId: line.productId,
                        type: 'OUT',
                        quantity: line.quantity,
                        unitCost: line.unitCost || 0,
                        referenceType: 'SalesInvoice',
                        referenceId: invoice.id
                    }
                });
            }

            // 4. إنشاء القيد المحاسبي المرتبط بالفاتورة
            const journalEntry = await tx.journalEntry.create({
                data: {
                    companyId,
                    entryNo: `JV-SI-${invoice.invoiceNo}`,
                    entryDate: new Date(invoiceDate),
                    description: `Sales Invoice #${invoice.invoiceNo}`,
                    sourceType: 'SalesInvoice',
                    sourceId: invoice.id,
                    status: 'POSTED',
                    lines: {
                        create: [
                            {
                                companyId, lineNo: 1, accountId: data.arAccountId, // حساب المدينون
                                debitAmount: totalAmount, creditAmount: 0, description: `Invoice #${invoice.invoiceNo}`
                            },
                            {
                                companyId, lineNo: 2, accountId: data.salesAccountId, // حساب المبيعات
                                debitAmount: 0, creditAmount: totalAmount, description: `Invoice #${invoice.invoiceNo}`
                            }
                        ]
                    }
                }
            });

            // تحديث الفاتورة برقم القيد
            return await tx.salesInvoice.update({
                where: { id: invoice.id },
                data: { journalEntryId: journalEntry.id },
                include: { lines: true, journalEntry: true }
            });
        });
    };

    /**
     * <summary>Creates a Purchase Bill and updates stock (IN).</summary>
     */
    static createPurchaseBill = async (companyId: number, data: any) => {
        const { supplierId, billNo, billDate, dueDate, lines } = data;

        return await prisma.$transaction(async (tx) => {
            const totalAmount = lines.reduce((sum: number, line: any) => sum + (line.quantity * line.unitPrice), 0);

            const bill = await tx.purchaseBill.create({
                data: {
                    companyId,
                    billNo,
                    supplierId,
                    billDate: new Date(billDate),
                    dueDate: dueDate ? new Date(dueDate) : null,
                    totalAmount,
                    status: 'POSTED',
                    lines: {
                        create: lines.map((line: any) => ({
                            companyId,
                            productId: line.productId,
                            quantity: line.quantity,
                            unitPrice: line.unitPrice,
                            lineTotal: line.quantity * line.unitPrice
                        }))
                    }
                }
            });

            // حركات المخزون (دخول بضاعة)
            for (const line of lines) {
                await tx.inventoryMovement.create({
                    data: {
                        companyId,
                        productId: line.productId,
                        type: 'IN',
                        quantity: line.quantity,
                        unitCost: line.unitPrice,
                        referenceType: 'PurchaseBill',
                        referenceId: bill.id
                    }
                });
            }

            return bill;
        });
    };

    /**
     * <summary>Gets all sales invoices for a company.</summary>
     */
    static getSalesInvoices = async (companyId: number) => {
        return await prisma.salesInvoice.findMany({
            where: { companyId },
            include: { customer: true, lines: true }
        });
    };

    /**
     * <summary>Gets a specific sales invoice by ID.</summary>
     */
    static getSalesInvoiceById = async (id: number) => {
        return await prisma.salesInvoice.findUnique({
            where: { id },
            include: { customer: true, lines: { include: { product: true } }, journalEntry: true }
        });
    };

    /**
     * <summary>Gets all purchase bills for a company.</summary>
     */
    static getPurchaseBills = async (companyId: number) => {
        return await prisma.purchaseBill.findMany({
            where: { companyId },
            include: { supplier: true, lines: true },
            orderBy: { billDate: 'desc' },
        });
    };

    /**
     * <summary>Gets a specific purchase bill by ID.</summary>
     */
    static getPurchaseBillById = async (id: number, companyId: number) => {
        return await prisma.purchaseBill.findFirst({
            where: {
                id,
                companyId,
            },
            include: {
                supplier: true,
                lines: { include: { product: true } },
                journalEntry: true,
            },
        });
    };

    /**
     * <summary>Updates a purchase bill.</summary>
     */
    static updatePurchaseBill = async (id: number, companyId: number, data: any) => {
        const bill = await prisma.purchaseBill.findFirst({
            where: { id, companyId },
        });

        if (!bill) {
            throw new Error('Purchase bill not found');
        }

        if (bill.status === 'POSTED') {
            throw new Error('Cannot update a posted bill');
        }

        return await prisma.purchaseBill.update({
            where: { id },
            data: {
                billDate: data.billDate ? new Date(data.billDate) : undefined,
                dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
                status: data.status,
            },
        });
    };

    /**
     * <summary>Deletes (voids) a purchase bill.</summary>
     */
    static deletePurchaseBill = async (id: number, companyId: number) => {
        const bill = await prisma.purchaseBill.findFirst({
            where: { id, companyId },
            include: { lines: true },
        });

        if (!bill) {
            throw new Error('Purchase bill not found');
        }

        // If posted, reverse inventory movements
        if (bill.status === 'POSTED') {
            return await prisma.$transaction(async (tx) => {
                // Reverse inventory movements
                for (const line of bill.lines) {
                    await tx.inventoryMovement.create({
                        data: {
                            companyId,
                            productId: line.productId,
                            type: 'OUT',
                            quantity: line.quantity,
                            unitCost: line.unitPrice,
                            referenceType: 'PurchaseBill',
                            referenceId: bill.id,
                        },
                    });

                    // Update product quantity
                    await tx.product.update({
                        where: { id: line.productId },
                        data: {
                            quantityOnHand: {
                                decrement: line.quantity,
                            },
                        },
                    });
                }

                // Void the bill
                return await tx.purchaseBill.update({
                    where: { id },
                    data: { status: 'VOID' },
                });
            });
        }

        return await prisma.purchaseBill.delete({
            where: { id },
        });
    };
}