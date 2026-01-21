import { Router, Request, Response } from 'express';
import { UserController } from '../controllers/UserController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware';

const router = Router();


router.post('/login', UserController.login);
router.post('/change-password', AuthMiddleware, UserController.changePassword);
router.post('/logout', (req: Request, res: Response) => {
    // JWT is stateless, so logout is typically handled client-side by removing the token
    res.status(200).json({ message: 'Logged out successfully' });
});

export default router;
