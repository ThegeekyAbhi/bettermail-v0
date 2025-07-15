declare module 'passport-outlook' {
  import { Strategy as PassportStrategy } from 'passport';
  import { Request } from 'express';

  export interface OutlookProfile {
    id: string;
    displayName?: string;
    emails?: Array<{ value: string }>;
    provider?: string;
    [key: string]: any;
  }

  export interface OutlookStrategyOptions {
    clientID: string;
    clientSecret: string;
    callbackURL: string;
    scope?: string[];
    passReqToCallback?: boolean;
  }

  export type VerifyFunction = (
    accessToken: string,
    refreshToken: string,
    profile: OutlookProfile,
    done: (error: any, user?: any) => void
  ) => void;

  export class Strategy extends PassportStrategy {
    constructor(options: OutlookStrategyOptions, verify: VerifyFunction);
  }
}
