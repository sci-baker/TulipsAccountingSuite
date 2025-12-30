import { Request, Response, NextFunction } from 'express';

export const RoleMiddleware = (roles: string[]) => {
    return (req: Request & { user?: { id: number; companyId: number | null; role?: string } }, res: Response, next: NextFunction) => {
        const userRole = req.user && typeof req.user.role === 'string' ? req.user.role : undefined; // الحصول على دور المستخدم من الـ JWT

        if (!userRole || !roles.includes(userRole)) {
            return res.status(403).json({ message: 'You do not have the necessary permissions' });
        }

        next();
    };
};
