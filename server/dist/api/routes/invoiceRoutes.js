"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const InvoiceController_1 = require("../controllers/InvoiceController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const router = (0, express_1.Router)();
/**
 * ملاحظة: يفضل ربط هذا الملف في app.ts كالتالي:
 * app.use('/api', invoiceRoutes);
 */
// --- فاتورة المبيعات (Sales Invoices) ---
// POST /api/sales-invoices - إنشاء فاتورة مبيعات، قيد محاسبي، وحركة مخزون
router.post('/sales-invoices', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.createSalesInvoice);
// GET /api/sales-invoices - جلب جميع فواتير المبيعات للشركة
router.get('/sales-invoices', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.getSalesInvoices);
// GET /api/sales-invoices/:id - جلب تفاصيل فاتورة مبيعات محددة
router.get('/sales-invoices/:id', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.getInvoiceById);
// --- فواتير المشتريات (Purchase Bills) ---
// POST /api/purchase-bills - إنشاء فاتورة مشتريات وتحديث المخزون
router.post('/purchase-bills', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.createPurchaseBill);
// GET /api/purchase-bills - جلب جميع فواتير المشتريات للشركة
router.get('/purchase-bills', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.getPurchaseBills);
// GET /api/purchase-bills/:id - جلب تفاصيل فاتورة مشتريات محددة
router.get('/purchase-bills/:id', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.getPurchaseBillById);
// PUT /api/purchase-bills/:id - تحديث فاتورة مشتريات
router.put('/purchase-bills/:id', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.updatePurchaseBill);
// DELETE /api/purchase-bills/:id - حذف/إلغاء فاتورة مشتريات
router.delete('/purchase-bills/:id', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.deletePurchaseBill);
// --- عمليات عامة على الفواتير ---
// PUT /api/invoices/:id - تحديث فاتورة (ملاحظة: في المحاسبة يفضل استخدام Cancel/Re-issue)
// router.put('/invoices/:id', AuthMiddleware, InvoiceController.updateInvoice); 
// DELETE /api/invoices/:id - إلغاء الفاتورة (Void)
router.delete('/invoices/:id', AuthMiddleware_1.AuthMiddleware, InvoiceController_1.InvoiceController.deleteInvoice);
exports.default = router;
