ALTER TABLE "urls" DROP CONSTRAINT "urls_original_url_unique";--> statement-breakpoint
CREATE UNIQUE INDEX "user_original_url_idx" ON "urls" USING btree ("user_id","original_url");