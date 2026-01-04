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
exports.AccountController = void 0;
const AccountService_1 = require("../../services/AccountService");
class AccountController {
}
exports.AccountController = AccountController;
_a = AccountController;
/**
 * <summary>POST /api/accounts</summary>
 */
AccountController.createAccount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, type, code } = req.body;
    try {
        const result = yield AccountService_1.AccountService.createAccount(name, type, code, Number(req.user.companyId));
        res.status(201).json(result);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/accounts</summary>
 */
AccountController.getAccounts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const accounts = yield AccountService_1.AccountService.getAccounts(Number(req.user.companyId));
        res.status(200).json(accounts);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>POST /api/journal-entries</summary>
 */
AccountController.createJournalEntry = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const entry = yield AccountService_1.AccountService.createJournalEntry(Number(req.user.companyId), req.body);
        res.status(201).json(entry);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/journal-entries</summary>
 */
AccountController.getJournalEntries = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const entries = yield AccountService_1.AccountService.getJournalEntries(Number(req.user.companyId));
        res.status(200).json(entries);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/accounts/:id</summary>
 */
AccountController.getAccountById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const account = yield AccountService_1.AccountService.getAccountById(id, Number(req.user.companyId));
        if (!account)
            return res.status(404).json({ message: 'Account not found' });
        res.status(200).json(account);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>PUT /api/accounts/:id</summary>
 */
AccountController.updateAccount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const updated = yield AccountService_1.AccountService.updateAccount(id, Number(req.user.companyId), req.body);
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>DELETE /api/accounts/:id</summary>
 */
AccountController.deleteAccount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        yield AccountService_1.AccountService.deleteAccount(id, Number(req.user.companyId));
        res.status(200).json({ message: 'Account deleted successfully' });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
