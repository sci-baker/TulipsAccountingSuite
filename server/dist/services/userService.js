"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = exports.UserService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("../config/db");
const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';
class UserService {
}
exports.UserService = UserService;
_a = UserService;
/**
 * ميثود تسجيل الدخول - تولد توكين يحمل كل تفاصيل الـ Role والشركة (CID)
 */
UserService.login = (email, password) => __awaiter(void 0, void 0, void 0, function* () {
    var _b;
    const user = yield db_1.prisma.user.findUnique({
        where: { email },
        include: { companies: true }
    });
    if (!user || !(yield bcryptjs_1.default.compare(password, user.passwordHash))) {
        throw new Error('Invalid credentials');
    }
    // تحضير الحمولة (Payload) للـ JWT لتخدم نظام الحماية بالفرونت
    const token = jsonwebtoken_1.default.sign({
        id: user.id,
        // نأخذ الـ role مباشرة من اليوزر أو السوبر أدمن (Prisma Fix)
        role: user.isSuperAdmin ? 'SUPER_ADMIN' : user.role,
        // نأخذ الـ companyId لأول شركة مشترك فيها (Tenant ID)
        cid: ((_b = user.companies[0]) === null || _b === void 0 ? void 0 : _b.companyId) || null
    }, JWT_SECRET, { expiresIn: '8h' });
    return { token, user };
});
/**
 * التسجيل العام: إنشاء مستخدم كـ Company Admin وإنشاء شركته
 */
UserService.register = (email, password, fullName, companyName) => __awaiter(void 0, void 0, void 0, function* () {
    const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
    return yield db_1.prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        // 1. إنشاء الشركة أولاً (بناءً على طلبك)
        const newCompany = yield tx.company.create({
            data: {
                name: companyName,
                createdById: 0 // سيتم تحديثه لاحقاً أو استخدامه كمرجع
            }
        });
        // 2. إنشاء المستخدم وربطه بالشركة برتبة أدمن
        const newUser = yield tx.user.create({
            data: {
                email,
                passwordHash: hashedPassword,
                fullName,
                role: 'COMPANY_ADMIN',
                companies: {
                    create: {
                        companyId: newCompany.id,
                        role: 'COMPANY_ADMIN'
                    }
                }
            }
        });
        return newUser;
    }));
});
/**
 * ميثود البروفايل لضمان وصول الـ Role والـ Companies كاملة للفرونت
 */
UserService.getCurrentUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            fullName: true,
            role: true,
            isSuperAdmin: true,
            status: true,
            companies: { include: { company: true } }
        }
    });
});
/**
 * الـ Middleware (خارج الكلاس) لحماية الـ APIs ببيانات التوكين
 */
const authMiddleware = (req, res, next) => {
    var _b;
    const token = (_b = req.headers.authorization) === null || _b === void 0 ? void 0 : _b.split(' ')[1];
    if (!token)
        return res.status(401).json({ message: 'Missing Token' });
    try {
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.user = decoded; // الآن req.user.role و req.user.cid متاحين للباك-أند
        next();
    }
    catch (_c) {
        return res.status(401).json({ message: 'Invalid Token' });
    }
};
exports.authMiddleware = authMiddleware;
