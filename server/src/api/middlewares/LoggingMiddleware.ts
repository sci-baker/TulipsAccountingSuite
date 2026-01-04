import { Request, Response, NextFunction } from 'express';

export const LoggingMiddleware = (req: Request, res: Response, next: NextFunction) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - Body:`, req.body);
    next(); // متابعة الـ Request إلى الـ Controller
};
