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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyService = void 0;
const client_1 = require("@prisma/client");
const db_1 = require("../config/db");
class CompanyService {
}
exports.CompanyService = CompanyService;
_a = CompanyService;
CompanyService.createCompany = (name, address, currencyCode, userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.company.create({
        data: {
            name,
            address,
            currencyCode,
            createdById: userId, // السكيما تتطلب وجود createdById
        },
    });
});
CompanyService.getCompanies = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    // Get all companies that the user belongs to through CompanyUser
    return yield db_1.prisma.company.findMany({
        where: {
            users: {
                some: {
                    userId: userId,
                    status: client_1.UserStatus.ACTIVE
                }
            },
            deletedAt: null // جلب الشركات غير المحذوفة فقط
        },
    });
});
CompanyService.getCompanyById = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.company.findUnique({
        where: { id: companyId },
    });
});
CompanyService.updateCompany = (companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.company.update({
        where: { id: companyId },
        data,
    });
});
CompanyService.deleteCompany = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.company.update({
        where: { id: companyId },
        data: {
            deletedAt: new Date(), // Soft delete
        },
    });
});
/*
learn about prisma
soft delete
data in update
*/ 
