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
exports.SettingsService = void 0;
const db_1 = require("../config/db");
class SettingsService {
}
exports.SettingsService = SettingsService;
_a = SettingsService;
/**
 * <summary>Gets or creates company settings.</summary>
 */
SettingsService.getCompanySettings = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    let settings = yield db_1.prisma.companySettings.findUnique({
        where: { companyId },
    });
    if (!settings) {
        // Create default settings if they don't exist
        settings = yield db_1.prisma.companySettings.create({
            data: { companyId },
        });
    }
    return settings;
});
/**
 * <summary>Updates company settings.</summary>
 */
SettingsService.updateCompanySettings = (companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    // Verify company exists
    const company = yield db_1.prisma.company.findUnique({
        where: { id: companyId },
    });
    if (!company) {
        throw new Error('Company not found');
    }
    // Verify accounts exist if provided
    if (data.arAccountId) {
        const account = yield db_1.prisma.account.findFirst({
            where: { id: data.arAccountId, companyId },
        });
        if (!account)
            throw new Error('AR Account not found');
    }
    if (data.apAccountId) {
        const account = yield db_1.prisma.account.findFirst({
            where: { id: data.apAccountId, companyId },
        });
        if (!account)
            throw new Error('AP Account not found');
    }
    if (data.inventoryAccountId) {
        const account = yield db_1.prisma.account.findFirst({
            where: { id: data.inventoryAccountId, companyId },
        });
        if (!account)
            throw new Error('Inventory Account not found');
    }
    if (data.revenueAccountId) {
        const account = yield db_1.prisma.account.findFirst({
            where: { id: data.revenueAccountId, companyId },
        });
        if (!account)
            throw new Error('Revenue Account not found');
    }
    if (data.cogsAccountId) {
        const account = yield db_1.prisma.account.findFirst({
            where: { id: data.cogsAccountId, companyId },
        });
        if (!account)
            throw new Error('COGS Account not found');
    }
    // Update or create settings
    return yield db_1.prisma.companySettings.upsert({
        where: { companyId },
        update: data,
        create: Object.assign({ companyId }, data),
    });
});
