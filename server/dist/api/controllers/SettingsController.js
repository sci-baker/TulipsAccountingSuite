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
exports.SettingsController = void 0;
const SettingsService_1 = require("../../services/SettingsService");
class SettingsController {
}
exports.SettingsController = SettingsController;
_a = SettingsController;
/**
 * <summary>Gets company settings.</summary>
 */
SettingsController.getSettings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const settings = yield SettingsService_1.SettingsService.getCompanySettings(Number(req.user.companyId));
        res.status(200).json(settings);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Updates company settings.</summary>
 */
SettingsController.updateSettings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { arAccountId, apAccountId, inventoryAccountId, revenueAccountId, cogsAccountId } = req.body;
        const updated = yield SettingsService_1.SettingsService.updateCompanySettings(Number(req.user.companyId), {
            arAccountId: arAccountId ? Number(arAccountId) : null,
            apAccountId: apAccountId ? Number(apAccountId) : null,
            inventoryAccountId: inventoryAccountId ? Number(inventoryAccountId) : null,
            revenueAccountId: revenueAccountId ? Number(revenueAccountId) : null,
            cogsAccountId: cogsAccountId ? Number(cogsAccountId) : null,
        });
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
