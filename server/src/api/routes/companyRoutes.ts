import { Router } from 'express';
import { CompanyController } from '../controllers/CompanyController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware';
import { RoleMiddleware } from '../middlewares/RoleMiddleware';

const router = Router();

// Super Admin routes for company management
router.post('/create-with-admin',
    AuthMiddleware,
    RoleMiddleware(['SUPER_ADMIN']),
    CompanyController.createCompanyWithAdmin
);

router.get('/',
    AuthMiddleware,
    RoleMiddleware(['SUPER_ADMIN']),
    CompanyController.getAllCompanies
);

router.get('/:id',
    AuthMiddleware,
    CompanyController.getCompanyById
);

export default router;