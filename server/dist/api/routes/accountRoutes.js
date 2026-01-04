"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AccountController_1 = require("../controllers/AccountController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const router = (0, express_1.Router)();
/**
 * ملاحظة التنظيم:
 * هذا الملف يحتوي على مسارات لـ Accounts و Journal Entries.
 * يفضل ربطه في app.ts مباشرة تحت المسار الأساسي: app.use('/api', accountRoutes);
 */
// --- مسارات الحسابات (Accounts) ---
// POST /api/accounts - إنشاء حساب جديد
router.post('/accounts', AuthMiddleware_1.AuthMiddleware, AccountController_1.AccountController.createAccount);
// GET /api/accounts - جلب جميع حسابات الشركة
router.get('/accounts', AuthMiddleware_1.AuthMiddleware, AccountController_1.AccountController.getAccounts);
// GET /api/accounts/:id - جلب تفاصيل حساب محدد
router.get('/accounts/:id', AuthMiddleware_1.AuthMiddleware, AccountController_1.AccountController.getAccountById);
// PUT /api/accounts/:id - تحديث حساب
router.put('/accounts/:id', AuthMiddleware_1.AuthMiddleware, AccountController_1.AccountController.updateAccount);
// DELETE /api/accounts/:id - تعطيل حساب (Active/Inactive)
router.delete('/accounts/:id', AuthMiddleware_1.AuthMiddleware, AccountController_1.AccountController.deleteAccount);
// --- مسارات القيود اليومية (Journal Entries) ---
// POST /api/journal-entries - إنشاء قيد محاسبي
router.post('/journal-entries', AuthMiddleware_1.AuthMiddleware, AccountController_1.AccountController.createJournalEntry);
// GET /api/journal-entries - جلب جميع قيود الشركة
router.get('/journal-entries', AuthMiddleware_1.AuthMiddleware, AccountController_1.AccountController.getJournalEntries);
exports.default = router;
