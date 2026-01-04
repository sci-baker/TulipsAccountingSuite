import { PrismaClient, CompanyRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { prisma } from '../config/db'; 
const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

export class UserService {
    /**
     * <summary>Registers a user and links them to a company via CompanyUser table.</summary>
     */
    static register = async (email: string, password: string, fullName: string, companyId: number) => {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // إنشاء المستخدم وربطه بالشركة في عملية واحدة (Transaction)
        return await prisma.user.create({
            data: {
                email,
                passwordHash: hashedPassword, // تطابق مع السكيما
                fullName,                    // تطابق مع السكيما
                companies: {
                    create: {
                        companyId: companyId,
                        // هنا يمكنك إضافة role إذا كان جدول CompanyUser يدعمه
                    }
                }
            },
            include: { companies: true }
        });
    };

    /**
     * <summary>Authenticates user using passwordHash.</summary>
     */
    static login = async (email: string, password: string) => {
        const user = await prisma.user.findUnique({
            where: { email },
            include: { companies: true } // لجلب الشركات التي ينتمي إليها
        });

        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            throw new Error('Invalid credentials');
        }

        // نأخذ أول شركة ينتمي إليها المستخدم كمثال للـ Token
        const primaryCompanyId = user.companies.length > 0 ? user.companies[0].companyId : null;

        const token = jwt.sign(
            { id: user.id, companyId: primaryCompanyId }, 
            JWT_SECRET, 
            { expiresIn: '8h' }
        );
        return token;
    };

    /**
     * <summary>Gets current user profile with their companies.</summary>
     */
    static getCurrentUser = async (userId: number) => {
        return await prisma.user.findUnique({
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
    };

    /**
     * <summary>Updates user full name or email.</summary>
     */
    static updateCurrentUser = async (userId: number, data: {fullName?: string, email?: string}) => {
        return await prisma.user.update({
            where: { id: userId },
            data,
        });
    };

    /**
     * <summary>Invites a user to a company. Creates user if doesn't exist, then links to company.</summary>
     */
    static inviteUserToCompany = async (
        email: string, 
        fullName: string, 
        password: string, 
        companyId: number,
        role: string = 'ACCOUNTANT'
    ) => {
        // Check if user already exists
        let user = await prisma.user.findUnique({
            where: { email },
            include: { companies: true }
        });

        if (!user) {
            // Create new user with password
            if (!password) {
                throw new Error('Password is required for new users');
            }
            const hashedPassword = await bcrypt.hash(password, 10);
            user = await prisma.user.create({
                data: {
                    email,
                    passwordHash: hashedPassword,
                    fullName,
                },
                include: { companies: true }
            });
        } else {
            // Check if user is already linked to this company
            const existingLink = user.companies.find(cu => cu.companyId === companyId);
            if (existingLink) {
                throw new Error('User is already a member of this company');
            }
        }

        // Link user to company via CompanyUser
        await prisma.companyUser.create({
            data: {
                userId: user.id,
                companyId: companyId,
                role: (role === 'COMPANY_ADMIN' ? CompanyRole.COMPANY_ADMIN : CompanyRole.ACCOUNTANT),
            }
        });

        // Return user with updated companies
        return await prisma.user.findUnique({
            where: { id: user.id },
            include: { companies: { include: { company: true } } }
        });
    };
}