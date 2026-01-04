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
exports.InvoiceController = void 0;
const InvoiceService_1 = require("../../services/InvoiceService");
/**
 * Controller for handling Sales Invoices and Purchase Bills.
 */
class InvoiceController {
}
exports.InvoiceController = InvoiceController;
_a = InvoiceController;
/**
 * <summary>POST /api/sales-invoices: Creates a sales invoice, stock move, and journal entry.</summary>
 */
InvoiceController.createSalesInvoice = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const companyId = Number(req.user.companyId);
        const invoice = yield InvoiceService_1.InvoiceService.createSalesInvoice(companyId, req.body);
        res.status(201).json(invoice);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>POST /api/purchase-bills: Creates a purchase bill and updates stock.</summary>
 */
InvoiceController.createPurchaseBill = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const companyId = Number(req.user.companyId);
        const bill = yield InvoiceService_1.InvoiceService.createPurchaseBill(companyId, req.body);
        res.status(201).json(bill);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/sales-invoices: Retrieves all sales invoices.</summary>
 */
InvoiceController.getSalesInvoices = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const invoices = yield InvoiceService_1.InvoiceService.getSalesInvoices(Number(req.user.companyId));
        res.status(200).json(invoices);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/sales-invoices/:id: Retrieves a single invoice by ID.</summary>
 */
InvoiceController.getInvoiceById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const invoice = yield InvoiceService_1.InvoiceService.getSalesInvoiceById(Number(req.params.id));
        if (!invoice || invoice.companyId !== Number(req.user.companyId)) {
            return res.status(404).json({ message: "Invoice not found" });
        }
        res.status(200).json(invoice);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>DELETE /api/sales-invoices/:id: Voids/Deletes an invoice.</summary>
 */
InvoiceController.deleteInvoice = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // منطق الحذف هنا يعتمد على سياسة النظام (يفضل عمل Void وليس حذف نهائي)
    res.status(501).json({ message: "Not implemented: Use VOID status instead of hard delete." });
});
/**
 * <summary>GET /api/purchase-bills: Retrieves all purchase bills.</summary>
 */
InvoiceController.getPurchaseBills = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bills = yield InvoiceService_1.InvoiceService.getPurchaseBills(Number(req.user.companyId));
        res.status(200).json(bills);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/purchase-bills/:id: Retrieves a single purchase bill by ID.</summary>
 */
InvoiceController.getPurchaseBillById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const bill = yield InvoiceService_1.InvoiceService.getPurchaseBillById(id, Number(req.user.companyId));
        if (!bill)
            return res.status(404).json({ message: 'Purchase bill not found' });
        res.status(200).json(bill);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>PUT /api/purchase-bills/:id: Updates a purchase bill.</summary>
 */
InvoiceController.updatePurchaseBill = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const updated = yield InvoiceService_1.InvoiceService.updatePurchaseBill(id, Number(req.user.companyId), req.body);
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>DELETE /api/purchase-bills/:id: Deletes (voids) a purchase bill.</summary>
 */
InvoiceController.deletePurchaseBill = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        yield InvoiceService_1.InvoiceService.deletePurchaseBill(id, Number(req.user.companyId));
        res.status(200).json({ message: 'Purchase bill deleted/voided successfully' });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
