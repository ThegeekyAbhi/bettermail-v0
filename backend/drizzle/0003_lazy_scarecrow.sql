CREATE TABLE "userWebhooks" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "userWebhooks_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer NOT NULL,
	"webhook_url" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "userWebhooks" ADD CONSTRAINT "userWebhooks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "webhook_user_id_idx" ON "userWebhooks" USING btree ("user_id");