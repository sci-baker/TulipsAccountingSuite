import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware';

const router = Router();

/**
 * ملاحظة: يفترض أن يتم ربط هذا الملف في app.ts كالتالي:
 * app.use('/api/users', userRoutes);
 */

// POST /api/users/register
// عام (Public) - لتسجيل مستخدم جديد مع شركته
router.post('/register', UserController.register);

// POST /api/users/login
// عام (Public) - للحصول على التوكن
router.post('/login', UserController.login);

// GET /api/users/me
// محمي (Protected) - جلب بيانات المستخدم صاحب التوكن
router.get('/me', AuthMiddleware, UserController.getMe);

// PUT /api/users/me
// محمي (Protected) - تحديث بيانات المستخدم صاحب التوكن
router.put('/me', AuthMiddleware, UserController.updateMe);

// POST /api/users/invite
// محمي (Protected) - لدعوة مستخدم جديد لنفس الشركة
router.post('/invite', AuthMiddleware, UserController.inviteUser);

export default router;