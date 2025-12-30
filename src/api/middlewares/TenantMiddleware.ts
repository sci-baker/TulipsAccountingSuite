import { Request, Response, NextFunction } from 'express';

export const TenantMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const userCompanyId = req.user?.companyId; // الحصول على `companyId` من الـ JWT
    const requestedCompanyId = req.params.companyId; // الحصول على `companyId` من الـ URL params

    // Ensure both values are the same type before comparing (convert to string)
    if (
        userCompanyId === undefined ||
        requestedCompanyId === undefined ||
        String(userCompanyId) !== String(requestedCompanyId)
    ) {
        return res.status(403).json({ message: 'You are not authorized to access this company data' });
    }

    next();
};
