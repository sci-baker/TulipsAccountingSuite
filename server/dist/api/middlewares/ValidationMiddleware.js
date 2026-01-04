"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationMiddleware = void 0;
const ValidationMiddleware = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body); // التحقق من البيانات
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
        next(); // إذا كانت البيانات صحيحة، ننتقل إلى الـ Controller
    };
};
exports.ValidationMiddleware = ValidationMiddleware;
