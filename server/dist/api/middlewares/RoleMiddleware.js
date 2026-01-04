"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleMiddleware = void 0;
const RoleMiddleware = (roles) => {
    return (req, res, next) => {
        const userRole = req.user && typeof req.user.role === 'string' ? req.user.role : undefined; // الحصول على دور المستخدم من الـ JWT
        if (!userRole || !roles.includes(userRole)) {
            return res.status(403).json({ message: 'You do not have the necessary permissions' });
        }
        next();
    };
};
exports.RoleMiddleware = RoleMiddleware;
