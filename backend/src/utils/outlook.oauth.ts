import passport from 'passport';
import { Strategy as OutlookStrategy } from 'passport-outlook';

const outlookClientID = process.env.OUTLOOK_AUTH_CLIENT_ID;
const outlookClientSecret = process.env.OUTLOOK_AUTH_CLIENT_SECRET;

if (!outlookClientID || !outlookClientSecret) {
  throw new Error('OUTLOOK_AUTH_CLIENT_ID and OUTLOOK_AUTH_CLIENT_SECRET must be defined in environment variables.');
}

passport.use(new OutlookStrategy(
  {
    clientID: outlookClientID,
    clientSecret: outlookClientSecret,
    callbackURL: '/auth/outlook/callback', // adjust this in production
    scope: ['openid', 'profile', 'offline_access', 'https://outlook.office.com/IMAP.AccessAsUser.All', 'https://outlook.office.com/SMTP.Send'],
  },

  function (accessToken, refreshToken, profile, done) {
    // You can store profile, accessToken, refreshToken in DB
    console.log("Got ", accessToken, refreshToken, profile, done);

    return done(null, { profile, accessToken, refreshToken });
  }
));

export default passport;
