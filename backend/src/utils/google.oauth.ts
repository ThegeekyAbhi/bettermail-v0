import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { databaseService } from '../services/databaseService';
import { encryptionService } from '../services/encryptionService';
// Configure Google OAuth strategy


passport.use(new GoogleStrategy(
    {
        clientID: process.env.GOOGLE_AUTH_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_AUTH_CLIENT_SECRET!,
        callbackURL: 'https://bettermail.tech/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
        try {
            const email = profile.emails?.[0]?.value;
            const name = profile.displayName;
            const avatar = profile._json.picture;

            const encryptedAccessToken = encryptionService.encrypt(accessToken);
            const encryptedRefreshToken = encryptionService.encrypt(refreshToken);



            if (!email) return done(null, false);

            // Check if user exists
            let user = await databaseService.getUserByEmail(email);

            if (!user) {
                // Register the user (no password since it's OAuth)
                user = await databaseService.createUser({
                    email,
                    name,
                    provider: 'google',
                    avatar,
                    googleAccessToken: encryptedAccessToken,
                    googleRefreshToken: encryptedRefreshToken,
                });
            }

            // Optionally update user info if changed
            if (user.name !== name) {
                await databaseService.updateUser(user.id, { name });
            }

            // You can store tokens or profile info if needed

            return done(null, user);
        } catch (err) {
            return done(err, false);
        }
    }
));

// Serialize user for session
passport.serializeUser((user: any, done) => {
    done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id: number, done) => {
    try {
        const user = await databaseService.getUserById(id);
        done(null, user);
    } catch (err) {
        done(err, null);
    }
});


export default passport;
