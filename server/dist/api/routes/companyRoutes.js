"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const CompanyController_1 = require("../controllers/CompanyController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const router = (0, express_1.Router)();
/**
 * جميع هذه المسارات تفترض أنك قمت بربط الراوتر في ملف app.ts أو server.ts
 * باستخدام: app.use('/api/companies', companyRoutes);
 */
// POST /api/companies
router.post('/', AuthMiddleware_1.AuthMiddleware, CompanyController_1.CompanyController.createCompany);
// GET /api/companies
router.get('/', AuthMiddleware_1.AuthMiddleware, CompanyController_1.CompanyController.getCompanies);
// GET /api/companies/:id
router.get('/:id', AuthMiddleware_1.AuthMiddleware, CompanyController_1.CompanyController.getCompanyById);
// PUT /api/companies/:id
router.put('/:id', AuthMiddleware_1.AuthMiddleware, CompanyController_1.CompanyController.updateCompany);
// DELETE /api/companies/:id
router.delete('/:id', AuthMiddleware_1.AuthMiddleware, CompanyController_1.CompanyController.deleteCompany);
exports.default = router;
