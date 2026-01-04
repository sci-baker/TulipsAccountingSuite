import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// تأكد من استخدام نفس المفتاح الموجود في UserService
const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

export const AuthMiddleware = (req: any, res: Response, next: NextFunction) => {
    // 1. استخراج الـ Token من الـ Authorization Header (Bearer <token>)
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Authorization token is missing' });
    }

    try {
        // 2. التحقق من صحة الـ Token باستخدام نفس المفتاح المستخدم في التوليد
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number; companyId: number | null };
        
        // 3. إضافة بيانات المستخدم إلى الـ Request لكي تستخدمها الـ Controllers
        req.user = decoded; 
        
        next(); // السماح بمرور الطلب للمرحلة التالية
    } catch (error) {
        return res.status(403).json({ message: 'Invalid token or expired' });
    }
};