import express, { type Request, type Response } from 'express';
import { registerUserSchema, loginUserSchema } from '../ValidationSchema/user.validation.js';
import { databaseService } from '../services/databaseService.js';
import { authService } from '../services/authService.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();


/**### REGISTER ROUTE  */
router.post("/register", async (req: Request, res: Response) => {
    try {
        const validationResult = registerUserSchema.safeParse(req.body);

        if (!validationResult.success) {
            res.status(400).json({ errors: validationResult.error.flatten() });
            return;
        }

        const { email, name, password } = validationResult.data;

        // Check if user already exists
        const existingUser = await databaseService.getUserByEmail(email);
        if (existingUser) {
            res.status(409).json({ message: "User with this email already exists." });
            return;
        }

        // Create new user
        const newUser = await databaseService.createUser({ email, name, password });

        // Create JWT token
        const token = await authService.createToken(newUser);

        // Exclude password from the response
        const { password: _, ...userResponse } = newUser;

        res.status(201).json({
            message: "User registered successfully",
            user: userResponse,
            token
        });

    } catch (error) {
        console.error("Error during registration:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

/**### LOGIN ROUTE  */

router.post("/login", async (req: Request, res: Response) => {
    try {
        const validationResult = loginUserSchema.safeParse(req.body);

        if (!validationResult.success) {
            res.status(400).json({ errors: validationResult.error.flatten() });
            return;
        }

        const { email, password } = validationResult.data;

        // Check if user exists
        const user = await databaseService.getUserByEmail(email);
        if (!user) {
            res.status(401).json({ message: "Invalid credentials" });
            return;
        }

        // Verify password
        const isMatch = await databaseService.verifyPassword(email, password);
        if (!isMatch) {
            res.status(401).json({ message: "Invalid credentials" });
            return;
        }

        // Create JWT token
        const token = await authService.createToken(user);

        // Exclude password from the response
        const { password: _, ...userResponse } = user;

        res.status(200).json({
            message: "Login successful",
            user: userResponse,
            token
        });

    } catch (error) {
        console.error("Error during login:", error);
        res.status(500).json({ message: "Internal Server Error" });
        return;
    }
});

// Add a webhook URL for the authenticated user
router.post('/webhook', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const { webhook_url } = req.body;
    if (!webhook_url) {
        res.status(400).json({ message: 'webhook_url is required.' });
        return;
    }
    try {
        await databaseService.addUserWebhook(userId, webhook_url);
        res.status(201).json({ message: 'Webhook URL added successfully.' });
        return;
    } catch (error) {
        console.error('Error adding webhook URL:', error);
        res.status(500).json({ message: 'Failed to add webhook URL.' });
        return;
    }
});

// Delete a webhook URL for the authenticated user
router.delete('/webhook', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const { webhook_url } = req.body;
    if (!webhook_url) {
        res.status(400).json({ message: 'webhook_url is required.' });
        return;
    }
    try {
        await databaseService.deleteUserWebhook(userId, webhook_url);
        res.json({ message: 'Webhook URL deleted successfully.' });
        return;
    } catch (error) {
        console.error('Error deleting webhook URL:', error);
        res.status(500).json({ message: 'Failed to delete webhook URL.' });
        return;
    }
});

// Update user profile
router.put('/profile', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const { name } = req.body;
    
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
        res.status(400).json({ message: 'Name is required and must be a non-empty string.' });
        return;
    }

    try {
        const updatedUser = await databaseService.updateUser(userId, { name: name.trim() });
        if (!updatedUser) {
            res.status(404).json({ message: 'User not found.' });
            return;
        }

        // Exclude password from response
        const { password: _, ...userResponse } = updatedUser;
        res.json({ 
            message: 'Profile updated successfully.',
            user: userResponse
        });
        return;
    } catch (error) {
        console.error('Error updating user profile:', error);
        res.status(500).json({ message: 'Failed to update profile.' });
        return;
    }
});

// Get current user profile
router.get('/profile', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    
    try {
        const user = await databaseService.getUserById(userId);
        if (!user) {
            res.status(404).json({ message: 'User not found.' });
            return;
        }

        // Exclude password from response
        const { password: _, ...userResponse } = user;
        res.json({ user: userResponse });
        return;
    } catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ message: 'Failed to fetch profile.' });
        return;
    }
});



export default router;