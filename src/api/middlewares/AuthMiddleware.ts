import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const AuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1]; // استخراج الـ Token من الـ Authorization Header

    if (!token) {
        return res.status(401).json({ message: 'Authorization token is missing' });
    }

    try {
        // التحقق من صحة الـ Token باستخدام JWT
        const decoded = jwt.verify(token, 'secretKey') as { id: number; companyId: number | null };
        req.user = decoded; // إضافة بيانات المستخدم إلى الـ Request
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Invalid token' });
    }
};
