import { Router,  } from 'express';
import type { Request , Response } from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
import { databaseService } from '../services/databaseService';
dotenv.config();
import {authMiddleware} from '../middlewares/auth.middleware';
import {encryptionService} from '../services/encryptionService';
import {generateOAuthState , verifyOAuthState} from '../services/OauthService';
const router = Router();

router.get('/slack/oauth/callback', async (req: Request, res: Response): Promise<void> => {
  const code = req.query.code as string;
  const state = req.query.state as string;

  if (!code || !state) {
     res.status(400).send('Missing code or state from Slack');
     return;
  }

  try {

        const { userId } = verifyOAuthState(state);

        if(!userId) {
            res.status(400).send('Invalid state parameter');
            return;
        }
    // Step 1: Exchange code for access token
    const response = await axios.post('https://slack.com/api/oauth.v2.access', null, {
      params: {
        code,
        client_id: process.env.SLACK_CLIENT_ID,
        client_secret: process.env.SLACK_CLIENT_SECRET,
        redirect_uri: process.env.SLACK_REDIRECT_URI,
      },
    });

    const data = response.data;

    if (!data.ok) {
      console.error('Slack OAuth Error:', data.error);
       res.status(500).send(`Slack OAuth failed: ${data.error}`);
       return
    }

    const accessToken = data.access_token;
    const teamId = data.team.id;
    const teamName = data.team.name;
    const botUserId = data.bot_user_id;
    const slackUserId = data.authed_user?.id;

    // Encrypt the access token before storing
    const encryptedAccessToken = encryptionService.encrypt(accessToken);
    await databaseService.createSlackAccount({
      user_id: Number(userId),
      slack_team_id: teamId,
      slack_team_name: teamName,
      slack_bot_user_id: botUserId,
      slack_user_id: slackUserId,
      slack_access_token: encryptedAccessToken
    });

    console.log('✅ Slack OAuth Success:', {
      team: teamName,
      teamId,
      botUserId,
      accessToken: accessToken.slice(0, 8) + '...', // just for logging
    });

    // Respond with success JSON
    res.redirect('http://localhost:3000/app'); // Redirect to a success page in your frontend

  } catch (err) {
    console.error('❌ OAuth Callback Error:', err);
    res.status(500).send('Slack OAuth failed');
  }
});

router.get('/slack/oauth-url', authMiddleware, (req, res) => {
  const userId = req.user!.id;


  const state = generateOAuthState(String(userId));

  const slackUrl = `https://slack.com/oauth/v2/authorize` +
    `?client_id=${process.env.SLACK_CLIENT_ID}` +
    `&redirect_uri=${process.env.SLACK_REDIRECT_URI}` +
    `&scope=chat:write,channels:read,users:read` +
    `&state=${state}`;

    console.log('Requesting Slack OAuth URL:', slackUrl);
    


  res.json({ url: slackUrl });
  return;
});

router.get('/slack/accounts' , authMiddleware, async (req: Request, res: Response) => {
  const userId = req.user!.id;

  try {
    const slackAccount = await databaseService.getSlackAccountByUserId(userId);
    res.json({
      success: true,
      message: 'Slack accounts fetched successfully.',
      SlackName: slackAccount.slack_team_name,
      slack_team_id: slackAccount.slack_team_id,
    });
  } catch (error) {
    console.error('❌ Error fetching Slack accounts:', error);
    res.status(500).send('Error fetching Slack accounts');
  }
});

export default router;
