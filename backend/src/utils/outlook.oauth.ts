import passport from 'passport';
import { Strategy as MicrosoftStrategy } from 'passport-microsoft';
import { databaseService } from '../services/databaseService';
import { encryptionService } from '../services/encryptionService';

passport.use(new MicrosoftStrategy({
  clientID: process.env.OUTLOOK_AUTH_CLIENT_ID!,
  clientSecret: process.env.OUTLOOK_AUTH_CLIENT_SECRET!,
  callbackURL: 'https://betterbackend.vercel.app/auth/outlook/callback',
  scope: [
    'openid',
    'profile',
    'email',
    'offline_access',
    'Mail.Read',
    'Mail.ReadWrite',
    'User.Read',
  ],
}, async (accessToken: any, refreshToken: any, profile: any, done: (err: Error | null, user: any) => any) => {
  try {
    console.log("✅ Microsoft Login Success");
    const email = profile.emails?.[0]?.value || profile.email;
    const name = profile.displayName || profile.name;
    const avatar = profile.photos?.[0]?.value || '';

    const encryptedAccessToken = encryptionService.encrypt(accessToken);
    const encryptedRefreshToken = encryptionService.encrypt(refreshToken);

    if (!email) return done(null, false);

    // Check if user exists
    let user = await databaseService.getUserByEmail(email);

    console.log("user found as : ", user);

    if (!user) {
      // Register the user (no password since it's OAuth)
      user = await databaseService.createUser({
        email,
        name,
        provider: 'microsoft',
        avatar,
        googleAccessToken: encryptedAccessToken,
        googleRefreshToken: encryptedRefreshToken,
      });
    }

    // Optionally update user info if changed
    if (user.name !== name) {
      await databaseService.updateUser(user.id, { name });
    }

    return done(null, user);
  } catch (err) {
    return done(err as Error, false);
  }
}));

export default passport;
