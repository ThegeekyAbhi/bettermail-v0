import { Router, Request, Response } from 'express';
import passport from '../utils/google.oauth';
import { authService } from '../services/authService.js';
import outlookPassport from '../utils/outlook.oauth'; // Import Outlook passport strategy
import { User } from '../types';

const router = Router();

router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    accessType: 'offline',
    prompt: 'consent',
  })
);

// Dedicated route for Google OAuth signup
router.get('/google/signup',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    accessType: 'offline',
    prompt: 'consent',
    state: 'signup', // Optional: distinguish signup intent
  })
);
router.get(
  '/google/callback',
  passport.authenticate('google', { session: false }),
  async (req: Request, res: Response) => {
    try {
      // Debug: log the whole req object
      console.log('Google OAuth callback req.user:', req.user);
      const user = req.user as any;
      const { googleAccessToken, googleRefreshToken, ...safeUser } = user;
      if (!user) {
        return res.redirect('/login?error=oauth_no_user');
      }
      // Create JWT like normal
      const token = await authService.createToken(safeUser);
      // Optional: Redirect or send JSON
      const { password: _, ...userResponse } = user;
      // If frontend handles token:
      res.redirect(`https://bettermail.tech/auth/callback?token=${token}`);
      // If backend handles session:
      // res.status(200).json({ user: userResponse, token });
    } catch (err) {
      console.error('Google Auth error', err);
      res.redirect('/login?error=oauth_failed');
    }
  }
);

// Google OAuth Signup Route
router.get(
  '/google/signup',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    accessType: 'offline',
    prompt: 'consent',
    state: 'signup', // Optional: distinguish signup
  })
);
router.get('/outlook', outlookPassport.authenticate('microsoft'));

router.get('/outlook/callback',
  outlookPassport.authenticate('microsoft', { session: false }),
  async (req: Request, res: Response) => {
    console.log("Got user as : ", req.user);

    const user = req.user as User;
    const token = await authService.createToken(user);
    res.redirect(`https://bettermail.tech/auth/callback?token=${token}`);
  });


export default router;