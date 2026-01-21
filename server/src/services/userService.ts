import { PrismaClient, CompanyRole, UserStatusRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db';

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

export class UserService {
    /**
     * ميثود تسجيل الدخول - تولد توكين يحمل كل تفاصيل الـ Role والشركة (CID) و mustChangePassword
     */
    static login = async (email: string, password: string) => {
        const user = await prisma.user.findUnique({
            where: { email },
            include: { companies: true }
        });

        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            throw new Error('Invalid credentials');
        }

        // تحديد الـ Role والـ CompanyId لاستخدامها في التوكين
        const role = user.isSuperAdmin ? 'SUPER_ADMIN' : user.role;
        const companyId = user.companies.length > 0 ? user.companies[0].companyId : null;

        // تحضير الحمولة (Payload) للـ JWT لتخدم نظام الحماية بالفرونت
        const token = jwt.sign(
            {
                sub: user.id, // Standard subject claim
                id: user.id,  // Legacy support
                role: role,
                cid: companyId,
                mustChangePassword: user.mustChangePassword
            },
            JWT_SECRET,
            { expiresIn: '8h' } // Token Validity
        );

        // Return clean user object without sensitive data
        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                role: role,
                status: user.status,
                isSuperAdmin: user.isSuperAdmin,
                mustChangePassword: user.mustChangePassword,
                companyId: companyId
            }
        };
    };

    /**
     * تغيير كلمة المرور للمستخدم (Used for Forced Password Change)
     */
    static changePassword = async (userId: number, oldPassword: string, newPassword: string) => {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) throw new Error('User not found');

        // التحقق من الباسورد القديم
        const isMatch = await bcrypt.compare(oldPassword, user.passwordHash);
        if (!isMatch) throw new Error('Incorrect old password');

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await prisma.user.update({
            where: { id: userId },
            data: {
                passwordHash: hashedPassword,
                mustChangePassword: false
            }
        });

        return { message: 'Password changed successfully' };
    };

    /**
     * التسجيل العام: إنشاء مستخدم كـ Company Admin وإنشاء شركته
     */
    static register = async (email: string, password: string, fullName: string, companyName: string) => {
        const hashedPassword = await bcrypt.hash(password, 10);

        return await prisma.$transaction(async (tx) => {
            // 1. إنشاء الشركة
            const newCompany = await tx.company.create({
                data: {
                    name: companyName,
                    createdById: 0
                }
            });

            // 2. إنشاء المستخدم
            const newUser = await tx.user.create({
                data: {
                    email,
                    passwordHash: hashedPassword,
                    fullName,
                    role: 'COMPANY_ADMIN',
                    isSuperAdmin: false,
                    mustChangePassword: false,
                    companies: {
                        create: {
                            companyId: newCompany.id,
                            role: 'COMPANY_ADMIN'
                        }
                    }
                }
            });

            return newUser;
        });
    };

    /**
     * الحصول على بيانات المستخدم الحالي
     */
    static getCurrentUser = async (userId: number) => {
        return await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                fullName: true,
                role: true,
                isSuperAdmin: true,
                mustChangePassword: true,
                status: true,
                companies: { include: { company: true } }
            }
        });
    };

    /**
     * تحديث بيانات المستخدم
     */
    static updateCurrentUser = async (userId: number, data: any) => {
        const { fullName } = data;
        return await prisma.user.update({
            where: { id: userId },
            data: { fullName }
        });
    };

    /**
     * دعوة مستخدم لشركة (إنشاء حساب جديد وربطه)
     */
    static inviteUserToCompany = async (email: string, fullName: string, password: string, companyId: number, role: CompanyRole) => {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) throw new Error('User already exists');

        const hashedPassword = await bcrypt.hash(password, 10);

        const userStatusRole: UserStatusRole = role === 'COMPANY_ADMIN' ? 'COMPANY_ADMIN' : 'ACCOUNTANT';

        const newUser = await prisma.user.create({
            data: {
                email,
                fullName,
                passwordHash: hashedPassword,
                role: userStatusRole,
                mustChangePassword: true,
                isSuperAdmin: false,
                companies: {
                    create: {
                        companyId,
                        role
                    }
                }
            }
        });

        return newUser;
    };
}

/**
 * الـ Middleware لحماية الـ APIs
 */
export const authMiddleware = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Missing Token' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        return res.status(401).json({ message: 'Invalid Token' });
    }
};