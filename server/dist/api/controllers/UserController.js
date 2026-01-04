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
exports.UserController = void 0;
const userService_1 = require("../../services/userService");
class UserController {
}
exports.UserController = UserController;
_a = UserController;
/**
 * <summary>Handles user registration with full name.</summary>
 */
UserController.register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password, fullName, companyId } = req.body;
    try {
        const user = yield userService_1.UserService.register(email, password, fullName, Number(companyId));
        res.status(201).json({ message: "User created successfully", user });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Login controller.</summary>
 */
UserController.login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    try {
        const token = yield userService_1.UserService.login(email, password);
        res.status(200).json({ token });
    }
    catch (error) {
        res.status(401).json({ message: "Unauthorized: " + error.message });
    }
});
/**
 * <summary>Get Profile controller.</summary>
 */
UserController.getMe = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield userService_1.UserService.getCurrentUser(Number(req.user.id));
        res.status(200).json(user);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Update Profile controller.</summary>
 */
UserController.updateMe = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const updated = yield userService_1.UserService.updateCurrentUser(Number(req.user.id), req.body);
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>Invite a user to the current user's company.</summary>
 */
UserController.inviteUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, fullName, password, role } = req.body;
    const companyId = Number(req.user.companyId);
    if (!companyId) {
        return res.status(400).json({ message: 'Company ID is required' });
    }
    try {
        const result = yield userService_1.UserService.inviteUserToCompany(email, fullName, password, companyId, role);
        res.status(201).json({ message: "User invited successfully", user: result });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
