"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggingMiddleware = void 0;
const LoggingMiddleware = (req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - Body:`, req.body);
    next(); // متابعة الـ Request إلى الـ Controller
};
exports.LoggingMiddleware = LoggingMiddleware;
