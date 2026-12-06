CREATE TABLE "urls" (
	"id" serial PRIMARY KEY NOT NULL,
	"code" varchar(12) NOT NULL,
	"original_url" text NOT NULL,
	"description" varchar(250),
	"clicks" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "urls_code_unique" UNIQUE("code")
);
