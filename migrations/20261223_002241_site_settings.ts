import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_accent" AS ENUM('Signature orange', 'Electric orange');
  CREATE TYPE "public"."enum_site_settings_heading_font" AS ENUM('Space Grotesk', 'Inter');
  CREATE TYPE "public"."enum_site_settings_initial_theme" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum_site_settings_locale" AS ENUM('en', 'en-GB', 'en-US');
  CREATE TYPE "public"."enum_site_settings_cta_path" AS ENUM('/start-project', '/contact', '/book-meeting', '/labs');
  CREATE TYPE "public"."enum_site_operations_analytics_plan" AS ENUM('Disabled', 'Pending consent review');
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar,
  	"logo_id" integer,
  	"accent" "enum_site_settings_accent" DEFAULT 'Signature orange',
  	"heading_font" "enum_site_settings_heading_font" DEFAULT 'Space Grotesk',
  	"initial_theme" "enum_site_settings_initial_theme" DEFAULT 'dark',
  	"locale" "enum_site_settings_locale" DEFAULT 'en',
  	"public_origin" varchar,
  	"eyebrow" varchar,
  	"cta_label" varchar,
  	"cta_path" "enum_site_settings_cta_path" DEFAULT '/start-project',
  	"show_insights" boolean DEFAULT true,
  	"footer_note" varchar,
  	"announcement" varchar,
  	"public_email" varchar,
  	"whatsapp" varchar,
  	"social_u_r_l" varchar,
  	"legal_name" varchar,
  	"legal_notice" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"no_index" boolean DEFAULT false,
  	"enable_assistant" boolean DEFAULT true,
  	"enable_board" boolean DEFAULT true,
  	"enable_marquee" boolean DEFAULT true,
  	"maintenance" boolean DEFAULT false,
  	"maintenance_message" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_operations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"notification_inbox" varchar,
  	"notify_on_lead" boolean DEFAULT false,
  	"notify_on_application" boolean DEFAULT false,
  	"analytics_plan" "enum_site_operations_analytics_plan" DEFAULT 'Disabled',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_settings_logo_idx" ON "site_settings" USING btree ("logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_operations" CASCADE;
  DROP TYPE "public"."enum_site_settings_accent";
  DROP TYPE "public"."enum_site_settings_heading_font";
  DROP TYPE "public"."enum_site_settings_initial_theme";
  DROP TYPE "public"."enum_site_settings_locale";
  DROP TYPE "public"."enum_site_settings_cta_path";
  DROP TYPE "public"."enum_site_operations_analytics_plan";`)
}
