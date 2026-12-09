CREATE TABLE "processed_streams_events" (
	"id" serial PRIMARY KEY NOT NULL,
	"stream_name" varchar(250) NOT NULL,
	"stream_entry_id" varchar(64) NOT NULL,
	"processed_at" timestamp with time zone
);
--> statement-breakpoint
DROP TABLE "streams" CASCADE;--> statement-breakpoint
CREATE UNIQUE INDEX "unique_stream_event" ON "processed_streams_events" USING btree ("stream_name","stream_entry_id");