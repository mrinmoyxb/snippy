ALTER TABLE "processed_streams_events" ALTER COLUMN "processed_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "processed_streams_events" ALTER COLUMN "processed_at" SET NOT NULL;