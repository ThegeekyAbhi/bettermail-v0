ALTER TABLE "users" ALTER COLUMN "password" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "provider" varchar(50) DEFAULT 'local';--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "avatar" text DEFAULT '';--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "google_access_token" text DEFAULT '';--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "google_refresh_token" text DEFAULT '';--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "created_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "slackAccounts" DROP COLUMN "id";