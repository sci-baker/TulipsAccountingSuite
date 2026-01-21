"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
// تأكد من استخدام نفس المفتاح الموجود في UserService
const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';
const AuthMiddleware = (req, res, next) => {
    // 1. استخراج الـ Token من الـ Authorization Header (Bearer <token>)
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Authorization token is missing' });
    }
    try {
        // 1. التعديل هنا: إضافة الـ role لنوع البيانات المستخرجة من التوكين
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        // 2. ربط الأوبجكت بطلب الـ Request
        req.user = decoded;
        next();
    }
    catch (error) {
        return res.status(403).json({ message: 'Invalid token or expired' });
    }
};
exports.AuthMiddleware = AuthMiddleware;
