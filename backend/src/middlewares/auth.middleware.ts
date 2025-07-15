import { type Request, type Response, type NextFunction } from 'express';
import { authService } from '../services/authService';
import { databaseService } from '../services/databaseService';
import { User } from '../types';

declare global {
    namespace Express {
        interface Request {
            user?: User;
        }
    }
}

export const authMiddleware = async (req: Request, res: Response, next: any) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ message: 'Authorization token is required' });
        return;
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        res.status(401).json({ message: 'Authorization token is required' });
        return;
    }
    try {
        const user = await authService.verifyToken(token);
        if (!user) {
            res.status(401).json({ message: 'Invalid or expired token' });
            return;
        }

        const id = user.id;
        const newUser = await databaseService.getUserById(id);
        if (!newUser) {
            res.status(401).json({ message: 'User not found' });
            return;
        }
        // Ensure req.user always has id, email, name, avatar, etc.
        req.user = newUser;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid or expired token' });
        return;
    }
};
