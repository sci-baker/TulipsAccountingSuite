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
exports.CompanyController = void 0;
const CompanyService_1 = require("../../services/CompanyService");
class CompanyController {
}
exports.CompanyController = CompanyController;
_a = CompanyController;
/**
 * <summary>Creates a new company.</summary>
 */
CompanyController.createCompany = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, address, currencyCode } = req.body;
    try {
        // نمرر الـ userId من التوكن (req.user.id)
        const company = yield CompanyService_1.CompanyService.createCompany(name, address, currencyCode, req.user.id);
        res.status(201).json(company);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Gets all companies for the current user.</summary>
 */
CompanyController.getCompanies = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const companies = yield CompanyService_1.CompanyService.getCompanies(Number(req.user.id));
        res.status(200).json(companies);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Gets a company by ID.</summary>
 */
CompanyController.getCompanyById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id); // تحويل ID إلى Number
        const company = yield CompanyService_1.CompanyService.getCompanyById(id);
        if (!company)
            return res.status(404).json({ message: "Company not found" });
        res.status(200).json(company);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Updates company data.</summary>
 */
CompanyController.updateCompany = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const updated = yield CompanyService_1.CompanyService.updateCompany(id, req.body);
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Soft deletes a company.</summary>
 */
CompanyController.deleteCompany = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        yield CompanyService_1.CompanyService.deleteCompany(id);
        res.status(200).json({ message: "Company soft-deleted successfully" });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
