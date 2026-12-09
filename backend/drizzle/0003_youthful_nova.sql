CREATE TABLE "streams" (
	"id" serial PRIMARY KEY NOT NULL,
	"stream_name" varchar(250) NOT NULL,
	"stream_entry_id" text NOT NULL,
	"processed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE UNIQUE INDEX "unique_stream_event" ON "streams" USING btree ("stream_name","stream_entry_id");