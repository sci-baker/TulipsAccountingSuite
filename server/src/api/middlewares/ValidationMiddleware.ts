import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

export const ValidationMiddleware = (schema: Joi.ObjectSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error } = schema.validate(req.body); // التحقق من البيانات

        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }

        next(); // إذا كانت البيانات صحيحة، ننتقل إلى الـ Controller
    };
};
