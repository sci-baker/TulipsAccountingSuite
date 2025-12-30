import { Request, Response } from 'express';
import { UserService } from '../../services/userService';

export class UserController {
    /**
     * <summary>Handles user registration with full name.</summary>
     */
    static register = async (req: Request, res: Response) => {
        const { email, password, fullName, companyId } = req.body;
        try {
            const user = await UserService.register(
                email, 
                password, 
                fullName, 
                Number(companyId)
            );
            res.status(201).json({ message: "User created successfully", user });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Login controller.</summary>
     */
    static login = async (req: Request, res: Response) => {
        const { email, password } = req.body;
        try {
            const token = await UserService.login(email, password);
            res.status(200).json({ token });
        } catch (error: any) {
            res.status(401).json({ message: "Unauthorized: " + error.message });
        }
    };

    /**
     * <summary>Get Profile controller.</summary>
     */
    static getMe = async (req: any, res: Response) => {
        try {
            const user = await UserService.getCurrentUser(Number(req.user.id));
            res.status(200).json(user);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Update Profile controller.</summary>
     */
    static updateMe = async (req: any, res: Response) => {
        try {
            const updated = await UserService.updateCurrentUser(Number(req.user.id), req.body);
            res.status(200).json(updated);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Invite a user to the current user's company.</summary>
     */
    static inviteUser = async (req: any, res: Response) => {
        const { email, fullName, password, role } = req.body;
        const companyId = Number(req.user.companyId);
        
        if (!companyId) {
            return res.status(400).json({ message: 'Company ID is required' });
        }

        try {
            const result = await UserService.inviteUserToCompany(
                email,
                fullName,
                password,
                companyId,
                role
            );
            res.status(201).json({ message: "User invited successfully", user: result });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };
}