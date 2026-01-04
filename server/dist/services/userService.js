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
exports.UserService = void 0;
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("../config/db");
const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';
class UserService {
}
exports.UserService = UserService;
_a = UserService;
/**
 * <summary>Registers a user and links them to a company via CompanyUser table.</summary>
 */
UserService.register = (email, password, fullName, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
    // إنشاء المستخدم وربطه بالشركة في عملية واحدة (Transaction)
    return yield db_1.prisma.user.create({
        data: {
            email,
            passwordHash: hashedPassword, // تطابق مع السكيما
            fullName, // تطابق مع السكيما
            companies: {
                create: {
                    companyId: companyId,
                    // هنا يمكنك إضافة role إذا كان جدول CompanyUser يدعمه
                }
            }
        },
        include: { companies: true }
    });
});
/**
 * <summary>Authenticates user using passwordHash.</summary>
 */
UserService.login = (email, password) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield db_1.prisma.user.findUnique({
        where: { email },
        include: { companies: true } // لجلب الشركات التي ينتمي إليها
    });
    if (!user || !(yield bcryptjs_1.default.compare(password, user.passwordHash))) {
        throw new Error('Invalid credentials');
    }
    // نأخذ أول شركة ينتمي إليها المستخدم كمثال للـ Token
    const primaryCompanyId = user.companies.length > 0 ? user.companies[0].companyId : null;
    const token = jsonwebtoken_1.default.sign({ id: user.id, companyId: primaryCompanyId }, JWT_SECRET, { expiresIn: '8h' });
    return token;
});
/**
 * <summary>Gets current user profile with their companies.</summary>
 */
UserService.getCurrentUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            fullName: true,
            isSuperAdmin: true,
            status: true,
            companies: {
                include: { company: true } // جلب بيانات الشركات أيضاً
            }
        }
    });
});
/**
 * <summary>Updates user full name or email.</summary>
 */
UserService.updateCurrentUser = (userId, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.user.update({
        where: { id: userId },
        data,
    });
});
/**
 * <summary>Invites a user to a company. Creates user if doesn't exist, then links to company.</summary>
 */
UserService.inviteUserToCompany = (email_1, fullName_1, password_1, companyId_1, ...args_1) => __awaiter(void 0, [email_1, fullName_1, password_1, companyId_1, ...args_1], void 0, function* (email, fullName, password, companyId, role = 'ACCOUNTANT') {
    // Check if user already exists
    let user = yield db_1.prisma.user.findUnique({
        where: { email },
        include: { companies: true }
    });
    if (!user) {
        // Create new user with password
        if (!password) {
            throw new Error('Password is required for new users');
        }
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        user = yield db_1.prisma.user.create({
            data: {
                email,
                passwordHash: hashedPassword,
                fullName,
            },
            include: { companies: true }
        });
    }
    else {
        // Check if user is already linked to this company
        const existingLink = user.companies.find(cu => cu.companyId === companyId);
        if (existingLink) {
            throw new Error('User is already a member of this company');
        }
    }
    // Link user to company via CompanyUser
    yield db_1.prisma.companyUser.create({
        data: {
            userId: user.id,
            companyId: companyId,
            role: (role === 'COMPANY_ADMIN' ? client_1.CompanyRole.COMPANY_ADMIN : client_1.CompanyRole.ACCOUNTANT),
        }
    });
    // Return user with updated companies
    return yield db_1.prisma.user.findUnique({
        where: { id: user.id },
        include: { companies: { include: { company: true } } }
    });
});
