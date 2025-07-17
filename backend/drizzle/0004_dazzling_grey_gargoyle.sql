ALTER TABLE "imapAccounts" ADD COLUMN "provider" varchar(50) DEFAULT 'local';--> statement-breakpoint
ALTER TABLE "imapAccounts" ADD COLUMN "oauth_access_token" text DEFAULT '';--> statement-breakpoint
ALTER TABLE "imapAccounts" ADD COLUMN "oauth_refresh_token" text DEFAULT '';--> statement-breakpoint
ALTER TABLE "imapAccounts" ADD COLUMN "created_at" timestamp DEFAULT now() NOT NULL;