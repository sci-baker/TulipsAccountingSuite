"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UserController_1 = require("../controllers/UserController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const router = (0, express_1.Router)();
/**
 * ملاحظة: يفترض أن يتم ربط هذا الملف في app.ts كالتالي:
 * app.use('/api/users', userRoutes);
 */
// POST /api/users/register
// عام (Public) - لتسجيل مستخدم جديد مع شركته
router.post('/register', UserController_1.UserController.register);
// POST /api/users/login
// عام (Public) - للحصول على التوكن
router.post('/login', UserController_1.UserController.login);
// GET /api/users/me
// محمي (Protected) - جلب بيانات المستخدم صاحب التوكن
router.get('/me', AuthMiddleware_1.AuthMiddleware, UserController_1.UserController.getMe);
// PUT /api/users/me
// محمي (Protected) - تحديث بيانات المستخدم صاحب التوكن
router.put('/me', AuthMiddleware_1.AuthMiddleware, UserController_1.UserController.updateMe);
// POST /api/users/invite
// محمي (Protected) - لدعوة مستخدم جديد لنفس الشركة
router.post('/invite', AuthMiddleware_1.AuthMiddleware, UserController_1.UserController.inviteUser);
exports.default = router;
