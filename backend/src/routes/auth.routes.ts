import { Router, Request, Response } from 'express';
import passport from '../utils/google.oauth';
import { authService } from '../services/authService.js';
import outlookPassport from '../utils/outlook.oauth'; // Import Outlook passport strategy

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
      res.redirect(`http://bettermail.tech/auth/callback?token=${token}`);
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


// Outlook OAuth login/signup
router.get(
  '/outlook',
  outlookPassport.authenticate('windowslive', {
    scope: [
      'openid',
      'profile',
      'offline_access',
      'https://outlook.office.com/IMAP.AccessAsUser.All',
      'https://outlook.office.com/SMTP.Send',
    ],
  })
);

/**
 * Outlook OAuth callback
 */
router.get(
  '/outlook/callback',
  outlookPassport.authenticate('windowslive', { session: false }),
  async (req: Request, res: Response) => {
    try {
      const user = req.user as unknown as {
        accessToken: string;
        refreshToken: string;
        profile: any;
      };

      console.log('✅ Outlook OAuth Success:', user);

      // TODO: Save user info and tokens to DB
      // const token = await authService.createToken(user); // <- Use your real token generator

      // Redirect to frontend with JWT or session info
      // res.redirect(`http://localhost:5173/auth/callback?token=${token}`);
    } catch (err) {
      console.error('❌ Outlook Auth Error:', err);
      res.redirect('http://localhost:5173/login?error=outlook_oauth_failed');
    }
  }
);

export default router;