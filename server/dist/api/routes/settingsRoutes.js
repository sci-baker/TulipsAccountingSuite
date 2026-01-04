"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const SettingsController_1 = require("../controllers/SettingsController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const router = (0, express_1.Router)();
/**
 * Routes for managing Company Settings
 * Mounted at: /api/settings
 */
// GET /api/settings - Get company settings
router.get('/', AuthMiddleware_1.AuthMiddleware, SettingsController_1.SettingsController.getSettings);
// PUT /api/settings - Update company settings
router.put('/', AuthMiddleware_1.AuthMiddleware, SettingsController_1.SettingsController.updateSettings);
exports.default = router;
