import jwt from 'jsonwebtoken';

const STATE_SECRET = process.env.STATE_SECRET!;
const EXPIRATION = '5m';

export function generateOAuthState(userId: string): string {
  return jwt.sign({ userId }, STATE_SECRET, { expiresIn: EXPIRATION });
}

export function verifyOAuthState(stateToken: string): { userId: string } {
  try {
    const payload = jwt.verify(stateToken, STATE_SECRET) as { userId: string };
    return payload;
  } catch (err) {
    throw new Error('Invalid or expired state token');
  }
}
