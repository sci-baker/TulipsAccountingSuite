"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UserController_1 = require("../controllers/UserController");
const router = (0, express_1.Router)();
router.post('/login', UserController_1.UserController.login);
router.post('/logout', (req, res) => {
    // JWT is stateless, so logout is typically handled client-side by removing the token
    res.status(200).json({ message: 'Logged out successfully' });
});
exports.default = router;
