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
exports.AccountService = void 0;
//const prisma = new PrismaClient();
const db_1 = require("../config/db");
class AccountService {
}
exports.AccountService = AccountService;
_a = AccountService;
/**
 * <summary>Creates a new account in the Chart of Accounts.</summary>
 */
AccountService.createAccount = (name, type, code, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.account.create({
        data: {
            name,
            type,
            code,
            companyId,
        },
    });
});
/**
 * <summary>Retrieves all accounts for a company.</summary>
 */
AccountService.getAccounts = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.account.findMany({
        where: { companyId },
        orderBy: { code: 'asc' }
    });
});
/**
 * <summary>Creates a journal entry with its lines. Validates balance.</summary>
 */
AccountService.createJournalEntry = (companyId, entryData) => __awaiter(void 0, void 0, void 0, function* () {
    const { entryNo, entryDate, description, lines } = entryData;
    // 1. التحقق من توازن القيد
    const totalDebit = lines.reduce((sum, l) => sum + Number(l.debitAmount || 0), 0);
    const totalCredit = lines.reduce((sum, l) => sum + Number(l.creditAmount || 0), 0);
    if (Math.abs(totalDebit - totalCredit) > 0.0001) {
        throw new Error('Journal entry is not balanced.');
    }
    // 2. إنشاء القيد مع الأسطر (استخدام اسم lines كما في السكيما)
    return yield db_1.prisma.journalEntry.create({
        data: {
            companyId,
            entryNo, // حقل إلزامي في السكيما
            entryDate: new Date(entryDate),
            description,
            status: 'POSTED',
            lines: {
                create: lines.map((line, index) => ({
                    companyId,
                    lineNo: index + 1, // حقل إلزامي في السكيما
                    accountId: line.accountId,
                    debitAmount: line.debitAmount,
                    creditAmount: line.creditAmount,
                    description: line.description
                }))
            }
        },
        include: { lines: true } // تم التغيير من journalLines إلى lines
    });
});
/**
 * <summary>Retrieves journal entries with their lines.</summary>
 */
AccountService.getJournalEntries = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.journalEntry.findMany({
        where: { companyId },
        include: { lines: true }, // تم التغيير لتطابق السكيما
        orderBy: { entryDate: 'desc' }
    });
});
/**
 * <summary>Retrieves an account by ID for a specific company.</summary>
 */
AccountService.getAccountById = (id, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.account.findFirst({
        where: {
            id,
            companyId
        },
    });
});
/**
 * <summary>Updates an account.</summary>
 */
AccountService.updateAccount = (id, companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    // Verify account belongs to company
    const account = yield db_1.prisma.account.findFirst({
        where: { id, companyId }
    });
    if (!account) {
        throw new Error('Account not found');
    }
    return yield db_1.prisma.account.update({
        where: { id },
        data,
    });
});
/**
 * <summary>Deletes (soft deletes by setting isActive to false) an account.</summary>
 */
AccountService.deleteAccount = (id, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    // Verify account belongs to company
    const account = yield db_1.prisma.account.findFirst({
        where: { id, companyId }
    });
    if (!account) {
        throw new Error('Account not found');
    }
    return yield db_1.prisma.account.update({
        where: { id },
        data: { isActive: false },
    });
});
