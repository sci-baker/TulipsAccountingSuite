import { Router } from 'express';
import { CompanyController } from '../controllers/CompanyController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware'; 

const router = Router();

/**
 * جميع هذه المسارات تفترض أنك قمت بربط الراوتر في ملف app.ts أو server.ts 
 * باستخدام: app.use('/api/companies', companyRoutes);
 */

// POST /api/companies
router.post('/', AuthMiddleware, CompanyController.createCompany);

// GET /api/companies
router.get('/', AuthMiddleware, CompanyController.getCompanies);

// GET /api/companies/:id
router.get('/:id', AuthMiddleware, CompanyController.getCompanyById);

// PUT /api/companies/:id
router.put('/:id', AuthMiddleware, CompanyController.updateCompany);

// DELETE /api/companies/:id
router.delete('/:id', AuthMiddleware, CompanyController.deleteCompany);

export default router;