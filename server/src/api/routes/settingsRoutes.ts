import { Router } from 'express';
import { SettingsController } from '../controllers/SettingsController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware';

const router = Router();

/**
 * Routes for managing Company Settings
 * Mounted at: /api/settings
 */

// GET /api/settings - Get company settings
router.get('/', AuthMiddleware, SettingsController.getSettings);

// PUT /api/settings - Update company settings
router.put('/', AuthMiddleware, SettingsController.updateSettings);

export default router;

