CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(64) NOT NULL,
	"email" varchar(254) NOT NULL,
	"hash_password" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email"),
	CONSTRAINT "users_hash_password_unique" UNIQUE("hash_password")
);
--> statement-breakpoint
ALTER TABLE "urls" ALTER COLUMN "code" SET DATA TYPE varchar(7);--> statement-breakpoint
ALTER TABLE "urls" ADD COLUMN "user_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "urls" ADD CONSTRAINT "urls_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "urls" ADD CONSTRAINT "urls_original_url_unique" UNIQUE("original_url");