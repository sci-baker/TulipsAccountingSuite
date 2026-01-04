"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantMiddleware = void 0;
const TenantMiddleware = (req, res, next) => {
    var _a;
    const userCompanyId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId; // الحصول على `companyId` من الـ JWT
    const requestedCompanyId = req.params.companyId; // الحصول على `companyId` من الـ URL params
    // Ensure both values are the same type before comparing (convert to string)
    if (userCompanyId === undefined ||
        requestedCompanyId === undefined ||
        String(userCompanyId) !== String(requestedCompanyId)) {
        return res.status(403).json({ message: 'You are not authorized to access this company data' });
    }
    next();
};
exports.TenantMiddleware = TenantMiddleware;
