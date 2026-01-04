"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoiceService = void 0;
const db_1 = require("../config/db");
class InvoiceService {
}
exports.InvoiceService = InvoiceService;
_a = InvoiceService;
/**
 * <summary>Creates a Sales Invoice, its Journal Entry, and Inventory Movements.</summary>
 */
InvoiceService.createSalesInvoice = (companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    const { customerId, invoiceNo, invoiceDate, dueDate, lines } = data;
    return yield db_1.prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        // 1. حساب المجموع الإجمالي
        const totalAmount = lines.reduce((sum, line) => sum + (line.quantity * line.unitPrice), 0);
        // 2. إنشاء الفاتورة مع الأسطر
        const invoice = yield tx.salesInvoice.create({
            data: {
                companyId,
                invoiceNo,
                customerId,
                invoiceDate: new Date(invoiceDate),
                dueDate: dueDate ? new Date(dueDate) : null,
                totalAmount,
                status: 'POSTED',
                lines: {
                    create: lines.map((line) => ({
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
            yield tx.inventoryMovement.create({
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
        const journalEntry = yield tx.journalEntry.create({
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
        return yield tx.salesInvoice.update({
            where: { id: invoice.id },
            data: { journalEntryId: journalEntry.id },
            include: { lines: true, journalEntry: true }
        });
    }));
});
/**
 * <summary>Creates a Purchase Bill and updates stock (IN).</summary>
 */
InvoiceService.createPurchaseBill = (companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    const { supplierId, billNo, billDate, dueDate, lines } = data;
    return yield db_1.prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        const totalAmount = lines.reduce((sum, line) => sum + (line.quantity * line.unitPrice), 0);
        const bill = yield tx.purchaseBill.create({
            data: {
                companyId,
                billNo,
                supplierId,
                billDate: new Date(billDate),
                dueDate: dueDate ? new Date(dueDate) : null,
                totalAmount,
                status: 'POSTED',
                lines: {
                    create: lines.map((line) => ({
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
            yield tx.inventoryMovement.create({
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
    }));
});
/**
 * <summary>Gets all sales invoices for a company.</summary>
 */
InvoiceService.getSalesInvoices = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.salesInvoice.findMany({
        where: { companyId },
        include: { customer: true, lines: true }
    });
});
/**
 * <summary>Gets a specific sales invoice by ID.</summary>
 */
InvoiceService.getSalesInvoiceById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.salesInvoice.findUnique({
        where: { id },
        include: { customer: true, lines: { include: { product: true } }, journalEntry: true }
    });
});
/**
 * <summary>Gets all purchase bills for a company.</summary>
 */
InvoiceService.getPurchaseBills = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.purchaseBill.findMany({
        where: { companyId },
        include: { supplier: true, lines: true },
        orderBy: { billDate: 'desc' },
    });
});
/**
 * <summary>Gets a specific purchase bill by ID.</summary>
 */
InvoiceService.getPurchaseBillById = (id, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.purchaseBill.findFirst({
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
});
/**
 * <summary>Updates a purchase bill.</summary>
 */
InvoiceService.updatePurchaseBill = (id, companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    const bill = yield db_1.prisma.purchaseBill.findFirst({
        where: { id, companyId },
    });
    if (!bill) {
        throw new Error('Purchase bill not found');
    }
    if (bill.status === 'POSTED') {
        throw new Error('Cannot update a posted bill');
    }
    return yield db_1.prisma.purchaseBill.update({
        where: { id },
        data: {
            billDate: data.billDate ? new Date(data.billDate) : undefined,
            dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
            status: data.status,
        },
    });
});
/**
 * <summary>Deletes (voids) a purchase bill.</summary>
 */
InvoiceService.deletePurchaseBill = (id, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    const bill = yield db_1.prisma.purchaseBill.findFirst({
        where: { id, companyId },
        include: { lines: true },
    });
    if (!bill) {
        throw new Error('Purchase bill not found');
    }
    // If posted, reverse inventory movements
    if (bill.status === 'POSTED') {
        return yield db_1.prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            // Reverse inventory movements
            for (const line of bill.lines) {
                yield tx.inventoryMovement.create({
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
                yield tx.product.update({
                    where: { id: line.productId },
                    data: {
                        quantityOnHand: {
                            decrement: line.quantity,
                        },
                    },
                });
            }
            // Void the bill
            return yield tx.purchaseBill.update({
                where: { id },
                data: { status: 'VOID' },
            });
        }));
    }
    return yield db_1.prisma.purchaseBill.delete({
        where: { id },
    });
});
