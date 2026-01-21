import { Request, Response } from 'express';
import { prisma } from '../../config/db';
import bcrypt from 'bcryptjs';
import { UserStatusRole } from '@prisma/client';

export class CompanyController {
    /**
     * Get all companies (Super Admin only)
     */
    static getAllCompanies = async (req: any, res: Response) => {
        try {
            const companies = await prisma.company.findMany({
                where: { deletedAt: null },
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    name: true,
                    address: true,
                    currencyCode: true,
                    timezone: true,
                    createdAt: true,
                    _count: {
                        select: {
                            users: true
                        }
                    }
                }
            });

            res.status(200).json(companies);
        } catch (error: any) {
            res.status(500).json({ message: error.message });
        }
    };

    /**
     * Create company with admin user (Super Admin only)
     */
    static createCompanyWithAdmin = async (req: any, res: Response) => {
        const { companyName, address, currencyCode, adminFullName, adminEmail, adminPassword } = req.body;

        try {
            // Check if email already exists
            const existingUser = await prisma.user.findUnique({
                where: { email: adminEmail }
            });

            if (existingUser) {
                return res.status(400).json({ message: 'Email already exists' });
            }

            const hashedPassword = await bcrypt.hash(adminPassword, 10);

            // Create company and admin in transaction
            const result = await prisma.$transaction(async (tx) => {
                // 1. Create company
                const company = await tx.company.create({
                    data: {
                        name: companyName,
                        address: address || null,
                        currencyCode: currencyCode || 'USD',
                        timezone: 'UTC',
                        createdById: req.user.id // Super Admin ID
                    }
                });

                // 2. Create admin user
                const admin = await tx.user.create({
                    data: {
                        email: adminEmail,
                        passwordHash: hashedPassword,
                        fullName: adminFullName,
                        role: UserStatusRole.COMPANY_ADMIN,
                        isSuperAdmin: false,
                        mustChangePassword: true, // Force password change on first login
                        companies: {
                            create: {
                                companyId: company.id,
                                role: 'COMPANY_ADMIN'
                            }
                        }
                    }
                });

                return { company, admin };
            });

            res.status(201).json({
                message: 'Company and admin created successfully',
                company: result.company,
                admin: {
                    id: result.admin.id,
                    email: result.admin.email,
                    fullName: result.admin.fullName
                }
            });
        } catch (error: any) {
            res.status(500).json({ message: error.message });
        }
    };

    /**
     * Get single company details
     */
    static getCompanyById = async (req: any, res: Response) => {
        const { id } = req.params;

        try {
            const company = await prisma.company.findUnique({
                where: { id: parseInt(id) },
                include: {
                    users: {
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    email: true,
                                    fullName: true,
                                    role: true,
                                    status: true
                                }
                            }
                        }
                    }
                }
            });

            if (!company) {
                return res.status(404).json({ message: 'Company not found' });
            }

            res.status(200).json(company);
        } catch (error: any) {
            res.status(500).json({ message: error.message });
        }
    };
}