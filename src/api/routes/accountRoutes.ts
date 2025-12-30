import { Router } from 'express';
import { AccountController } from '../controllers/AccountController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware';

const router = Router();

/**
 * ملاحظة التنظيم:
 * هذا الملف يحتوي على مسارات لـ Accounts و Journal Entries.
 * يفضل ربطه في app.ts مباشرة تحت المسار الأساسي: app.use('/api', accountRoutes);
 */

// --- مسارات الحسابات (Accounts) ---

// POST /api/accounts - إنشاء حساب جديد
router.post('/accounts', AuthMiddleware, AccountController.createAccount);

// GET /api/accounts - جلب جميع حسابات الشركة
router.get('/accounts', AuthMiddleware, AccountController.getAccounts);

// GET /api/accounts/:id - جلب تفاصيل حساب محدد
router.get('/accounts/:id', AuthMiddleware, AccountController.getAccountById);

// PUT /api/accounts/:id - تحديث حساب
router.put('/accounts/:id', AuthMiddleware, AccountController.updateAccount);

// DELETE /api/accounts/:id - تعطيل حساب (Active/Inactive)
router.delete('/accounts/:id', AuthMiddleware, AccountController.deleteAccount);


// --- مسارات القيود اليومية (Journal Entries) ---

// POST /api/journal-entries - إنشاء قيد محاسبي
router.post('/journal-entries', AuthMiddleware, AccountController.createJournalEntry);

// GET /api/journal-entries - جلب جميع قيود الشركة
router.get('/journal-entries', AuthMiddleware, AccountController.getJournalEntries);

export default router;