CREATE TABLE "slackAccounts" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "slackAccounts_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer NOT NULL,
	"slack_team_id" varchar(255) NOT NULL,
	"slack_team_name" varchar(255) NOT NULL,
	"slack_bot_user_id" varchar(255) NOT NULL,
	"slack_access_token" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
DROP TABLE "userWebhooks" CASCADE;--> statement-breakpoint
ALTER TABLE "slackAccounts" ADD CONSTRAINT "slackAccounts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "slack_user_id_idx" ON "slackAccounts" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "slack_team_id_idx" ON "slackAccounts" USING btree ("slack_team_id");