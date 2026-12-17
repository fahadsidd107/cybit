import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_admins_role" AS ENUM('Viewer', 'Super Admin', 'Content Manager', 'Developer', 'Business Development', 'Project Manager', 'Recruitment Manager', 'Editor');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_service_categories_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__service_categories_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_industries_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__industries_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_solutions_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__solutions_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_technologies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__technologies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_labs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__labs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_team_members_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_members_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_blog_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__blog_posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_authors_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__authors_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_categories_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__categories_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_tags_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__tags_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_faqs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__faqs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_pricing_plans_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pricing_plans_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_estimator_rules_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__estimator_rules_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_navigation_items_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__navigation_items_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_redirects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__redirects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_legal_documents_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__legal_documents_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_assistant_rules_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__assistant_rules_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_leads_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_leads_status" AS ENUM('New', 'Under Review', 'Qualified', 'Contacted', 'Meeting Requested', 'Meeting Scheduled', 'Proposal Preparation', 'Proposal Sent', 'Negotiation', 'Won', 'Lost', 'Archived');
  CREATE TYPE "public"."enum_opportunities_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_opportunities_status" AS ENUM('New', 'Under Review', 'Qualified', 'Contacted', 'Meeting Requested', 'Meeting Scheduled', 'Proposal Preparation', 'Proposal Sent', 'Negotiation', 'Won', 'Lost', 'Archived');
  CREATE TYPE "public"."enum_enquiries_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_enquiries_status" AS ENUM('New', 'Under Review', 'Qualified', 'Contacted', 'Meeting Requested', 'Meeting Scheduled', 'Proposal Preparation', 'Proposal Sent', 'Negotiation', 'Won', 'Lost', 'Archived');
  CREATE TYPE "public"."enum_meeting_requests_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_meeting_requests_status" AS ENUM('Requested', 'Confirmed', 'Declined', 'Alternative proposed');
  CREATE TYPE "public"."enum_client_projects_status" AS ENUM('Planned', 'Discovery', 'Design', 'Development', 'Testing', 'Awaiting Client', 'Deployment', 'Maintenance', 'Completed', 'On Hold');
  CREATE TYPE "public"."enum_milestones_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_milestones_status" AS ENUM('Pending', 'Approved', 'Revision requested', 'Completed');
  CREATE TYPE "public"."enum_project_updates_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_project_updates_status" AS ENUM('Pending', 'Approved', 'Revision requested', 'Completed');
  CREATE TYPE "public"."enum_support_tickets_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_support_tickets_status" AS ENUM('Open', 'Under Review', 'In Progress', 'Waiting for Client', 'Resolved', 'Closed');
  CREATE TYPE "public"."enum_support_messages_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_support_messages_status" AS ENUM('Pending', 'Approved', 'Revision requested', 'Completed');
  CREATE TYPE "public"."enum_client_conversations_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_client_conversations_status" AS ENUM('Pending', 'Approved', 'Revision requested', 'Completed');
  CREATE TYPE "public"."enum_invoice_records_priority" AS ENUM('Normal', 'High', 'Low');
  CREATE TYPE "public"."enum_invoice_records_status" AS ENUM('Draft', 'Approved', 'Paid', 'Overdue');
  CREATE TYPE "public"."enum_proposals_status" AS ENUM('Draft', 'Approved', 'Shared', 'Accepted', 'Declined', 'Expired', 'Revised');
  CREATE TYPE "public"."enum_proposals_currency" AS ENUM('USD', 'EUR', 'GBP', 'PKR', 'AED', 'SAR', 'QAR');
  CREATE TYPE "public"."enum__proposals_v_version_status" AS ENUM('Draft', 'Approved', 'Shared', 'Accepted', 'Declined', 'Expired', 'Revised');
  CREATE TYPE "public"."enum__proposals_v_version_currency" AS ENUM('USD', 'EUR', 'GBP', 'PKR', 'AED', 'SAR', 'QAR');
  CREATE TYPE "public"."enum_quotations_status" AS ENUM('Draft', 'Approved', 'Shared', 'Accepted', 'Declined', 'Expired', 'Revised');
  CREATE TYPE "public"."enum_quotations_currency" AS ENUM('USD', 'EUR', 'GBP', 'PKR', 'AED', 'SAR', 'QAR');
  CREATE TYPE "public"."enum__quotations_v_version_status" AS ENUM('Draft', 'Approved', 'Shared', 'Accepted', 'Declined', 'Expired', 'Revised');
  CREATE TYPE "public"."enum__quotations_v_version_currency" AS ENUM('USD', 'EUR', 'GBP', 'PKR', 'AED', 'SAR', 'QAR');
  CREATE TYPE "public"."enum_proposal_templates_status" AS ENUM('Draft', 'Approved', 'Shared', 'Accepted', 'Declined', 'Expired', 'Revised');
  CREATE TYPE "public"."enum_proposal_templates_currency" AS ENUM('USD', 'EUR', 'GBP', 'PKR', 'AED', 'SAR', 'QAR');
  CREATE TYPE "public"."enum__proposal_templates_v_version_status" AS ENUM('Draft', 'Approved', 'Shared', 'Accepted', 'Declined', 'Expired', 'Revised');
  CREATE TYPE "public"."enum__proposal_templates_v_version_currency" AS ENUM('USD', 'EUR', 'GBP', 'PKR', 'AED', 'SAR', 'QAR');
  CREATE TYPE "public"."enum_job_openings_status" AS ENUM('Draft', 'Published', 'Paused', 'Closed', 'Archived');
  CREATE TYPE "public"."enum_job_applications_status" AS ENUM('Applied', 'Under Review', 'Shortlisted', 'Interview', 'Technical Assessment', 'Offer', 'Rejected', 'Withdrawn', 'Hired');
  CREATE TABLE "admins_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "admins" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" "enum_admins_role" DEFAULT 'Viewer' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "clients_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "clients" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"organization_id" integer NOT NULL,
  	"name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "services_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_services_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "service_categories_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "service_categories_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "service_categories_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "service_categories_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "service_categories_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "service_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_service_categories_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_service_categories_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_service_categories_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_service_categories_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_service_categories_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_service_categories_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_service_categories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__service_categories_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "industries_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "industries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_industries_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_industries_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_industries_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_industries_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_industries_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_industries_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_industries_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__industries_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "solutions_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "solutions_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "solutions_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "solutions_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "solutions_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "solutions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_solutions_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_solutions_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_solutions_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_solutions_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_solutions_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_solutions_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_solutions_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__solutions_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "technologies_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "technologies_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "technologies_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "technologies_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "technologies_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "technologies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_technologies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_technologies_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_technologies_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_technologies_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_technologies_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_technologies_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_technologies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__technologies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "projects_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_projects_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "labs_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "labs_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "labs_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "labs_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "labs_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "labs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_labs_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_labs_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_labs_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_labs_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_labs_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_labs_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_labs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__labs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "team_members_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "team_members_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "team_members_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "team_members_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "team_members_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "team_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_team_members_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_team_members_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_team_members_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_team_members_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_team_members_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_team_members_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_team_members_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__team_members_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "blog_posts_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "blog_posts_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "blog_posts_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "blog_posts_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "blog_posts_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "blog_posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_blog_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_blog_posts_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_blog_posts_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_blog_posts_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_blog_posts_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_blog_posts_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_blog_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__blog_posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "authors_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "authors_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "authors_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "authors_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "authors_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "authors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_authors_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_authors_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_authors_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_authors_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_authors_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_authors_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_authors_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__authors_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "categories_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "categories_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "categories_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "categories_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "categories_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_categories_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_categories_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_categories_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_categories_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_categories_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_categories_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_categories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__categories_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "tags_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tags_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tags_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tags_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tags_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_tags_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_tags_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tags_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tags_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tags_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tags_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tags_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__tags_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "faqs_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "faqs_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "faqs_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "faqs_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "faqs_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_faqs_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_faqs_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_faqs_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_faqs_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_faqs_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_faqs_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_faqs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__faqs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "pricing_plans_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pricing_plans_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pricing_plans_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pricing_plans_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pricing_plans_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pricing_plans" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pricing_plans_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_pricing_plans_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pricing_plans_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pricing_plans_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pricing_plans_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pricing_plans_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pricing_plans_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pricing_plans_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "estimator_rules_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "estimator_rules_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "estimator_rules_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "estimator_rules_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "estimator_rules_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "estimator_rules" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_estimator_rules_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_estimator_rules_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_estimator_rules_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_estimator_rules_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_estimator_rules_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_estimator_rules_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_estimator_rules_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__estimator_rules_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "navigation_items_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "navigation_items_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "navigation_items_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "navigation_items_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "navigation_items_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "navigation_items" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_navigation_items_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_navigation_items_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_navigation_items_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_navigation_items_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_navigation_items_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_navigation_items_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_navigation_items_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__navigation_items_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "redirects_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "redirects_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "redirects_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "redirects_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "redirects_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_redirects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_redirects_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_redirects_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_redirects_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_redirects_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_redirects_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_redirects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__redirects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "legal_documents_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "legal_documents_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "legal_documents_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "legal_documents_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "legal_documents_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "legal_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_legal_documents_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_legal_documents_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_legal_documents_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_legal_documents_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_legal_documents_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_legal_documents_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_legal_documents_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__legal_documents_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "assistant_rules_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "assistant_rules_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "assistant_rules_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "assistant_rules_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "assistant_rules_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "assistant_rules" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_assistant_rules_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_assistant_rules_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_assistant_rules_v_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_assistant_rules_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_assistant_rules_v_blocks_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_assistant_rules_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"copy" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_assistant_rules_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_body" jsonb,
  	"version_image_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__assistant_rules_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "organizations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"website" varchar,
  	"country" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "business_contacts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"email" varchar,
  	"phone" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "leads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"reference" varchar,
  	"email" varchar NOT NULL,
  	"business" varchar,
  	"source" varchar,
  	"service" varchar,
  	"description" varchar,
  	"details" jsonb,
  	"organization_id" integer,
  	"assignee_id" integer,
  	"priority" "enum_leads_priority" DEFAULT 'Normal' NOT NULL,
  	"status" "enum_leads_status" DEFAULT 'New' NOT NULL,
  	"follow_up" timestamp(3) with time zone,
  	"meeting_link" varchar,
  	"value" numeric DEFAULT 0 NOT NULL,
  	"currency" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "opportunities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"reference" varchar,
  	"email" varchar NOT NULL,
  	"business" varchar,
  	"source" varchar,
  	"service" varchar,
  	"description" varchar,
  	"details" jsonb,
  	"organization_id" integer,
  	"assignee_id" integer,
  	"priority" "enum_opportunities_priority" DEFAULT 'Normal' NOT NULL,
  	"status" "enum_opportunities_status" DEFAULT 'New' NOT NULL,
  	"follow_up" timestamp(3) with time zone,
  	"meeting_link" varchar,
  	"value" numeric DEFAULT 0 NOT NULL,
  	"currency" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "enquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"reference" varchar,
  	"email" varchar NOT NULL,
  	"business" varchar,
  	"source" varchar,
  	"service" varchar,
  	"description" varchar,
  	"details" jsonb,
  	"organization_id" integer,
  	"assignee_id" integer,
  	"priority" "enum_enquiries_priority" DEFAULT 'Normal' NOT NULL,
  	"status" "enum_enquiries_status" DEFAULT 'New' NOT NULL,
  	"follow_up" timestamp(3) with time zone,
  	"meeting_link" varchar,
  	"value" numeric DEFAULT 0 NOT NULL,
  	"currency" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "meeting_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"reference" varchar,
  	"email" varchar NOT NULL,
  	"business" varchar,
  	"source" varchar,
  	"service" varchar,
  	"description" varchar,
  	"details" jsonb,
  	"organization_id" integer,
  	"assignee_id" integer,
  	"priority" "enum_meeting_requests_priority" DEFAULT 'Normal' NOT NULL,
  	"status" "enum_meeting_requests_status" DEFAULT 'Requested' NOT NULL,
  	"follow_up" timestamp(3) with time zone,
  	"meeting_link" varchar,
  	"value" numeric DEFAULT 0 NOT NULL,
  	"currency" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "client_projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"scope" varchar,
  	"status" "enum_client_projects_status" DEFAULT 'Planned' NOT NULL,
  	"start" timestamp(3) with time zone,
  	"due" timestamp(3) with time zone,
  	"manager_id" integer,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "milestones" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"project_id" integer,
  	"description" varchar,
  	"category" varchar,
  	"priority" "enum_milestones_priority" DEFAULT 'Normal' NOT NULL,
  	"due" timestamp(3) with time zone,
  	"status" "enum_milestones_status" DEFAULT 'Pending' NOT NULL,
  	"ticket_id" integer,
  	"document_id" integer,
  	"amount" varchar,
  	"currency" varchar,
  	"assignee_id" integer,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "project_updates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"project_id" integer,
  	"description" varchar,
  	"category" varchar,
  	"priority" "enum_project_updates_priority" DEFAULT 'Normal' NOT NULL,
  	"due" timestamp(3) with time zone,
  	"status" "enum_project_updates_status" DEFAULT 'Pending' NOT NULL,
  	"ticket_id" integer,
  	"document_id" integer,
  	"amount" varchar,
  	"currency" varchar,
  	"assignee_id" integer,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "support_tickets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"project_id" integer,
  	"description" varchar,
  	"category" varchar,
  	"priority" "enum_support_tickets_priority" DEFAULT 'Normal' NOT NULL,
  	"due" timestamp(3) with time zone,
  	"status" "enum_support_tickets_status" DEFAULT 'Open' NOT NULL,
  	"ticket_id" integer,
  	"document_id" integer,
  	"amount" varchar,
  	"currency" varchar,
  	"assignee_id" integer,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "support_messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"project_id" integer,
  	"description" varchar,
  	"category" varchar,
  	"priority" "enum_support_messages_priority" DEFAULT 'Normal' NOT NULL,
  	"due" timestamp(3) with time zone,
  	"status" "enum_support_messages_status" DEFAULT 'Pending' NOT NULL,
  	"ticket_id" integer,
  	"document_id" integer,
  	"amount" varchar,
  	"currency" varchar,
  	"assignee_id" integer,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "client_conversations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"project_id" integer,
  	"description" varchar,
  	"category" varchar,
  	"priority" "enum_client_conversations_priority" DEFAULT 'Normal' NOT NULL,
  	"due" timestamp(3) with time zone,
  	"status" "enum_client_conversations_status" DEFAULT 'Pending' NOT NULL,
  	"ticket_id" integer,
  	"document_id" integer,
  	"amount" varchar,
  	"currency" varchar,
  	"assignee_id" integer,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "invoice_records" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"project_id" integer,
  	"description" varchar,
  	"category" varchar,
  	"priority" "enum_invoice_records_priority" DEFAULT 'Normal' NOT NULL,
  	"due" timestamp(3) with time zone,
  	"status" "enum_invoice_records_status" DEFAULT 'Draft' NOT NULL,
  	"ticket_id" integer,
  	"document_id" integer,
  	"amount" varchar,
  	"currency" varchar,
  	"assignee_id" integer,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "proposals_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"unit_minor" numeric DEFAULT 0 NOT NULL
  );
  
  CREATE TABLE "proposals" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"lead_id" integer,
  	"reference" varchar NOT NULL,
  	"status" "enum_proposals_status" DEFAULT 'Draft' NOT NULL,
  	"valid_until" timestamp(3) with time zone,
  	"currency" "enum_proposals_currency" DEFAULT 'USD' NOT NULL,
  	"summary" varchar,
  	"requirements" varchar,
  	"solution" varchar,
  	"scope" varchar,
  	"stack" varchar,
  	"milestones" varchar,
  	"maintenance" varchar,
  	"exclusions" varchar,
  	"terms" varchar,
  	"payment_schedule" varchar,
  	"discount_minor" numeric DEFAULT 0 NOT NULL,
  	"tax_basis_points" numeric DEFAULT 0 NOT NULL,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_proposals_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"unit_minor" numeric DEFAULT 0 NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_proposals_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_organization_id" integer NOT NULL,
  	"version_lead_id" integer,
  	"version_reference" varchar NOT NULL,
  	"version_status" "enum__proposals_v_version_status" DEFAULT 'Draft' NOT NULL,
  	"version_valid_until" timestamp(3) with time zone,
  	"version_currency" "enum__proposals_v_version_currency" DEFAULT 'USD' NOT NULL,
  	"version_summary" varchar,
  	"version_requirements" varchar,
  	"version_solution" varchar,
  	"version_scope" varchar,
  	"version_stack" varchar,
  	"version_milestones" varchar,
  	"version_maintenance" varchar,
  	"version_exclusions" varchar,
  	"version_terms" varchar,
  	"version_payment_schedule" varchar,
  	"version_discount_minor" numeric DEFAULT 0 NOT NULL,
  	"version_tax_basis_points" numeric DEFAULT 0 NOT NULL,
  	"version_internal_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "quotations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"unit_minor" numeric DEFAULT 0 NOT NULL
  );
  
  CREATE TABLE "quotations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"organization_id" integer NOT NULL,
  	"lead_id" integer,
  	"reference" varchar NOT NULL,
  	"status" "enum_quotations_status" DEFAULT 'Draft' NOT NULL,
  	"valid_until" timestamp(3) with time zone,
  	"currency" "enum_quotations_currency" DEFAULT 'USD' NOT NULL,
  	"summary" varchar,
  	"requirements" varchar,
  	"solution" varchar,
  	"scope" varchar,
  	"stack" varchar,
  	"milestones" varchar,
  	"maintenance" varchar,
  	"exclusions" varchar,
  	"terms" varchar,
  	"payment_schedule" varchar,
  	"discount_minor" numeric DEFAULT 0 NOT NULL,
  	"tax_basis_points" numeric DEFAULT 0 NOT NULL,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_quotations_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"unit_minor" numeric DEFAULT 0 NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_quotations_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_organization_id" integer NOT NULL,
  	"version_lead_id" integer,
  	"version_reference" varchar NOT NULL,
  	"version_status" "enum__quotations_v_version_status" DEFAULT 'Draft' NOT NULL,
  	"version_valid_until" timestamp(3) with time zone,
  	"version_currency" "enum__quotations_v_version_currency" DEFAULT 'USD' NOT NULL,
  	"version_summary" varchar,
  	"version_requirements" varchar,
  	"version_solution" varchar,
  	"version_scope" varchar,
  	"version_stack" varchar,
  	"version_milestones" varchar,
  	"version_maintenance" varchar,
  	"version_exclusions" varchar,
  	"version_terms" varchar,
  	"version_payment_schedule" varchar,
  	"version_discount_minor" numeric DEFAULT 0 NOT NULL,
  	"version_tax_basis_points" numeric DEFAULT 0 NOT NULL,
  	"version_internal_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "proposal_templates_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"unit_minor" numeric DEFAULT 0 NOT NULL
  );
  
  CREATE TABLE "proposal_templates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"lead_id" integer,
  	"reference" varchar NOT NULL,
  	"status" "enum_proposal_templates_status" DEFAULT 'Draft' NOT NULL,
  	"valid_until" timestamp(3) with time zone,
  	"currency" "enum_proposal_templates_currency" DEFAULT 'USD' NOT NULL,
  	"summary" varchar,
  	"requirements" varchar,
  	"solution" varchar,
  	"scope" varchar,
  	"stack" varchar,
  	"milestones" varchar,
  	"maintenance" varchar,
  	"exclusions" varchar,
  	"terms" varchar,
  	"payment_schedule" varchar,
  	"discount_minor" numeric DEFAULT 0 NOT NULL,
  	"tax_basis_points" numeric DEFAULT 0 NOT NULL,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_proposal_templates_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"unit_minor" numeric DEFAULT 0 NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_proposal_templates_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_lead_id" integer,
  	"version_reference" varchar NOT NULL,
  	"version_status" "enum__proposal_templates_v_version_status" DEFAULT 'Draft' NOT NULL,
  	"version_valid_until" timestamp(3) with time zone,
  	"version_currency" "enum__proposal_templates_v_version_currency" DEFAULT 'USD' NOT NULL,
  	"version_summary" varchar,
  	"version_requirements" varchar,
  	"version_solution" varchar,
  	"version_scope" varchar,
  	"version_stack" varchar,
  	"version_milestones" varchar,
  	"version_maintenance" varchar,
  	"version_exclusions" varchar,
  	"version_terms" varchar,
  	"version_payment_schedule" varchar,
  	"version_discount_minor" numeric DEFAULT 0 NOT NULL,
  	"version_tax_basis_points" numeric DEFAULT 0 NOT NULL,
  	"version_internal_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "job_openings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"status" "enum_job_openings_status" DEFAULT 'Draft' NOT NULL,
  	"department" varchar,
  	"location" varchar,
  	"employment_type" varchar,
  	"remote" boolean DEFAULT false,
  	"description" varchar,
  	"responsibilities" varchar,
  	"requirements" varchar,
  	"preferred" varchar,
  	"stack" varchar,
  	"publish_at" timestamp(3) with time zone,
  	"close_at" timestamp(3) with time zone,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "job_applications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"job_id" integer NOT NULL,
  	"email" varchar NOT NULL,
  	"portfolio" varchar,
  	"cover_letter" varchar,
  	"cv_id" integer NOT NULL,
  	"status" "enum_job_applications_status" DEFAULT 'Applied' NOT NULL,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "interview_records" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"application_id" integer NOT NULL,
  	"scheduled" timestamp(3) with time zone,
  	"description" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "recruitment_notes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"application_id" integer NOT NULL,
  	"scheduled" timestamp(3) with time zone,
  	"description" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"license" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "private_uploads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "applicant_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "client_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"organization_id" integer NOT NULL,
  	"shared" boolean DEFAULT false,
  	"category" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "notifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"reference" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "email_delivery_records" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"reference" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "activity_records" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"reference" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "audit_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"reference" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"reference" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"clients_id" integer,
  	"pages_id" integer,
  	"services_id" integer,
  	"service_categories_id" integer,
  	"industries_id" integer,
  	"solutions_id" integer,
  	"technologies_id" integer,
  	"projects_id" integer,
  	"labs_id" integer,
  	"team_members_id" integer,
  	"blog_posts_id" integer,
  	"authors_id" integer,
  	"categories_id" integer,
  	"tags_id" integer,
  	"faqs_id" integer,
  	"pricing_plans_id" integer,
  	"estimator_rules_id" integer,
  	"navigation_items_id" integer,
  	"redirects_id" integer,
  	"legal_documents_id" integer,
  	"assistant_rules_id" integer,
  	"organizations_id" integer,
  	"business_contacts_id" integer,
  	"leads_id" integer,
  	"opportunities_id" integer,
  	"enquiries_id" integer,
  	"meeting_requests_id" integer,
  	"client_projects_id" integer,
  	"milestones_id" integer,
  	"project_updates_id" integer,
  	"support_tickets_id" integer,
  	"support_messages_id" integer,
  	"client_conversations_id" integer,
  	"invoice_records_id" integer,
  	"proposals_id" integer,
  	"quotations_id" integer,
  	"proposal_templates_id" integer,
  	"job_openings_id" integer,
  	"job_applications_id" integer,
  	"interview_records_id" integer,
  	"recruitment_notes_id" integer,
  	"media_id" integer,
  	"private_uploads_id" integer,
  	"applicant_documents_id" integer,
  	"client_documents_id" integer,
  	"notifications_id" integer,
  	"email_delivery_records_id" integer,
  	"activity_records_id" integer,
  	"audit_events_id" integer,
  	"testimonials_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"clients_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "experience" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"intro" varchar,
  	"greeting" varchar,
  	"founder_u_r_l" varchar,
  	"speed" numeric DEFAULT 48 NOT NULL,
  	"radius" numeric DEFAULT 210 NOT NULL,
  	"sound" boolean DEFAULT true,
  	"reverse" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "admins_sessions" ADD CONSTRAINT "admins_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clients_sessions" ADD CONSTRAINT "clients_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clients" ADD CONSTRAINT "clients_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_callout" ADD CONSTRAINT "pages_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process" ADD CONSTRAINT "pages_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_callout" ADD CONSTRAINT "_pages_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process" ADD CONSTRAINT "_pages_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_callout" ADD CONSTRAINT "services_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_faq" ADD CONSTRAINT "services_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_process" ADD CONSTRAINT "services_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cta" ADD CONSTRAINT "services_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_callout" ADD CONSTRAINT "_services_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_faq" ADD CONSTRAINT "_services_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_process" ADD CONSTRAINT "_services_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta" ADD CONSTRAINT "_services_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_categories_blocks_hero" ADD CONSTRAINT "service_categories_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_categories_blocks_callout" ADD CONSTRAINT "service_categories_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_categories_blocks_faq" ADD CONSTRAINT "service_categories_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_categories_blocks_process" ADD CONSTRAINT "service_categories_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_categories_blocks_cta" ADD CONSTRAINT "service_categories_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_categories" ADD CONSTRAINT "service_categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_service_categories_v_blocks_hero" ADD CONSTRAINT "_service_categories_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_categories_v_blocks_callout" ADD CONSTRAINT "_service_categories_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_categories_v_blocks_faq" ADD CONSTRAINT "_service_categories_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_categories_v_blocks_process" ADD CONSTRAINT "_service_categories_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_categories_v_blocks_cta" ADD CONSTRAINT "_service_categories_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_categories_v" ADD CONSTRAINT "_service_categories_v_parent_id_service_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."service_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_service_categories_v" ADD CONSTRAINT "_service_categories_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries_blocks_hero" ADD CONSTRAINT "industries_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_blocks_callout" ADD CONSTRAINT "industries_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_blocks_faq" ADD CONSTRAINT "industries_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_blocks_process" ADD CONSTRAINT "industries_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries_blocks_cta" ADD CONSTRAINT "industries_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v_blocks_hero" ADD CONSTRAINT "_industries_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_blocks_callout" ADD CONSTRAINT "_industries_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_blocks_faq" ADD CONSTRAINT "_industries_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_blocks_process" ADD CONSTRAINT "_industries_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v_blocks_cta" ADD CONSTRAINT "_industries_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_industries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_parent_id_industries_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."industries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_industries_v" ADD CONSTRAINT "_industries_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solutions_blocks_hero" ADD CONSTRAINT "solutions_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_blocks_callout" ADD CONSTRAINT "solutions_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_blocks_faq" ADD CONSTRAINT "solutions_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_blocks_process" ADD CONSTRAINT "solutions_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions_blocks_cta" ADD CONSTRAINT "solutions_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solutions" ADD CONSTRAINT "solutions_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_solutions_v_blocks_hero" ADD CONSTRAINT "_solutions_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v_blocks_callout" ADD CONSTRAINT "_solutions_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v_blocks_faq" ADD CONSTRAINT "_solutions_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v_blocks_process" ADD CONSTRAINT "_solutions_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v_blocks_cta" ADD CONSTRAINT "_solutions_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solutions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solutions_v" ADD CONSTRAINT "_solutions_v_parent_id_solutions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."solutions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_solutions_v" ADD CONSTRAINT "_solutions_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "technologies_blocks_hero" ADD CONSTRAINT "technologies_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."technologies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "technologies_blocks_callout" ADD CONSTRAINT "technologies_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."technologies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "technologies_blocks_faq" ADD CONSTRAINT "technologies_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."technologies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "technologies_blocks_process" ADD CONSTRAINT "technologies_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."technologies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "technologies_blocks_cta" ADD CONSTRAINT "technologies_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."technologies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "technologies" ADD CONSTRAINT "technologies_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_technologies_v_blocks_hero" ADD CONSTRAINT "_technologies_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_technologies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_technologies_v_blocks_callout" ADD CONSTRAINT "_technologies_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_technologies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_technologies_v_blocks_faq" ADD CONSTRAINT "_technologies_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_technologies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_technologies_v_blocks_process" ADD CONSTRAINT "_technologies_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_technologies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_technologies_v_blocks_cta" ADD CONSTRAINT "_technologies_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_technologies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_technologies_v" ADD CONSTRAINT "_technologies_v_parent_id_technologies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."technologies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_technologies_v" ADD CONSTRAINT "_technologies_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero" ADD CONSTRAINT "projects_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_callout" ADD CONSTRAINT "projects_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faq" ADD CONSTRAINT "projects_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_process" ADD CONSTRAINT "projects_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta" ADD CONSTRAINT "projects_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero" ADD CONSTRAINT "_projects_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_callout" ADD CONSTRAINT "_projects_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faq" ADD CONSTRAINT "_projects_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_process" ADD CONSTRAINT "_projects_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta" ADD CONSTRAINT "_projects_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "labs_blocks_hero" ADD CONSTRAINT "labs_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."labs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "labs_blocks_callout" ADD CONSTRAINT "labs_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."labs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "labs_blocks_faq" ADD CONSTRAINT "labs_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."labs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "labs_blocks_process" ADD CONSTRAINT "labs_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."labs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "labs_blocks_cta" ADD CONSTRAINT "labs_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."labs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "labs" ADD CONSTRAINT "labs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_labs_v_blocks_hero" ADD CONSTRAINT "_labs_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_labs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_labs_v_blocks_callout" ADD CONSTRAINT "_labs_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_labs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_labs_v_blocks_faq" ADD CONSTRAINT "_labs_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_labs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_labs_v_blocks_process" ADD CONSTRAINT "_labs_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_labs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_labs_v_blocks_cta" ADD CONSTRAINT "_labs_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_labs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_labs_v" ADD CONSTRAINT "_labs_v_parent_id_labs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."labs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_labs_v" ADD CONSTRAINT "_labs_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members_blocks_hero" ADD CONSTRAINT "team_members_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_blocks_callout" ADD CONSTRAINT "team_members_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_blocks_faq" ADD CONSTRAINT "team_members_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_blocks_process" ADD CONSTRAINT "team_members_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_blocks_cta" ADD CONSTRAINT "team_members_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_hero" ADD CONSTRAINT "_team_members_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_callout" ADD CONSTRAINT "_team_members_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_faq" ADD CONSTRAINT "_team_members_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_process" ADD CONSTRAINT "_team_members_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v_blocks_cta" ADD CONSTRAINT "_team_members_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_parent_id_team_members_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts_blocks_hero" ADD CONSTRAINT "blog_posts_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts_blocks_callout" ADD CONSTRAINT "blog_posts_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts_blocks_faq" ADD CONSTRAINT "blog_posts_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts_blocks_process" ADD CONSTRAINT "blog_posts_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts_blocks_cta" ADD CONSTRAINT "blog_posts_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_posts_v_blocks_hero" ADD CONSTRAINT "_blog_posts_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_blog_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_blog_posts_v_blocks_callout" ADD CONSTRAINT "_blog_posts_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_blog_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_blog_posts_v_blocks_faq" ADD CONSTRAINT "_blog_posts_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_blog_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_blog_posts_v_blocks_process" ADD CONSTRAINT "_blog_posts_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_blog_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_blog_posts_v_blocks_cta" ADD CONSTRAINT "_blog_posts_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_blog_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_parent_id_blog_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "authors_blocks_hero" ADD CONSTRAINT "authors_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors_blocks_callout" ADD CONSTRAINT "authors_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors_blocks_faq" ADD CONSTRAINT "authors_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors_blocks_process" ADD CONSTRAINT "authors_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors_blocks_cta" ADD CONSTRAINT "authors_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors" ADD CONSTRAINT "authors_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_authors_v_blocks_hero" ADD CONSTRAINT "_authors_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_authors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_authors_v_blocks_callout" ADD CONSTRAINT "_authors_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_authors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_authors_v_blocks_faq" ADD CONSTRAINT "_authors_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_authors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_authors_v_blocks_process" ADD CONSTRAINT "_authors_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_authors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_authors_v_blocks_cta" ADD CONSTRAINT "_authors_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_authors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_authors_v" ADD CONSTRAINT "_authors_v_parent_id_authors_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_authors_v" ADD CONSTRAINT "_authors_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories_blocks_hero" ADD CONSTRAINT "categories_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_blocks_callout" ADD CONSTRAINT "categories_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_blocks_faq" ADD CONSTRAINT "categories_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_blocks_process" ADD CONSTRAINT "categories_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_blocks_cta" ADD CONSTRAINT "categories_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_categories_v_blocks_hero" ADD CONSTRAINT "_categories_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v_blocks_callout" ADD CONSTRAINT "_categories_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v_blocks_faq" ADD CONSTRAINT "_categories_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v_blocks_process" ADD CONSTRAINT "_categories_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v_blocks_cta" ADD CONSTRAINT "_categories_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v" ADD CONSTRAINT "_categories_v_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_categories_v" ADD CONSTRAINT "_categories_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tags_blocks_hero" ADD CONSTRAINT "tags_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_blocks_callout" ADD CONSTRAINT "tags_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_blocks_faq" ADD CONSTRAINT "tags_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_blocks_process" ADD CONSTRAINT "tags_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_blocks_cta" ADD CONSTRAINT "tags_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags" ADD CONSTRAINT "tags_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tags_v_blocks_hero" ADD CONSTRAINT "_tags_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_blocks_callout" ADD CONSTRAINT "_tags_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_blocks_faq" ADD CONSTRAINT "_tags_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_blocks_process" ADD CONSTRAINT "_tags_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_blocks_cta" ADD CONSTRAINT "_tags_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v" ADD CONSTRAINT "_tags_v_parent_id_tags_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tags_v" ADD CONSTRAINT "_tags_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "faqs_blocks_hero" ADD CONSTRAINT "faqs_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_blocks_callout" ADD CONSTRAINT "faqs_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_blocks_faq" ADD CONSTRAINT "faqs_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_blocks_process" ADD CONSTRAINT "faqs_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_blocks_cta" ADD CONSTRAINT "faqs_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs" ADD CONSTRAINT "faqs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faqs_v_blocks_hero" ADD CONSTRAINT "_faqs_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faqs_v_blocks_callout" ADD CONSTRAINT "_faqs_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faqs_v_blocks_faq" ADD CONSTRAINT "_faqs_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faqs_v_blocks_process" ADD CONSTRAINT "_faqs_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faqs_v_blocks_cta" ADD CONSTRAINT "_faqs_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faqs_v" ADD CONSTRAINT "_faqs_v_parent_id_faqs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faqs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faqs_v" ADD CONSTRAINT "_faqs_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pricing_plans_blocks_hero" ADD CONSTRAINT "pricing_plans_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_plans_blocks_callout" ADD CONSTRAINT "pricing_plans_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_plans_blocks_faq" ADD CONSTRAINT "pricing_plans_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_plans_blocks_process" ADD CONSTRAINT "pricing_plans_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_plans_blocks_cta" ADD CONSTRAINT "pricing_plans_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_plans" ADD CONSTRAINT "pricing_plans_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pricing_plans_v_blocks_hero" ADD CONSTRAINT "_pricing_plans_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pricing_plans_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pricing_plans_v_blocks_callout" ADD CONSTRAINT "_pricing_plans_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pricing_plans_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pricing_plans_v_blocks_faq" ADD CONSTRAINT "_pricing_plans_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pricing_plans_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pricing_plans_v_blocks_process" ADD CONSTRAINT "_pricing_plans_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pricing_plans_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pricing_plans_v_blocks_cta" ADD CONSTRAINT "_pricing_plans_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pricing_plans_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pricing_plans_v" ADD CONSTRAINT "_pricing_plans_v_parent_id_pricing_plans_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pricing_plans"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pricing_plans_v" ADD CONSTRAINT "_pricing_plans_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "estimator_rules_blocks_hero" ADD CONSTRAINT "estimator_rules_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."estimator_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "estimator_rules_blocks_callout" ADD CONSTRAINT "estimator_rules_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."estimator_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "estimator_rules_blocks_faq" ADD CONSTRAINT "estimator_rules_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."estimator_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "estimator_rules_blocks_process" ADD CONSTRAINT "estimator_rules_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."estimator_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "estimator_rules_blocks_cta" ADD CONSTRAINT "estimator_rules_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."estimator_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "estimator_rules" ADD CONSTRAINT "estimator_rules_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_estimator_rules_v_blocks_hero" ADD CONSTRAINT "_estimator_rules_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_estimator_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_estimator_rules_v_blocks_callout" ADD CONSTRAINT "_estimator_rules_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_estimator_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_estimator_rules_v_blocks_faq" ADD CONSTRAINT "_estimator_rules_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_estimator_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_estimator_rules_v_blocks_process" ADD CONSTRAINT "_estimator_rules_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_estimator_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_estimator_rules_v_blocks_cta" ADD CONSTRAINT "_estimator_rules_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_estimator_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_estimator_rules_v" ADD CONSTRAINT "_estimator_rules_v_parent_id_estimator_rules_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."estimator_rules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_estimator_rules_v" ADD CONSTRAINT "_estimator_rules_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items_blocks_hero" ADD CONSTRAINT "navigation_items_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_blocks_callout" ADD CONSTRAINT "navigation_items_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_blocks_faq" ADD CONSTRAINT "navigation_items_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_blocks_process" ADD CONSTRAINT "navigation_items_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_blocks_cta" ADD CONSTRAINT "navigation_items_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_navigation_items_v_blocks_hero" ADD CONSTRAINT "_navigation_items_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_items_v_blocks_callout" ADD CONSTRAINT "_navigation_items_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_items_v_blocks_faq" ADD CONSTRAINT "_navigation_items_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_items_v_blocks_process" ADD CONSTRAINT "_navigation_items_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_items_v_blocks_cta" ADD CONSTRAINT "_navigation_items_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_items_v" ADD CONSTRAINT "_navigation_items_v_parent_id_navigation_items_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_navigation_items_v" ADD CONSTRAINT "_navigation_items_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_blocks_hero" ADD CONSTRAINT "redirects_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_blocks_callout" ADD CONSTRAINT "redirects_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_blocks_faq" ADD CONSTRAINT "redirects_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_blocks_process" ADD CONSTRAINT "redirects_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_blocks_cta" ADD CONSTRAINT "redirects_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects" ADD CONSTRAINT "redirects_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_redirects_v_blocks_hero" ADD CONSTRAINT "_redirects_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_redirects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v_blocks_callout" ADD CONSTRAINT "_redirects_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_redirects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v_blocks_faq" ADD CONSTRAINT "_redirects_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_redirects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v_blocks_process" ADD CONSTRAINT "_redirects_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_redirects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v_blocks_cta" ADD CONSTRAINT "_redirects_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_redirects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_redirects_v" ADD CONSTRAINT "_redirects_v_parent_id_redirects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_redirects_v" ADD CONSTRAINT "_redirects_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_documents_blocks_hero" ADD CONSTRAINT "legal_documents_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_documents_blocks_callout" ADD CONSTRAINT "legal_documents_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_documents_blocks_faq" ADD CONSTRAINT "legal_documents_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_documents_blocks_process" ADD CONSTRAINT "legal_documents_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_documents_blocks_cta" ADD CONSTRAINT "legal_documents_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_documents" ADD CONSTRAINT "legal_documents_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_legal_documents_v_blocks_hero" ADD CONSTRAINT "_legal_documents_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_documents_v_blocks_callout" ADD CONSTRAINT "_legal_documents_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_documents_v_blocks_faq" ADD CONSTRAINT "_legal_documents_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_documents_v_blocks_process" ADD CONSTRAINT "_legal_documents_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_documents_v_blocks_cta" ADD CONSTRAINT "_legal_documents_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_documents_v" ADD CONSTRAINT "_legal_documents_v_parent_id_legal_documents_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."legal_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_legal_documents_v" ADD CONSTRAINT "_legal_documents_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "assistant_rules_blocks_hero" ADD CONSTRAINT "assistant_rules_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."assistant_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "assistant_rules_blocks_callout" ADD CONSTRAINT "assistant_rules_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."assistant_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "assistant_rules_blocks_faq" ADD CONSTRAINT "assistant_rules_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."assistant_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "assistant_rules_blocks_process" ADD CONSTRAINT "assistant_rules_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."assistant_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "assistant_rules_blocks_cta" ADD CONSTRAINT "assistant_rules_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."assistant_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "assistant_rules" ADD CONSTRAINT "assistant_rules_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_assistant_rules_v_blocks_hero" ADD CONSTRAINT "_assistant_rules_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_assistant_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_assistant_rules_v_blocks_callout" ADD CONSTRAINT "_assistant_rules_v_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_assistant_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_assistant_rules_v_blocks_faq" ADD CONSTRAINT "_assistant_rules_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_assistant_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_assistant_rules_v_blocks_process" ADD CONSTRAINT "_assistant_rules_v_blocks_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_assistant_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_assistant_rules_v_blocks_cta" ADD CONSTRAINT "_assistant_rules_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_assistant_rules_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_assistant_rules_v" ADD CONSTRAINT "_assistant_rules_v_parent_id_assistant_rules_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."assistant_rules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_assistant_rules_v" ADD CONSTRAINT "_assistant_rules_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_contacts" ADD CONSTRAINT "business_contacts_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leads" ADD CONSTRAINT "leads_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leads" ADD CONSTRAINT "leads_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "opportunities" ADD CONSTRAINT "opportunities_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "opportunities" ADD CONSTRAINT "opportunities_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meeting_requests" ADD CONSTRAINT "meeting_requests_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "meeting_requests" ADD CONSTRAINT "meeting_requests_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "client_projects" ADD CONSTRAINT "client_projects_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "client_projects" ADD CONSTRAINT "client_projects_manager_id_admins_id_fk" FOREIGN KEY ("manager_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "milestones" ADD CONSTRAINT "milestones_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "milestones" ADD CONSTRAINT "milestones_project_id_client_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."client_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "milestones" ADD CONSTRAINT "milestones_ticket_id_support_tickets_id_fk" FOREIGN KEY ("ticket_id") REFERENCES "public"."support_tickets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "milestones" ADD CONSTRAINT "milestones_document_id_client_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."client_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "milestones" ADD CONSTRAINT "milestones_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_updates" ADD CONSTRAINT "project_updates_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_updates" ADD CONSTRAINT "project_updates_project_id_client_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."client_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_updates" ADD CONSTRAINT "project_updates_ticket_id_support_tickets_id_fk" FOREIGN KEY ("ticket_id") REFERENCES "public"."support_tickets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_updates" ADD CONSTRAINT "project_updates_document_id_client_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."client_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_updates" ADD CONSTRAINT "project_updates_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_project_id_client_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."client_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_ticket_id_support_tickets_id_fk" FOREIGN KEY ("ticket_id") REFERENCES "public"."support_tickets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_document_id_client_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."client_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_messages" ADD CONSTRAINT "support_messages_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_messages" ADD CONSTRAINT "support_messages_project_id_client_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."client_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_messages" ADD CONSTRAINT "support_messages_ticket_id_support_tickets_id_fk" FOREIGN KEY ("ticket_id") REFERENCES "public"."support_tickets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_messages" ADD CONSTRAINT "support_messages_document_id_client_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."client_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_messages" ADD CONSTRAINT "support_messages_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "client_conversations" ADD CONSTRAINT "client_conversations_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "client_conversations" ADD CONSTRAINT "client_conversations_project_id_client_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."client_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "client_conversations" ADD CONSTRAINT "client_conversations_ticket_id_support_tickets_id_fk" FOREIGN KEY ("ticket_id") REFERENCES "public"."support_tickets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "client_conversations" ADD CONSTRAINT "client_conversations_document_id_client_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."client_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "client_conversations" ADD CONSTRAINT "client_conversations_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "invoice_records" ADD CONSTRAINT "invoice_records_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "invoice_records" ADD CONSTRAINT "invoice_records_project_id_client_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."client_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "invoice_records" ADD CONSTRAINT "invoice_records_ticket_id_support_tickets_id_fk" FOREIGN KEY ("ticket_id") REFERENCES "public"."support_tickets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "invoice_records" ADD CONSTRAINT "invoice_records_document_id_client_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."client_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "invoice_records" ADD CONSTRAINT "invoice_records_assignee_id_admins_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_items" ADD CONSTRAINT "proposals_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals" ADD CONSTRAINT "proposals_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals" ADD CONSTRAINT "proposals_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proposals_v_version_items" ADD CONSTRAINT "_proposals_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_proposals_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proposals_v" ADD CONSTRAINT "_proposals_v_parent_id_proposals_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."proposals"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proposals_v" ADD CONSTRAINT "_proposals_v_version_organization_id_organizations_id_fk" FOREIGN KEY ("version_organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proposals_v" ADD CONSTRAINT "_proposals_v_version_lead_id_leads_id_fk" FOREIGN KEY ("version_lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quotations_items" ADD CONSTRAINT "quotations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."quotations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quotations" ADD CONSTRAINT "quotations_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quotations" ADD CONSTRAINT "quotations_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_quotations_v_version_items" ADD CONSTRAINT "_quotations_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_quotations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_quotations_v" ADD CONSTRAINT "_quotations_v_parent_id_quotations_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."quotations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_quotations_v" ADD CONSTRAINT "_quotations_v_version_organization_id_organizations_id_fk" FOREIGN KEY ("version_organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_quotations_v" ADD CONSTRAINT "_quotations_v_version_lead_id_leads_id_fk" FOREIGN KEY ("version_lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposal_templates_items" ADD CONSTRAINT "proposal_templates_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposal_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposal_templates" ADD CONSTRAINT "proposal_templates_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proposal_templates_v_version_items" ADD CONSTRAINT "_proposal_templates_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_proposal_templates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proposal_templates_v" ADD CONSTRAINT "_proposal_templates_v_parent_id_proposal_templates_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."proposal_templates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proposal_templates_v" ADD CONSTRAINT "_proposal_templates_v_version_lead_id_leads_id_fk" FOREIGN KEY ("version_lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_job_id_job_openings_id_fk" FOREIGN KEY ("job_id") REFERENCES "public"."job_openings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_cv_id_applicant_documents_id_fk" FOREIGN KEY ("cv_id") REFERENCES "public"."applicant_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "interview_records" ADD CONSTRAINT "interview_records_application_id_job_applications_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."job_applications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "recruitment_notes" ADD CONSTRAINT "recruitment_notes_application_id_job_applications_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."job_applications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "client_documents" ADD CONSTRAINT "client_documents_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_service_categories_fk" FOREIGN KEY ("service_categories_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_solutions_fk" FOREIGN KEY ("solutions_id") REFERENCES "public"."solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_technologies_fk" FOREIGN KEY ("technologies_id") REFERENCES "public"."technologies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_labs_fk" FOREIGN KEY ("labs_id") REFERENCES "public"."labs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pricing_plans_fk" FOREIGN KEY ("pricing_plans_id") REFERENCES "public"."pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_estimator_rules_fk" FOREIGN KEY ("estimator_rules_id") REFERENCES "public"."estimator_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_navigation_items_fk" FOREIGN KEY ("navigation_items_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_legal_documents_fk" FOREIGN KEY ("legal_documents_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_assistant_rules_fk" FOREIGN KEY ("assistant_rules_id") REFERENCES "public"."assistant_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_organizations_fk" FOREIGN KEY ("organizations_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_business_contacts_fk" FOREIGN KEY ("business_contacts_id") REFERENCES "public"."business_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_leads_fk" FOREIGN KEY ("leads_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_opportunities_fk" FOREIGN KEY ("opportunities_id") REFERENCES "public"."opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_enquiries_fk" FOREIGN KEY ("enquiries_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_meeting_requests_fk" FOREIGN KEY ("meeting_requests_id") REFERENCES "public"."meeting_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_client_projects_fk" FOREIGN KEY ("client_projects_id") REFERENCES "public"."client_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_milestones_fk" FOREIGN KEY ("milestones_id") REFERENCES "public"."milestones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_project_updates_fk" FOREIGN KEY ("project_updates_id") REFERENCES "public"."project_updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_support_tickets_fk" FOREIGN KEY ("support_tickets_id") REFERENCES "public"."support_tickets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_support_messages_fk" FOREIGN KEY ("support_messages_id") REFERENCES "public"."support_messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_client_conversations_fk" FOREIGN KEY ("client_conversations_id") REFERENCES "public"."client_conversations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_invoice_records_fk" FOREIGN KEY ("invoice_records_id") REFERENCES "public"."invoice_records"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_proposals_fk" FOREIGN KEY ("proposals_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quotations_fk" FOREIGN KEY ("quotations_id") REFERENCES "public"."quotations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_proposal_templates_fk" FOREIGN KEY ("proposal_templates_id") REFERENCES "public"."proposal_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_job_openings_fk" FOREIGN KEY ("job_openings_id") REFERENCES "public"."job_openings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_job_applications_fk" FOREIGN KEY ("job_applications_id") REFERENCES "public"."job_applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_interview_records_fk" FOREIGN KEY ("interview_records_id") REFERENCES "public"."interview_records"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_recruitment_notes_fk" FOREIGN KEY ("recruitment_notes_id") REFERENCES "public"."recruitment_notes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_private_uploads_fk" FOREIGN KEY ("private_uploads_id") REFERENCES "public"."private_uploads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_applicant_documents_fk" FOREIGN KEY ("applicant_documents_id") REFERENCES "public"."applicant_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_client_documents_fk" FOREIGN KEY ("client_documents_id") REFERENCES "public"."client_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_notifications_fk" FOREIGN KEY ("notifications_id") REFERENCES "public"."notifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_email_delivery_records_fk" FOREIGN KEY ("email_delivery_records_id") REFERENCES "public"."email_delivery_records"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_activity_records_fk" FOREIGN KEY ("activity_records_id") REFERENCES "public"."activity_records"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_audit_events_fk" FOREIGN KEY ("audit_events_id") REFERENCES "public"."audit_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "admins_sessions_order_idx" ON "admins_sessions" USING btree ("_order");
  CREATE INDEX "admins_sessions_parent_id_idx" ON "admins_sessions" USING btree ("_parent_id");
  CREATE INDEX "admins_role_idx" ON "admins" USING btree ("role");
  CREATE INDEX "admins_updated_at_idx" ON "admins" USING btree ("updated_at");
  CREATE INDEX "admins_created_at_idx" ON "admins" USING btree ("created_at");
  CREATE UNIQUE INDEX "admins_email_idx" ON "admins" USING btree ("email");
  CREATE INDEX "clients_sessions_order_idx" ON "clients_sessions" USING btree ("_order");
  CREATE INDEX "clients_sessions_parent_id_idx" ON "clients_sessions" USING btree ("_parent_id");
  CREATE INDEX "clients_organization_idx" ON "clients" USING btree ("organization_id");
  CREATE INDEX "clients_updated_at_idx" ON "clients" USING btree ("updated_at");
  CREATE INDEX "clients_created_at_idx" ON "clients" USING btree ("created_at");
  CREATE UNIQUE INDEX "clients_email_idx" ON "clients" USING btree ("email");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_callout_order_idx" ON "pages_blocks_callout" USING btree ("_order");
  CREATE INDEX "pages_blocks_callout_parent_id_idx" ON "pages_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_callout_path_idx" ON "pages_blocks_callout" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_process_order_idx" ON "pages_blocks_process" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_parent_id_idx" ON "pages_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_path_idx" ON "pages_blocks_process" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_image_idx" ON "pages" USING btree ("image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_callout_order_idx" ON "_pages_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_callout_parent_id_idx" ON "_pages_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_callout_path_idx" ON "_pages_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_process_order_idx" ON "_pages_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_parent_id_idx" ON "_pages_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_path_idx" ON "_pages_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_image_idx" ON "_pages_v" USING btree ("version_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "services_blocks_hero_order_idx" ON "services_blocks_hero" USING btree ("_order");
  CREATE INDEX "services_blocks_hero_parent_id_idx" ON "services_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_path_idx" ON "services_blocks_hero" USING btree ("_path");
  CREATE INDEX "services_blocks_callout_order_idx" ON "services_blocks_callout" USING btree ("_order");
  CREATE INDEX "services_blocks_callout_parent_id_idx" ON "services_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_callout_path_idx" ON "services_blocks_callout" USING btree ("_path");
  CREATE INDEX "services_blocks_faq_order_idx" ON "services_blocks_faq" USING btree ("_order");
  CREATE INDEX "services_blocks_faq_parent_id_idx" ON "services_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_faq_path_idx" ON "services_blocks_faq" USING btree ("_path");
  CREATE INDEX "services_blocks_process_order_idx" ON "services_blocks_process" USING btree ("_order");
  CREATE INDEX "services_blocks_process_parent_id_idx" ON "services_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_process_path_idx" ON "services_blocks_process" USING btree ("_path");
  CREATE INDEX "services_blocks_cta_order_idx" ON "services_blocks_cta" USING btree ("_order");
  CREATE INDEX "services_blocks_cta_parent_id_idx" ON "services_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_cta_path_idx" ON "services_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_image_idx" ON "services" USING btree ("image_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE INDEX "_services_v_blocks_hero_order_idx" ON "_services_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_hero_parent_id_idx" ON "_services_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_path_idx" ON "_services_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_callout_order_idx" ON "_services_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_callout_parent_id_idx" ON "_services_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_callout_path_idx" ON "_services_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_faq_order_idx" ON "_services_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_faq_parent_id_idx" ON "_services_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_faq_path_idx" ON "_services_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_process_order_idx" ON "_services_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_process_parent_id_idx" ON "_services_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_process_path_idx" ON "_services_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_cta_order_idx" ON "_services_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_cta_parent_id_idx" ON "_services_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_cta_path_idx" ON "_services_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_image_idx" ON "_services_v" USING btree ("version_image_id");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE INDEX "service_categories_blocks_hero_order_idx" ON "service_categories_blocks_hero" USING btree ("_order");
  CREATE INDEX "service_categories_blocks_hero_parent_id_idx" ON "service_categories_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "service_categories_blocks_hero_path_idx" ON "service_categories_blocks_hero" USING btree ("_path");
  CREATE INDEX "service_categories_blocks_callout_order_idx" ON "service_categories_blocks_callout" USING btree ("_order");
  CREATE INDEX "service_categories_blocks_callout_parent_id_idx" ON "service_categories_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "service_categories_blocks_callout_path_idx" ON "service_categories_blocks_callout" USING btree ("_path");
  CREATE INDEX "service_categories_blocks_faq_order_idx" ON "service_categories_blocks_faq" USING btree ("_order");
  CREATE INDEX "service_categories_blocks_faq_parent_id_idx" ON "service_categories_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "service_categories_blocks_faq_path_idx" ON "service_categories_blocks_faq" USING btree ("_path");
  CREATE INDEX "service_categories_blocks_process_order_idx" ON "service_categories_blocks_process" USING btree ("_order");
  CREATE INDEX "service_categories_blocks_process_parent_id_idx" ON "service_categories_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "service_categories_blocks_process_path_idx" ON "service_categories_blocks_process" USING btree ("_path");
  CREATE INDEX "service_categories_blocks_cta_order_idx" ON "service_categories_blocks_cta" USING btree ("_order");
  CREATE INDEX "service_categories_blocks_cta_parent_id_idx" ON "service_categories_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "service_categories_blocks_cta_path_idx" ON "service_categories_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "service_categories_slug_idx" ON "service_categories" USING btree ("slug");
  CREATE INDEX "service_categories_image_idx" ON "service_categories" USING btree ("image_id");
  CREATE INDEX "service_categories_updated_at_idx" ON "service_categories" USING btree ("updated_at");
  CREATE INDEX "service_categories_created_at_idx" ON "service_categories" USING btree ("created_at");
  CREATE INDEX "service_categories__status_idx" ON "service_categories" USING btree ("_status");
  CREATE INDEX "_service_categories_v_blocks_hero_order_idx" ON "_service_categories_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_service_categories_v_blocks_hero_parent_id_idx" ON "_service_categories_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_service_categories_v_blocks_hero_path_idx" ON "_service_categories_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_service_categories_v_blocks_callout_order_idx" ON "_service_categories_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_service_categories_v_blocks_callout_parent_id_idx" ON "_service_categories_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_service_categories_v_blocks_callout_path_idx" ON "_service_categories_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_service_categories_v_blocks_faq_order_idx" ON "_service_categories_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_service_categories_v_blocks_faq_parent_id_idx" ON "_service_categories_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_service_categories_v_blocks_faq_path_idx" ON "_service_categories_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_service_categories_v_blocks_process_order_idx" ON "_service_categories_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_service_categories_v_blocks_process_parent_id_idx" ON "_service_categories_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_service_categories_v_blocks_process_path_idx" ON "_service_categories_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_service_categories_v_blocks_cta_order_idx" ON "_service_categories_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_service_categories_v_blocks_cta_parent_id_idx" ON "_service_categories_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_service_categories_v_blocks_cta_path_idx" ON "_service_categories_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_service_categories_v_parent_idx" ON "_service_categories_v" USING btree ("parent_id");
  CREATE INDEX "_service_categories_v_version_version_slug_idx" ON "_service_categories_v" USING btree ("version_slug");
  CREATE INDEX "_service_categories_v_version_version_image_idx" ON "_service_categories_v" USING btree ("version_image_id");
  CREATE INDEX "_service_categories_v_version_version_updated_at_idx" ON "_service_categories_v" USING btree ("version_updated_at");
  CREATE INDEX "_service_categories_v_version_version_created_at_idx" ON "_service_categories_v" USING btree ("version_created_at");
  CREATE INDEX "_service_categories_v_version_version__status_idx" ON "_service_categories_v" USING btree ("version__status");
  CREATE INDEX "_service_categories_v_created_at_idx" ON "_service_categories_v" USING btree ("created_at");
  CREATE INDEX "_service_categories_v_updated_at_idx" ON "_service_categories_v" USING btree ("updated_at");
  CREATE INDEX "_service_categories_v_latest_idx" ON "_service_categories_v" USING btree ("latest");
  CREATE INDEX "industries_blocks_hero_order_idx" ON "industries_blocks_hero" USING btree ("_order");
  CREATE INDEX "industries_blocks_hero_parent_id_idx" ON "industries_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "industries_blocks_hero_path_idx" ON "industries_blocks_hero" USING btree ("_path");
  CREATE INDEX "industries_blocks_callout_order_idx" ON "industries_blocks_callout" USING btree ("_order");
  CREATE INDEX "industries_blocks_callout_parent_id_idx" ON "industries_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "industries_blocks_callout_path_idx" ON "industries_blocks_callout" USING btree ("_path");
  CREATE INDEX "industries_blocks_faq_order_idx" ON "industries_blocks_faq" USING btree ("_order");
  CREATE INDEX "industries_blocks_faq_parent_id_idx" ON "industries_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "industries_blocks_faq_path_idx" ON "industries_blocks_faq" USING btree ("_path");
  CREATE INDEX "industries_blocks_process_order_idx" ON "industries_blocks_process" USING btree ("_order");
  CREATE INDEX "industries_blocks_process_parent_id_idx" ON "industries_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "industries_blocks_process_path_idx" ON "industries_blocks_process" USING btree ("_path");
  CREATE INDEX "industries_blocks_cta_order_idx" ON "industries_blocks_cta" USING btree ("_order");
  CREATE INDEX "industries_blocks_cta_parent_id_idx" ON "industries_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "industries_blocks_cta_path_idx" ON "industries_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "industries_slug_idx" ON "industries" USING btree ("slug");
  CREATE INDEX "industries_image_idx" ON "industries" USING btree ("image_id");
  CREATE INDEX "industries_updated_at_idx" ON "industries" USING btree ("updated_at");
  CREATE INDEX "industries_created_at_idx" ON "industries" USING btree ("created_at");
  CREATE INDEX "industries__status_idx" ON "industries" USING btree ("_status");
  CREATE INDEX "_industries_v_blocks_hero_order_idx" ON "_industries_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_industries_v_blocks_hero_parent_id_idx" ON "_industries_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_blocks_hero_path_idx" ON "_industries_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_industries_v_blocks_callout_order_idx" ON "_industries_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_industries_v_blocks_callout_parent_id_idx" ON "_industries_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_blocks_callout_path_idx" ON "_industries_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_industries_v_blocks_faq_order_idx" ON "_industries_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_industries_v_blocks_faq_parent_id_idx" ON "_industries_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_blocks_faq_path_idx" ON "_industries_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_industries_v_blocks_process_order_idx" ON "_industries_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_industries_v_blocks_process_parent_id_idx" ON "_industries_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_blocks_process_path_idx" ON "_industries_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_industries_v_blocks_cta_order_idx" ON "_industries_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_industries_v_blocks_cta_parent_id_idx" ON "_industries_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_industries_v_blocks_cta_path_idx" ON "_industries_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_industries_v_parent_idx" ON "_industries_v" USING btree ("parent_id");
  CREATE INDEX "_industries_v_version_version_slug_idx" ON "_industries_v" USING btree ("version_slug");
  CREATE INDEX "_industries_v_version_version_image_idx" ON "_industries_v" USING btree ("version_image_id");
  CREATE INDEX "_industries_v_version_version_updated_at_idx" ON "_industries_v" USING btree ("version_updated_at");
  CREATE INDEX "_industries_v_version_version_created_at_idx" ON "_industries_v" USING btree ("version_created_at");
  CREATE INDEX "_industries_v_version_version__status_idx" ON "_industries_v" USING btree ("version__status");
  CREATE INDEX "_industries_v_created_at_idx" ON "_industries_v" USING btree ("created_at");
  CREATE INDEX "_industries_v_updated_at_idx" ON "_industries_v" USING btree ("updated_at");
  CREATE INDEX "_industries_v_latest_idx" ON "_industries_v" USING btree ("latest");
  CREATE INDEX "solutions_blocks_hero_order_idx" ON "solutions_blocks_hero" USING btree ("_order");
  CREATE INDEX "solutions_blocks_hero_parent_id_idx" ON "solutions_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "solutions_blocks_hero_path_idx" ON "solutions_blocks_hero" USING btree ("_path");
  CREATE INDEX "solutions_blocks_callout_order_idx" ON "solutions_blocks_callout" USING btree ("_order");
  CREATE INDEX "solutions_blocks_callout_parent_id_idx" ON "solutions_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "solutions_blocks_callout_path_idx" ON "solutions_blocks_callout" USING btree ("_path");
  CREATE INDEX "solutions_blocks_faq_order_idx" ON "solutions_blocks_faq" USING btree ("_order");
  CREATE INDEX "solutions_blocks_faq_parent_id_idx" ON "solutions_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "solutions_blocks_faq_path_idx" ON "solutions_blocks_faq" USING btree ("_path");
  CREATE INDEX "solutions_blocks_process_order_idx" ON "solutions_blocks_process" USING btree ("_order");
  CREATE INDEX "solutions_blocks_process_parent_id_idx" ON "solutions_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "solutions_blocks_process_path_idx" ON "solutions_blocks_process" USING btree ("_path");
  CREATE INDEX "solutions_blocks_cta_order_idx" ON "solutions_blocks_cta" USING btree ("_order");
  CREATE INDEX "solutions_blocks_cta_parent_id_idx" ON "solutions_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "solutions_blocks_cta_path_idx" ON "solutions_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "solutions_slug_idx" ON "solutions" USING btree ("slug");
  CREATE INDEX "solutions_image_idx" ON "solutions" USING btree ("image_id");
  CREATE INDEX "solutions_updated_at_idx" ON "solutions" USING btree ("updated_at");
  CREATE INDEX "solutions_created_at_idx" ON "solutions" USING btree ("created_at");
  CREATE INDEX "solutions__status_idx" ON "solutions" USING btree ("_status");
  CREATE INDEX "_solutions_v_blocks_hero_order_idx" ON "_solutions_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_solutions_v_blocks_hero_parent_id_idx" ON "_solutions_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_blocks_hero_path_idx" ON "_solutions_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_solutions_v_blocks_callout_order_idx" ON "_solutions_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_solutions_v_blocks_callout_parent_id_idx" ON "_solutions_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_blocks_callout_path_idx" ON "_solutions_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_solutions_v_blocks_faq_order_idx" ON "_solutions_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_solutions_v_blocks_faq_parent_id_idx" ON "_solutions_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_blocks_faq_path_idx" ON "_solutions_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_solutions_v_blocks_process_order_idx" ON "_solutions_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_solutions_v_blocks_process_parent_id_idx" ON "_solutions_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_blocks_process_path_idx" ON "_solutions_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_solutions_v_blocks_cta_order_idx" ON "_solutions_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_solutions_v_blocks_cta_parent_id_idx" ON "_solutions_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_solutions_v_blocks_cta_path_idx" ON "_solutions_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_solutions_v_parent_idx" ON "_solutions_v" USING btree ("parent_id");
  CREATE INDEX "_solutions_v_version_version_slug_idx" ON "_solutions_v" USING btree ("version_slug");
  CREATE INDEX "_solutions_v_version_version_image_idx" ON "_solutions_v" USING btree ("version_image_id");
  CREATE INDEX "_solutions_v_version_version_updated_at_idx" ON "_solutions_v" USING btree ("version_updated_at");
  CREATE INDEX "_solutions_v_version_version_created_at_idx" ON "_solutions_v" USING btree ("version_created_at");
  CREATE INDEX "_solutions_v_version_version__status_idx" ON "_solutions_v" USING btree ("version__status");
  CREATE INDEX "_solutions_v_created_at_idx" ON "_solutions_v" USING btree ("created_at");
  CREATE INDEX "_solutions_v_updated_at_idx" ON "_solutions_v" USING btree ("updated_at");
  CREATE INDEX "_solutions_v_latest_idx" ON "_solutions_v" USING btree ("latest");
  CREATE INDEX "technologies_blocks_hero_order_idx" ON "technologies_blocks_hero" USING btree ("_order");
  CREATE INDEX "technologies_blocks_hero_parent_id_idx" ON "technologies_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "technologies_blocks_hero_path_idx" ON "technologies_blocks_hero" USING btree ("_path");
  CREATE INDEX "technologies_blocks_callout_order_idx" ON "technologies_blocks_callout" USING btree ("_order");
  CREATE INDEX "technologies_blocks_callout_parent_id_idx" ON "technologies_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "technologies_blocks_callout_path_idx" ON "technologies_blocks_callout" USING btree ("_path");
  CREATE INDEX "technologies_blocks_faq_order_idx" ON "technologies_blocks_faq" USING btree ("_order");
  CREATE INDEX "technologies_blocks_faq_parent_id_idx" ON "technologies_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "technologies_blocks_faq_path_idx" ON "technologies_blocks_faq" USING btree ("_path");
  CREATE INDEX "technologies_blocks_process_order_idx" ON "technologies_blocks_process" USING btree ("_order");
  CREATE INDEX "technologies_blocks_process_parent_id_idx" ON "technologies_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "technologies_blocks_process_path_idx" ON "technologies_blocks_process" USING btree ("_path");
  CREATE INDEX "technologies_blocks_cta_order_idx" ON "technologies_blocks_cta" USING btree ("_order");
  CREATE INDEX "technologies_blocks_cta_parent_id_idx" ON "technologies_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "technologies_blocks_cta_path_idx" ON "technologies_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "technologies_slug_idx" ON "technologies" USING btree ("slug");
  CREATE INDEX "technologies_image_idx" ON "technologies" USING btree ("image_id");
  CREATE INDEX "technologies_updated_at_idx" ON "technologies" USING btree ("updated_at");
  CREATE INDEX "technologies_created_at_idx" ON "technologies" USING btree ("created_at");
  CREATE INDEX "technologies__status_idx" ON "technologies" USING btree ("_status");
  CREATE INDEX "_technologies_v_blocks_hero_order_idx" ON "_technologies_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_technologies_v_blocks_hero_parent_id_idx" ON "_technologies_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_technologies_v_blocks_hero_path_idx" ON "_technologies_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_technologies_v_blocks_callout_order_idx" ON "_technologies_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_technologies_v_blocks_callout_parent_id_idx" ON "_technologies_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_technologies_v_blocks_callout_path_idx" ON "_technologies_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_technologies_v_blocks_faq_order_idx" ON "_technologies_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_technologies_v_blocks_faq_parent_id_idx" ON "_technologies_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_technologies_v_blocks_faq_path_idx" ON "_technologies_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_technologies_v_blocks_process_order_idx" ON "_technologies_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_technologies_v_blocks_process_parent_id_idx" ON "_technologies_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_technologies_v_blocks_process_path_idx" ON "_technologies_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_technologies_v_blocks_cta_order_idx" ON "_technologies_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_technologies_v_blocks_cta_parent_id_idx" ON "_technologies_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_technologies_v_blocks_cta_path_idx" ON "_technologies_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_technologies_v_parent_idx" ON "_technologies_v" USING btree ("parent_id");
  CREATE INDEX "_technologies_v_version_version_slug_idx" ON "_technologies_v" USING btree ("version_slug");
  CREATE INDEX "_technologies_v_version_version_image_idx" ON "_technologies_v" USING btree ("version_image_id");
  CREATE INDEX "_technologies_v_version_version_updated_at_idx" ON "_technologies_v" USING btree ("version_updated_at");
  CREATE INDEX "_technologies_v_version_version_created_at_idx" ON "_technologies_v" USING btree ("version_created_at");
  CREATE INDEX "_technologies_v_version_version__status_idx" ON "_technologies_v" USING btree ("version__status");
  CREATE INDEX "_technologies_v_created_at_idx" ON "_technologies_v" USING btree ("created_at");
  CREATE INDEX "_technologies_v_updated_at_idx" ON "_technologies_v" USING btree ("updated_at");
  CREATE INDEX "_technologies_v_latest_idx" ON "_technologies_v" USING btree ("latest");
  CREATE INDEX "projects_blocks_hero_order_idx" ON "projects_blocks_hero" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero_parent_id_idx" ON "projects_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero_path_idx" ON "projects_blocks_hero" USING btree ("_path");
  CREATE INDEX "projects_blocks_callout_order_idx" ON "projects_blocks_callout" USING btree ("_order");
  CREATE INDEX "projects_blocks_callout_parent_id_idx" ON "projects_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_callout_path_idx" ON "projects_blocks_callout" USING btree ("_path");
  CREATE INDEX "projects_blocks_faq_order_idx" ON "projects_blocks_faq" USING btree ("_order");
  CREATE INDEX "projects_blocks_faq_parent_id_idx" ON "projects_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_faq_path_idx" ON "projects_blocks_faq" USING btree ("_path");
  CREATE INDEX "projects_blocks_process_order_idx" ON "projects_blocks_process" USING btree ("_order");
  CREATE INDEX "projects_blocks_process_parent_id_idx" ON "projects_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_process_path_idx" ON "projects_blocks_process" USING btree ("_path");
  CREATE INDEX "projects_blocks_cta_order_idx" ON "projects_blocks_cta" USING btree ("_order");
  CREATE INDEX "projects_blocks_cta_parent_id_idx" ON "projects_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_cta_path_idx" ON "projects_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_image_idx" ON "projects" USING btree ("image_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "_projects_v_blocks_hero_order_idx" ON "_projects_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero_parent_id_idx" ON "_projects_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero_path_idx" ON "_projects_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_callout_order_idx" ON "_projects_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_callout_parent_id_idx" ON "_projects_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_callout_path_idx" ON "_projects_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_faq_order_idx" ON "_projects_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_faq_parent_id_idx" ON "_projects_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_faq_path_idx" ON "_projects_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_process_order_idx" ON "_projects_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_process_parent_id_idx" ON "_projects_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_process_path_idx" ON "_projects_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_cta_order_idx" ON "_projects_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_cta_parent_id_idx" ON "_projects_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_cta_path_idx" ON "_projects_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_image_idx" ON "_projects_v" USING btree ("version_image_id");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "labs_blocks_hero_order_idx" ON "labs_blocks_hero" USING btree ("_order");
  CREATE INDEX "labs_blocks_hero_parent_id_idx" ON "labs_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "labs_blocks_hero_path_idx" ON "labs_blocks_hero" USING btree ("_path");
  CREATE INDEX "labs_blocks_callout_order_idx" ON "labs_blocks_callout" USING btree ("_order");
  CREATE INDEX "labs_blocks_callout_parent_id_idx" ON "labs_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "labs_blocks_callout_path_idx" ON "labs_blocks_callout" USING btree ("_path");
  CREATE INDEX "labs_blocks_faq_order_idx" ON "labs_blocks_faq" USING btree ("_order");
  CREATE INDEX "labs_blocks_faq_parent_id_idx" ON "labs_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "labs_blocks_faq_path_idx" ON "labs_blocks_faq" USING btree ("_path");
  CREATE INDEX "labs_blocks_process_order_idx" ON "labs_blocks_process" USING btree ("_order");
  CREATE INDEX "labs_blocks_process_parent_id_idx" ON "labs_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "labs_blocks_process_path_idx" ON "labs_blocks_process" USING btree ("_path");
  CREATE INDEX "labs_blocks_cta_order_idx" ON "labs_blocks_cta" USING btree ("_order");
  CREATE INDEX "labs_blocks_cta_parent_id_idx" ON "labs_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "labs_blocks_cta_path_idx" ON "labs_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "labs_slug_idx" ON "labs" USING btree ("slug");
  CREATE INDEX "labs_image_idx" ON "labs" USING btree ("image_id");
  CREATE INDEX "labs_updated_at_idx" ON "labs" USING btree ("updated_at");
  CREATE INDEX "labs_created_at_idx" ON "labs" USING btree ("created_at");
  CREATE INDEX "labs__status_idx" ON "labs" USING btree ("_status");
  CREATE INDEX "_labs_v_blocks_hero_order_idx" ON "_labs_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_labs_v_blocks_hero_parent_id_idx" ON "_labs_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_labs_v_blocks_hero_path_idx" ON "_labs_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_labs_v_blocks_callout_order_idx" ON "_labs_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_labs_v_blocks_callout_parent_id_idx" ON "_labs_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_labs_v_blocks_callout_path_idx" ON "_labs_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_labs_v_blocks_faq_order_idx" ON "_labs_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_labs_v_blocks_faq_parent_id_idx" ON "_labs_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_labs_v_blocks_faq_path_idx" ON "_labs_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_labs_v_blocks_process_order_idx" ON "_labs_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_labs_v_blocks_process_parent_id_idx" ON "_labs_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_labs_v_blocks_process_path_idx" ON "_labs_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_labs_v_blocks_cta_order_idx" ON "_labs_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_labs_v_blocks_cta_parent_id_idx" ON "_labs_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_labs_v_blocks_cta_path_idx" ON "_labs_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_labs_v_parent_idx" ON "_labs_v" USING btree ("parent_id");
  CREATE INDEX "_labs_v_version_version_slug_idx" ON "_labs_v" USING btree ("version_slug");
  CREATE INDEX "_labs_v_version_version_image_idx" ON "_labs_v" USING btree ("version_image_id");
  CREATE INDEX "_labs_v_version_version_updated_at_idx" ON "_labs_v" USING btree ("version_updated_at");
  CREATE INDEX "_labs_v_version_version_created_at_idx" ON "_labs_v" USING btree ("version_created_at");
  CREATE INDEX "_labs_v_version_version__status_idx" ON "_labs_v" USING btree ("version__status");
  CREATE INDEX "_labs_v_created_at_idx" ON "_labs_v" USING btree ("created_at");
  CREATE INDEX "_labs_v_updated_at_idx" ON "_labs_v" USING btree ("updated_at");
  CREATE INDEX "_labs_v_latest_idx" ON "_labs_v" USING btree ("latest");
  CREATE INDEX "team_members_blocks_hero_order_idx" ON "team_members_blocks_hero" USING btree ("_order");
  CREATE INDEX "team_members_blocks_hero_parent_id_idx" ON "team_members_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "team_members_blocks_hero_path_idx" ON "team_members_blocks_hero" USING btree ("_path");
  CREATE INDEX "team_members_blocks_callout_order_idx" ON "team_members_blocks_callout" USING btree ("_order");
  CREATE INDEX "team_members_blocks_callout_parent_id_idx" ON "team_members_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "team_members_blocks_callout_path_idx" ON "team_members_blocks_callout" USING btree ("_path");
  CREATE INDEX "team_members_blocks_faq_order_idx" ON "team_members_blocks_faq" USING btree ("_order");
  CREATE INDEX "team_members_blocks_faq_parent_id_idx" ON "team_members_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "team_members_blocks_faq_path_idx" ON "team_members_blocks_faq" USING btree ("_path");
  CREATE INDEX "team_members_blocks_process_order_idx" ON "team_members_blocks_process" USING btree ("_order");
  CREATE INDEX "team_members_blocks_process_parent_id_idx" ON "team_members_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "team_members_blocks_process_path_idx" ON "team_members_blocks_process" USING btree ("_path");
  CREATE INDEX "team_members_blocks_cta_order_idx" ON "team_members_blocks_cta" USING btree ("_order");
  CREATE INDEX "team_members_blocks_cta_parent_id_idx" ON "team_members_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "team_members_blocks_cta_path_idx" ON "team_members_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "team_members_slug_idx" ON "team_members" USING btree ("slug");
  CREATE INDEX "team_members_image_idx" ON "team_members" USING btree ("image_id");
  CREATE INDEX "team_members_updated_at_idx" ON "team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "team_members" USING btree ("created_at");
  CREATE INDEX "team_members__status_idx" ON "team_members" USING btree ("_status");
  CREATE INDEX "_team_members_v_blocks_hero_order_idx" ON "_team_members_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_team_members_v_blocks_hero_parent_id_idx" ON "_team_members_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_blocks_hero_path_idx" ON "_team_members_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_team_members_v_blocks_callout_order_idx" ON "_team_members_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_team_members_v_blocks_callout_parent_id_idx" ON "_team_members_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_blocks_callout_path_idx" ON "_team_members_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_team_members_v_blocks_faq_order_idx" ON "_team_members_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_team_members_v_blocks_faq_parent_id_idx" ON "_team_members_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_blocks_faq_path_idx" ON "_team_members_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_team_members_v_blocks_process_order_idx" ON "_team_members_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_team_members_v_blocks_process_parent_id_idx" ON "_team_members_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_blocks_process_path_idx" ON "_team_members_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_team_members_v_blocks_cta_order_idx" ON "_team_members_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_team_members_v_blocks_cta_parent_id_idx" ON "_team_members_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_blocks_cta_path_idx" ON "_team_members_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_team_members_v_parent_idx" ON "_team_members_v" USING btree ("parent_id");
  CREATE INDEX "_team_members_v_version_version_slug_idx" ON "_team_members_v" USING btree ("version_slug");
  CREATE INDEX "_team_members_v_version_version_image_idx" ON "_team_members_v" USING btree ("version_image_id");
  CREATE INDEX "_team_members_v_version_version_updated_at_idx" ON "_team_members_v" USING btree ("version_updated_at");
  CREATE INDEX "_team_members_v_version_version_created_at_idx" ON "_team_members_v" USING btree ("version_created_at");
  CREATE INDEX "_team_members_v_version_version__status_idx" ON "_team_members_v" USING btree ("version__status");
  CREATE INDEX "_team_members_v_created_at_idx" ON "_team_members_v" USING btree ("created_at");
  CREATE INDEX "_team_members_v_updated_at_idx" ON "_team_members_v" USING btree ("updated_at");
  CREATE INDEX "_team_members_v_latest_idx" ON "_team_members_v" USING btree ("latest");
  CREATE INDEX "blog_posts_blocks_hero_order_idx" ON "blog_posts_blocks_hero" USING btree ("_order");
  CREATE INDEX "blog_posts_blocks_hero_parent_id_idx" ON "blog_posts_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "blog_posts_blocks_hero_path_idx" ON "blog_posts_blocks_hero" USING btree ("_path");
  CREATE INDEX "blog_posts_blocks_callout_order_idx" ON "blog_posts_blocks_callout" USING btree ("_order");
  CREATE INDEX "blog_posts_blocks_callout_parent_id_idx" ON "blog_posts_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "blog_posts_blocks_callout_path_idx" ON "blog_posts_blocks_callout" USING btree ("_path");
  CREATE INDEX "blog_posts_blocks_faq_order_idx" ON "blog_posts_blocks_faq" USING btree ("_order");
  CREATE INDEX "blog_posts_blocks_faq_parent_id_idx" ON "blog_posts_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "blog_posts_blocks_faq_path_idx" ON "blog_posts_blocks_faq" USING btree ("_path");
  CREATE INDEX "blog_posts_blocks_process_order_idx" ON "blog_posts_blocks_process" USING btree ("_order");
  CREATE INDEX "blog_posts_blocks_process_parent_id_idx" ON "blog_posts_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "blog_posts_blocks_process_path_idx" ON "blog_posts_blocks_process" USING btree ("_path");
  CREATE INDEX "blog_posts_blocks_cta_order_idx" ON "blog_posts_blocks_cta" USING btree ("_order");
  CREATE INDEX "blog_posts_blocks_cta_parent_id_idx" ON "blog_posts_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "blog_posts_blocks_cta_path_idx" ON "blog_posts_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "blog_posts_slug_idx" ON "blog_posts" USING btree ("slug");
  CREATE INDEX "blog_posts_image_idx" ON "blog_posts" USING btree ("image_id");
  CREATE INDEX "blog_posts_updated_at_idx" ON "blog_posts" USING btree ("updated_at");
  CREATE INDEX "blog_posts_created_at_idx" ON "blog_posts" USING btree ("created_at");
  CREATE INDEX "blog_posts__status_idx" ON "blog_posts" USING btree ("_status");
  CREATE INDEX "_blog_posts_v_blocks_hero_order_idx" ON "_blog_posts_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_blog_posts_v_blocks_hero_parent_id_idx" ON "_blog_posts_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_blog_posts_v_blocks_hero_path_idx" ON "_blog_posts_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_blog_posts_v_blocks_callout_order_idx" ON "_blog_posts_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_blog_posts_v_blocks_callout_parent_id_idx" ON "_blog_posts_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_blog_posts_v_blocks_callout_path_idx" ON "_blog_posts_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_blog_posts_v_blocks_faq_order_idx" ON "_blog_posts_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_blog_posts_v_blocks_faq_parent_id_idx" ON "_blog_posts_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_blog_posts_v_blocks_faq_path_idx" ON "_blog_posts_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_blog_posts_v_blocks_process_order_idx" ON "_blog_posts_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_blog_posts_v_blocks_process_parent_id_idx" ON "_blog_posts_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_blog_posts_v_blocks_process_path_idx" ON "_blog_posts_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_blog_posts_v_blocks_cta_order_idx" ON "_blog_posts_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_blog_posts_v_blocks_cta_parent_id_idx" ON "_blog_posts_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_blog_posts_v_blocks_cta_path_idx" ON "_blog_posts_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_blog_posts_v_parent_idx" ON "_blog_posts_v" USING btree ("parent_id");
  CREATE INDEX "_blog_posts_v_version_version_slug_idx" ON "_blog_posts_v" USING btree ("version_slug");
  CREATE INDEX "_blog_posts_v_version_version_image_idx" ON "_blog_posts_v" USING btree ("version_image_id");
  CREATE INDEX "_blog_posts_v_version_version_updated_at_idx" ON "_blog_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_blog_posts_v_version_version_created_at_idx" ON "_blog_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_blog_posts_v_version_version__status_idx" ON "_blog_posts_v" USING btree ("version__status");
  CREATE INDEX "_blog_posts_v_created_at_idx" ON "_blog_posts_v" USING btree ("created_at");
  CREATE INDEX "_blog_posts_v_updated_at_idx" ON "_blog_posts_v" USING btree ("updated_at");
  CREATE INDEX "_blog_posts_v_latest_idx" ON "_blog_posts_v" USING btree ("latest");
  CREATE INDEX "authors_blocks_hero_order_idx" ON "authors_blocks_hero" USING btree ("_order");
  CREATE INDEX "authors_blocks_hero_parent_id_idx" ON "authors_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "authors_blocks_hero_path_idx" ON "authors_blocks_hero" USING btree ("_path");
  CREATE INDEX "authors_blocks_callout_order_idx" ON "authors_blocks_callout" USING btree ("_order");
  CREATE INDEX "authors_blocks_callout_parent_id_idx" ON "authors_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "authors_blocks_callout_path_idx" ON "authors_blocks_callout" USING btree ("_path");
  CREATE INDEX "authors_blocks_faq_order_idx" ON "authors_blocks_faq" USING btree ("_order");
  CREATE INDEX "authors_blocks_faq_parent_id_idx" ON "authors_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "authors_blocks_faq_path_idx" ON "authors_blocks_faq" USING btree ("_path");
  CREATE INDEX "authors_blocks_process_order_idx" ON "authors_blocks_process" USING btree ("_order");
  CREATE INDEX "authors_blocks_process_parent_id_idx" ON "authors_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "authors_blocks_process_path_idx" ON "authors_blocks_process" USING btree ("_path");
  CREATE INDEX "authors_blocks_cta_order_idx" ON "authors_blocks_cta" USING btree ("_order");
  CREATE INDEX "authors_blocks_cta_parent_id_idx" ON "authors_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "authors_blocks_cta_path_idx" ON "authors_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "authors_slug_idx" ON "authors" USING btree ("slug");
  CREATE INDEX "authors_image_idx" ON "authors" USING btree ("image_id");
  CREATE INDEX "authors_updated_at_idx" ON "authors" USING btree ("updated_at");
  CREATE INDEX "authors_created_at_idx" ON "authors" USING btree ("created_at");
  CREATE INDEX "authors__status_idx" ON "authors" USING btree ("_status");
  CREATE INDEX "_authors_v_blocks_hero_order_idx" ON "_authors_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_authors_v_blocks_hero_parent_id_idx" ON "_authors_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_authors_v_blocks_hero_path_idx" ON "_authors_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_authors_v_blocks_callout_order_idx" ON "_authors_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_authors_v_blocks_callout_parent_id_idx" ON "_authors_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_authors_v_blocks_callout_path_idx" ON "_authors_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_authors_v_blocks_faq_order_idx" ON "_authors_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_authors_v_blocks_faq_parent_id_idx" ON "_authors_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_authors_v_blocks_faq_path_idx" ON "_authors_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_authors_v_blocks_process_order_idx" ON "_authors_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_authors_v_blocks_process_parent_id_idx" ON "_authors_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_authors_v_blocks_process_path_idx" ON "_authors_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_authors_v_blocks_cta_order_idx" ON "_authors_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_authors_v_blocks_cta_parent_id_idx" ON "_authors_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_authors_v_blocks_cta_path_idx" ON "_authors_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_authors_v_parent_idx" ON "_authors_v" USING btree ("parent_id");
  CREATE INDEX "_authors_v_version_version_slug_idx" ON "_authors_v" USING btree ("version_slug");
  CREATE INDEX "_authors_v_version_version_image_idx" ON "_authors_v" USING btree ("version_image_id");
  CREATE INDEX "_authors_v_version_version_updated_at_idx" ON "_authors_v" USING btree ("version_updated_at");
  CREATE INDEX "_authors_v_version_version_created_at_idx" ON "_authors_v" USING btree ("version_created_at");
  CREATE INDEX "_authors_v_version_version__status_idx" ON "_authors_v" USING btree ("version__status");
  CREATE INDEX "_authors_v_created_at_idx" ON "_authors_v" USING btree ("created_at");
  CREATE INDEX "_authors_v_updated_at_idx" ON "_authors_v" USING btree ("updated_at");
  CREATE INDEX "_authors_v_latest_idx" ON "_authors_v" USING btree ("latest");
  CREATE INDEX "categories_blocks_hero_order_idx" ON "categories_blocks_hero" USING btree ("_order");
  CREATE INDEX "categories_blocks_hero_parent_id_idx" ON "categories_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "categories_blocks_hero_path_idx" ON "categories_blocks_hero" USING btree ("_path");
  CREATE INDEX "categories_blocks_callout_order_idx" ON "categories_blocks_callout" USING btree ("_order");
  CREATE INDEX "categories_blocks_callout_parent_id_idx" ON "categories_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "categories_blocks_callout_path_idx" ON "categories_blocks_callout" USING btree ("_path");
  CREATE INDEX "categories_blocks_faq_order_idx" ON "categories_blocks_faq" USING btree ("_order");
  CREATE INDEX "categories_blocks_faq_parent_id_idx" ON "categories_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "categories_blocks_faq_path_idx" ON "categories_blocks_faq" USING btree ("_path");
  CREATE INDEX "categories_blocks_process_order_idx" ON "categories_blocks_process" USING btree ("_order");
  CREATE INDEX "categories_blocks_process_parent_id_idx" ON "categories_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "categories_blocks_process_path_idx" ON "categories_blocks_process" USING btree ("_path");
  CREATE INDEX "categories_blocks_cta_order_idx" ON "categories_blocks_cta" USING btree ("_order");
  CREATE INDEX "categories_blocks_cta_parent_id_idx" ON "categories_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "categories_blocks_cta_path_idx" ON "categories_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_image_idx" ON "categories" USING btree ("image_id");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "categories__status_idx" ON "categories" USING btree ("_status");
  CREATE INDEX "_categories_v_blocks_hero_order_idx" ON "_categories_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_categories_v_blocks_hero_parent_id_idx" ON "_categories_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_categories_v_blocks_hero_path_idx" ON "_categories_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_categories_v_blocks_callout_order_idx" ON "_categories_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_categories_v_blocks_callout_parent_id_idx" ON "_categories_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_categories_v_blocks_callout_path_idx" ON "_categories_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_categories_v_blocks_faq_order_idx" ON "_categories_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_categories_v_blocks_faq_parent_id_idx" ON "_categories_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_categories_v_blocks_faq_path_idx" ON "_categories_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_categories_v_blocks_process_order_idx" ON "_categories_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_categories_v_blocks_process_parent_id_idx" ON "_categories_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_categories_v_blocks_process_path_idx" ON "_categories_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_categories_v_blocks_cta_order_idx" ON "_categories_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_categories_v_blocks_cta_parent_id_idx" ON "_categories_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_categories_v_blocks_cta_path_idx" ON "_categories_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_categories_v_parent_idx" ON "_categories_v" USING btree ("parent_id");
  CREATE INDEX "_categories_v_version_version_slug_idx" ON "_categories_v" USING btree ("version_slug");
  CREATE INDEX "_categories_v_version_version_image_idx" ON "_categories_v" USING btree ("version_image_id");
  CREATE INDEX "_categories_v_version_version_updated_at_idx" ON "_categories_v" USING btree ("version_updated_at");
  CREATE INDEX "_categories_v_version_version_created_at_idx" ON "_categories_v" USING btree ("version_created_at");
  CREATE INDEX "_categories_v_version_version__status_idx" ON "_categories_v" USING btree ("version__status");
  CREATE INDEX "_categories_v_created_at_idx" ON "_categories_v" USING btree ("created_at");
  CREATE INDEX "_categories_v_updated_at_idx" ON "_categories_v" USING btree ("updated_at");
  CREATE INDEX "_categories_v_latest_idx" ON "_categories_v" USING btree ("latest");
  CREATE INDEX "tags_blocks_hero_order_idx" ON "tags_blocks_hero" USING btree ("_order");
  CREATE INDEX "tags_blocks_hero_parent_id_idx" ON "tags_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "tags_blocks_hero_path_idx" ON "tags_blocks_hero" USING btree ("_path");
  CREATE INDEX "tags_blocks_callout_order_idx" ON "tags_blocks_callout" USING btree ("_order");
  CREATE INDEX "tags_blocks_callout_parent_id_idx" ON "tags_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "tags_blocks_callout_path_idx" ON "tags_blocks_callout" USING btree ("_path");
  CREATE INDEX "tags_blocks_faq_order_idx" ON "tags_blocks_faq" USING btree ("_order");
  CREATE INDEX "tags_blocks_faq_parent_id_idx" ON "tags_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "tags_blocks_faq_path_idx" ON "tags_blocks_faq" USING btree ("_path");
  CREATE INDEX "tags_blocks_process_order_idx" ON "tags_blocks_process" USING btree ("_order");
  CREATE INDEX "tags_blocks_process_parent_id_idx" ON "tags_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "tags_blocks_process_path_idx" ON "tags_blocks_process" USING btree ("_path");
  CREATE INDEX "tags_blocks_cta_order_idx" ON "tags_blocks_cta" USING btree ("_order");
  CREATE INDEX "tags_blocks_cta_parent_id_idx" ON "tags_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "tags_blocks_cta_path_idx" ON "tags_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags" USING btree ("slug");
  CREATE INDEX "tags_image_idx" ON "tags" USING btree ("image_id");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE INDEX "tags__status_idx" ON "tags" USING btree ("_status");
  CREATE INDEX "_tags_v_blocks_hero_order_idx" ON "_tags_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_tags_v_blocks_hero_parent_id_idx" ON "_tags_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_tags_v_blocks_hero_path_idx" ON "_tags_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_tags_v_blocks_callout_order_idx" ON "_tags_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_tags_v_blocks_callout_parent_id_idx" ON "_tags_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_tags_v_blocks_callout_path_idx" ON "_tags_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_tags_v_blocks_faq_order_idx" ON "_tags_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_tags_v_blocks_faq_parent_id_idx" ON "_tags_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_tags_v_blocks_faq_path_idx" ON "_tags_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_tags_v_blocks_process_order_idx" ON "_tags_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_tags_v_blocks_process_parent_id_idx" ON "_tags_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_tags_v_blocks_process_path_idx" ON "_tags_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_tags_v_blocks_cta_order_idx" ON "_tags_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_tags_v_blocks_cta_parent_id_idx" ON "_tags_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_tags_v_blocks_cta_path_idx" ON "_tags_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_tags_v_parent_idx" ON "_tags_v" USING btree ("parent_id");
  CREATE INDEX "_tags_v_version_version_slug_idx" ON "_tags_v" USING btree ("version_slug");
  CREATE INDEX "_tags_v_version_version_image_idx" ON "_tags_v" USING btree ("version_image_id");
  CREATE INDEX "_tags_v_version_version_updated_at_idx" ON "_tags_v" USING btree ("version_updated_at");
  CREATE INDEX "_tags_v_version_version_created_at_idx" ON "_tags_v" USING btree ("version_created_at");
  CREATE INDEX "_tags_v_version_version__status_idx" ON "_tags_v" USING btree ("version__status");
  CREATE INDEX "_tags_v_created_at_idx" ON "_tags_v" USING btree ("created_at");
  CREATE INDEX "_tags_v_updated_at_idx" ON "_tags_v" USING btree ("updated_at");
  CREATE INDEX "_tags_v_latest_idx" ON "_tags_v" USING btree ("latest");
  CREATE INDEX "faqs_blocks_hero_order_idx" ON "faqs_blocks_hero" USING btree ("_order");
  CREATE INDEX "faqs_blocks_hero_parent_id_idx" ON "faqs_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "faqs_blocks_hero_path_idx" ON "faqs_blocks_hero" USING btree ("_path");
  CREATE INDEX "faqs_blocks_callout_order_idx" ON "faqs_blocks_callout" USING btree ("_order");
  CREATE INDEX "faqs_blocks_callout_parent_id_idx" ON "faqs_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "faqs_blocks_callout_path_idx" ON "faqs_blocks_callout" USING btree ("_path");
  CREATE INDEX "faqs_blocks_faq_order_idx" ON "faqs_blocks_faq" USING btree ("_order");
  CREATE INDEX "faqs_blocks_faq_parent_id_idx" ON "faqs_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "faqs_blocks_faq_path_idx" ON "faqs_blocks_faq" USING btree ("_path");
  CREATE INDEX "faqs_blocks_process_order_idx" ON "faqs_blocks_process" USING btree ("_order");
  CREATE INDEX "faqs_blocks_process_parent_id_idx" ON "faqs_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "faqs_blocks_process_path_idx" ON "faqs_blocks_process" USING btree ("_path");
  CREATE INDEX "faqs_blocks_cta_order_idx" ON "faqs_blocks_cta" USING btree ("_order");
  CREATE INDEX "faqs_blocks_cta_parent_id_idx" ON "faqs_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "faqs_blocks_cta_path_idx" ON "faqs_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "faqs_slug_idx" ON "faqs" USING btree ("slug");
  CREATE INDEX "faqs_image_idx" ON "faqs" USING btree ("image_id");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "faqs__status_idx" ON "faqs" USING btree ("_status");
  CREATE INDEX "_faqs_v_blocks_hero_order_idx" ON "_faqs_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_faqs_v_blocks_hero_parent_id_idx" ON "_faqs_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_faqs_v_blocks_hero_path_idx" ON "_faqs_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_faqs_v_blocks_callout_order_idx" ON "_faqs_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_faqs_v_blocks_callout_parent_id_idx" ON "_faqs_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_faqs_v_blocks_callout_path_idx" ON "_faqs_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_faqs_v_blocks_faq_order_idx" ON "_faqs_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_faqs_v_blocks_faq_parent_id_idx" ON "_faqs_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_faqs_v_blocks_faq_path_idx" ON "_faqs_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_faqs_v_blocks_process_order_idx" ON "_faqs_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_faqs_v_blocks_process_parent_id_idx" ON "_faqs_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_faqs_v_blocks_process_path_idx" ON "_faqs_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_faqs_v_blocks_cta_order_idx" ON "_faqs_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_faqs_v_blocks_cta_parent_id_idx" ON "_faqs_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_faqs_v_blocks_cta_path_idx" ON "_faqs_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_faqs_v_parent_idx" ON "_faqs_v" USING btree ("parent_id");
  CREATE INDEX "_faqs_v_version_version_slug_idx" ON "_faqs_v" USING btree ("version_slug");
  CREATE INDEX "_faqs_v_version_version_image_idx" ON "_faqs_v" USING btree ("version_image_id");
  CREATE INDEX "_faqs_v_version_version_updated_at_idx" ON "_faqs_v" USING btree ("version_updated_at");
  CREATE INDEX "_faqs_v_version_version_created_at_idx" ON "_faqs_v" USING btree ("version_created_at");
  CREATE INDEX "_faqs_v_version_version__status_idx" ON "_faqs_v" USING btree ("version__status");
  CREATE INDEX "_faqs_v_created_at_idx" ON "_faqs_v" USING btree ("created_at");
  CREATE INDEX "_faqs_v_updated_at_idx" ON "_faqs_v" USING btree ("updated_at");
  CREATE INDEX "_faqs_v_latest_idx" ON "_faqs_v" USING btree ("latest");
  CREATE INDEX "pricing_plans_blocks_hero_order_idx" ON "pricing_plans_blocks_hero" USING btree ("_order");
  CREATE INDEX "pricing_plans_blocks_hero_parent_id_idx" ON "pricing_plans_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pricing_plans_blocks_hero_path_idx" ON "pricing_plans_blocks_hero" USING btree ("_path");
  CREATE INDEX "pricing_plans_blocks_callout_order_idx" ON "pricing_plans_blocks_callout" USING btree ("_order");
  CREATE INDEX "pricing_plans_blocks_callout_parent_id_idx" ON "pricing_plans_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "pricing_plans_blocks_callout_path_idx" ON "pricing_plans_blocks_callout" USING btree ("_path");
  CREATE INDEX "pricing_plans_blocks_faq_order_idx" ON "pricing_plans_blocks_faq" USING btree ("_order");
  CREATE INDEX "pricing_plans_blocks_faq_parent_id_idx" ON "pricing_plans_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pricing_plans_blocks_faq_path_idx" ON "pricing_plans_blocks_faq" USING btree ("_path");
  CREATE INDEX "pricing_plans_blocks_process_order_idx" ON "pricing_plans_blocks_process" USING btree ("_order");
  CREATE INDEX "pricing_plans_blocks_process_parent_id_idx" ON "pricing_plans_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "pricing_plans_blocks_process_path_idx" ON "pricing_plans_blocks_process" USING btree ("_path");
  CREATE INDEX "pricing_plans_blocks_cta_order_idx" ON "pricing_plans_blocks_cta" USING btree ("_order");
  CREATE INDEX "pricing_plans_blocks_cta_parent_id_idx" ON "pricing_plans_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pricing_plans_blocks_cta_path_idx" ON "pricing_plans_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pricing_plans_slug_idx" ON "pricing_plans" USING btree ("slug");
  CREATE INDEX "pricing_plans_image_idx" ON "pricing_plans" USING btree ("image_id");
  CREATE INDEX "pricing_plans_updated_at_idx" ON "pricing_plans" USING btree ("updated_at");
  CREATE INDEX "pricing_plans_created_at_idx" ON "pricing_plans" USING btree ("created_at");
  CREATE INDEX "pricing_plans__status_idx" ON "pricing_plans" USING btree ("_status");
  CREATE INDEX "_pricing_plans_v_blocks_hero_order_idx" ON "_pricing_plans_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pricing_plans_v_blocks_hero_parent_id_idx" ON "_pricing_plans_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pricing_plans_v_blocks_hero_path_idx" ON "_pricing_plans_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pricing_plans_v_blocks_callout_order_idx" ON "_pricing_plans_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_pricing_plans_v_blocks_callout_parent_id_idx" ON "_pricing_plans_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_pricing_plans_v_blocks_callout_path_idx" ON "_pricing_plans_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_pricing_plans_v_blocks_faq_order_idx" ON "_pricing_plans_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pricing_plans_v_blocks_faq_parent_id_idx" ON "_pricing_plans_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pricing_plans_v_blocks_faq_path_idx" ON "_pricing_plans_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pricing_plans_v_blocks_process_order_idx" ON "_pricing_plans_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_pricing_plans_v_blocks_process_parent_id_idx" ON "_pricing_plans_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_pricing_plans_v_blocks_process_path_idx" ON "_pricing_plans_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_pricing_plans_v_blocks_cta_order_idx" ON "_pricing_plans_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pricing_plans_v_blocks_cta_parent_id_idx" ON "_pricing_plans_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pricing_plans_v_blocks_cta_path_idx" ON "_pricing_plans_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pricing_plans_v_parent_idx" ON "_pricing_plans_v" USING btree ("parent_id");
  CREATE INDEX "_pricing_plans_v_version_version_slug_idx" ON "_pricing_plans_v" USING btree ("version_slug");
  CREATE INDEX "_pricing_plans_v_version_version_image_idx" ON "_pricing_plans_v" USING btree ("version_image_id");
  CREATE INDEX "_pricing_plans_v_version_version_updated_at_idx" ON "_pricing_plans_v" USING btree ("version_updated_at");
  CREATE INDEX "_pricing_plans_v_version_version_created_at_idx" ON "_pricing_plans_v" USING btree ("version_created_at");
  CREATE INDEX "_pricing_plans_v_version_version__status_idx" ON "_pricing_plans_v" USING btree ("version__status");
  CREATE INDEX "_pricing_plans_v_created_at_idx" ON "_pricing_plans_v" USING btree ("created_at");
  CREATE INDEX "_pricing_plans_v_updated_at_idx" ON "_pricing_plans_v" USING btree ("updated_at");
  CREATE INDEX "_pricing_plans_v_latest_idx" ON "_pricing_plans_v" USING btree ("latest");
  CREATE INDEX "estimator_rules_blocks_hero_order_idx" ON "estimator_rules_blocks_hero" USING btree ("_order");
  CREATE INDEX "estimator_rules_blocks_hero_parent_id_idx" ON "estimator_rules_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "estimator_rules_blocks_hero_path_idx" ON "estimator_rules_blocks_hero" USING btree ("_path");
  CREATE INDEX "estimator_rules_blocks_callout_order_idx" ON "estimator_rules_blocks_callout" USING btree ("_order");
  CREATE INDEX "estimator_rules_blocks_callout_parent_id_idx" ON "estimator_rules_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "estimator_rules_blocks_callout_path_idx" ON "estimator_rules_blocks_callout" USING btree ("_path");
  CREATE INDEX "estimator_rules_blocks_faq_order_idx" ON "estimator_rules_blocks_faq" USING btree ("_order");
  CREATE INDEX "estimator_rules_blocks_faq_parent_id_idx" ON "estimator_rules_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "estimator_rules_blocks_faq_path_idx" ON "estimator_rules_blocks_faq" USING btree ("_path");
  CREATE INDEX "estimator_rules_blocks_process_order_idx" ON "estimator_rules_blocks_process" USING btree ("_order");
  CREATE INDEX "estimator_rules_blocks_process_parent_id_idx" ON "estimator_rules_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "estimator_rules_blocks_process_path_idx" ON "estimator_rules_blocks_process" USING btree ("_path");
  CREATE INDEX "estimator_rules_blocks_cta_order_idx" ON "estimator_rules_blocks_cta" USING btree ("_order");
  CREATE INDEX "estimator_rules_blocks_cta_parent_id_idx" ON "estimator_rules_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "estimator_rules_blocks_cta_path_idx" ON "estimator_rules_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "estimator_rules_slug_idx" ON "estimator_rules" USING btree ("slug");
  CREATE INDEX "estimator_rules_image_idx" ON "estimator_rules" USING btree ("image_id");
  CREATE INDEX "estimator_rules_updated_at_idx" ON "estimator_rules" USING btree ("updated_at");
  CREATE INDEX "estimator_rules_created_at_idx" ON "estimator_rules" USING btree ("created_at");
  CREATE INDEX "estimator_rules__status_idx" ON "estimator_rules" USING btree ("_status");
  CREATE INDEX "_estimator_rules_v_blocks_hero_order_idx" ON "_estimator_rules_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_estimator_rules_v_blocks_hero_parent_id_idx" ON "_estimator_rules_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_estimator_rules_v_blocks_hero_path_idx" ON "_estimator_rules_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_estimator_rules_v_blocks_callout_order_idx" ON "_estimator_rules_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_estimator_rules_v_blocks_callout_parent_id_idx" ON "_estimator_rules_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_estimator_rules_v_blocks_callout_path_idx" ON "_estimator_rules_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_estimator_rules_v_blocks_faq_order_idx" ON "_estimator_rules_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_estimator_rules_v_blocks_faq_parent_id_idx" ON "_estimator_rules_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_estimator_rules_v_blocks_faq_path_idx" ON "_estimator_rules_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_estimator_rules_v_blocks_process_order_idx" ON "_estimator_rules_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_estimator_rules_v_blocks_process_parent_id_idx" ON "_estimator_rules_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_estimator_rules_v_blocks_process_path_idx" ON "_estimator_rules_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_estimator_rules_v_blocks_cta_order_idx" ON "_estimator_rules_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_estimator_rules_v_blocks_cta_parent_id_idx" ON "_estimator_rules_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_estimator_rules_v_blocks_cta_path_idx" ON "_estimator_rules_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_estimator_rules_v_parent_idx" ON "_estimator_rules_v" USING btree ("parent_id");
  CREATE INDEX "_estimator_rules_v_version_version_slug_idx" ON "_estimator_rules_v" USING btree ("version_slug");
  CREATE INDEX "_estimator_rules_v_version_version_image_idx" ON "_estimator_rules_v" USING btree ("version_image_id");
  CREATE INDEX "_estimator_rules_v_version_version_updated_at_idx" ON "_estimator_rules_v" USING btree ("version_updated_at");
  CREATE INDEX "_estimator_rules_v_version_version_created_at_idx" ON "_estimator_rules_v" USING btree ("version_created_at");
  CREATE INDEX "_estimator_rules_v_version_version__status_idx" ON "_estimator_rules_v" USING btree ("version__status");
  CREATE INDEX "_estimator_rules_v_created_at_idx" ON "_estimator_rules_v" USING btree ("created_at");
  CREATE INDEX "_estimator_rules_v_updated_at_idx" ON "_estimator_rules_v" USING btree ("updated_at");
  CREATE INDEX "_estimator_rules_v_latest_idx" ON "_estimator_rules_v" USING btree ("latest");
  CREATE INDEX "navigation_items_blocks_hero_order_idx" ON "navigation_items_blocks_hero" USING btree ("_order");
  CREATE INDEX "navigation_items_blocks_hero_parent_id_idx" ON "navigation_items_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_blocks_hero_path_idx" ON "navigation_items_blocks_hero" USING btree ("_path");
  CREATE INDEX "navigation_items_blocks_callout_order_idx" ON "navigation_items_blocks_callout" USING btree ("_order");
  CREATE INDEX "navigation_items_blocks_callout_parent_id_idx" ON "navigation_items_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_blocks_callout_path_idx" ON "navigation_items_blocks_callout" USING btree ("_path");
  CREATE INDEX "navigation_items_blocks_faq_order_idx" ON "navigation_items_blocks_faq" USING btree ("_order");
  CREATE INDEX "navigation_items_blocks_faq_parent_id_idx" ON "navigation_items_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_blocks_faq_path_idx" ON "navigation_items_blocks_faq" USING btree ("_path");
  CREATE INDEX "navigation_items_blocks_process_order_idx" ON "navigation_items_blocks_process" USING btree ("_order");
  CREATE INDEX "navigation_items_blocks_process_parent_id_idx" ON "navigation_items_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_blocks_process_path_idx" ON "navigation_items_blocks_process" USING btree ("_path");
  CREATE INDEX "navigation_items_blocks_cta_order_idx" ON "navigation_items_blocks_cta" USING btree ("_order");
  CREATE INDEX "navigation_items_blocks_cta_parent_id_idx" ON "navigation_items_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_blocks_cta_path_idx" ON "navigation_items_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "navigation_items_slug_idx" ON "navigation_items" USING btree ("slug");
  CREATE INDEX "navigation_items_image_idx" ON "navigation_items" USING btree ("image_id");
  CREATE INDEX "navigation_items_updated_at_idx" ON "navigation_items" USING btree ("updated_at");
  CREATE INDEX "navigation_items_created_at_idx" ON "navigation_items" USING btree ("created_at");
  CREATE INDEX "navigation_items__status_idx" ON "navigation_items" USING btree ("_status");
  CREATE INDEX "_navigation_items_v_blocks_hero_order_idx" ON "_navigation_items_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_navigation_items_v_blocks_hero_parent_id_idx" ON "_navigation_items_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_navigation_items_v_blocks_hero_path_idx" ON "_navigation_items_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_navigation_items_v_blocks_callout_order_idx" ON "_navigation_items_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_navigation_items_v_blocks_callout_parent_id_idx" ON "_navigation_items_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_navigation_items_v_blocks_callout_path_idx" ON "_navigation_items_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_navigation_items_v_blocks_faq_order_idx" ON "_navigation_items_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_navigation_items_v_blocks_faq_parent_id_idx" ON "_navigation_items_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_navigation_items_v_blocks_faq_path_idx" ON "_navigation_items_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_navigation_items_v_blocks_process_order_idx" ON "_navigation_items_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_navigation_items_v_blocks_process_parent_id_idx" ON "_navigation_items_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_navigation_items_v_blocks_process_path_idx" ON "_navigation_items_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_navigation_items_v_blocks_cta_order_idx" ON "_navigation_items_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_navigation_items_v_blocks_cta_parent_id_idx" ON "_navigation_items_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_navigation_items_v_blocks_cta_path_idx" ON "_navigation_items_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_navigation_items_v_parent_idx" ON "_navigation_items_v" USING btree ("parent_id");
  CREATE INDEX "_navigation_items_v_version_version_slug_idx" ON "_navigation_items_v" USING btree ("version_slug");
  CREATE INDEX "_navigation_items_v_version_version_image_idx" ON "_navigation_items_v" USING btree ("version_image_id");
  CREATE INDEX "_navigation_items_v_version_version_updated_at_idx" ON "_navigation_items_v" USING btree ("version_updated_at");
  CREATE INDEX "_navigation_items_v_version_version_created_at_idx" ON "_navigation_items_v" USING btree ("version_created_at");
  CREATE INDEX "_navigation_items_v_version_version__status_idx" ON "_navigation_items_v" USING btree ("version__status");
  CREATE INDEX "_navigation_items_v_created_at_idx" ON "_navigation_items_v" USING btree ("created_at");
  CREATE INDEX "_navigation_items_v_updated_at_idx" ON "_navigation_items_v" USING btree ("updated_at");
  CREATE INDEX "_navigation_items_v_latest_idx" ON "_navigation_items_v" USING btree ("latest");
  CREATE INDEX "redirects_blocks_hero_order_idx" ON "redirects_blocks_hero" USING btree ("_order");
  CREATE INDEX "redirects_blocks_hero_parent_id_idx" ON "redirects_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "redirects_blocks_hero_path_idx" ON "redirects_blocks_hero" USING btree ("_path");
  CREATE INDEX "redirects_blocks_callout_order_idx" ON "redirects_blocks_callout" USING btree ("_order");
  CREATE INDEX "redirects_blocks_callout_parent_id_idx" ON "redirects_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "redirects_blocks_callout_path_idx" ON "redirects_blocks_callout" USING btree ("_path");
  CREATE INDEX "redirects_blocks_faq_order_idx" ON "redirects_blocks_faq" USING btree ("_order");
  CREATE INDEX "redirects_blocks_faq_parent_id_idx" ON "redirects_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "redirects_blocks_faq_path_idx" ON "redirects_blocks_faq" USING btree ("_path");
  CREATE INDEX "redirects_blocks_process_order_idx" ON "redirects_blocks_process" USING btree ("_order");
  CREATE INDEX "redirects_blocks_process_parent_id_idx" ON "redirects_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "redirects_blocks_process_path_idx" ON "redirects_blocks_process" USING btree ("_path");
  CREATE INDEX "redirects_blocks_cta_order_idx" ON "redirects_blocks_cta" USING btree ("_order");
  CREATE INDEX "redirects_blocks_cta_parent_id_idx" ON "redirects_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "redirects_blocks_cta_path_idx" ON "redirects_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "redirects_slug_idx" ON "redirects" USING btree ("slug");
  CREATE INDEX "redirects_image_idx" ON "redirects" USING btree ("image_id");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects__status_idx" ON "redirects" USING btree ("_status");
  CREATE INDEX "_redirects_v_blocks_hero_order_idx" ON "_redirects_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_redirects_v_blocks_hero_parent_id_idx" ON "_redirects_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_redirects_v_blocks_hero_path_idx" ON "_redirects_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_redirects_v_blocks_callout_order_idx" ON "_redirects_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_redirects_v_blocks_callout_parent_id_idx" ON "_redirects_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_redirects_v_blocks_callout_path_idx" ON "_redirects_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_redirects_v_blocks_faq_order_idx" ON "_redirects_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_redirects_v_blocks_faq_parent_id_idx" ON "_redirects_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_redirects_v_blocks_faq_path_idx" ON "_redirects_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_redirects_v_blocks_process_order_idx" ON "_redirects_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_redirects_v_blocks_process_parent_id_idx" ON "_redirects_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_redirects_v_blocks_process_path_idx" ON "_redirects_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_redirects_v_blocks_cta_order_idx" ON "_redirects_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_redirects_v_blocks_cta_parent_id_idx" ON "_redirects_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_redirects_v_blocks_cta_path_idx" ON "_redirects_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_redirects_v_parent_idx" ON "_redirects_v" USING btree ("parent_id");
  CREATE INDEX "_redirects_v_version_version_slug_idx" ON "_redirects_v" USING btree ("version_slug");
  CREATE INDEX "_redirects_v_version_version_image_idx" ON "_redirects_v" USING btree ("version_image_id");
  CREATE INDEX "_redirects_v_version_version_updated_at_idx" ON "_redirects_v" USING btree ("version_updated_at");
  CREATE INDEX "_redirects_v_version_version_created_at_idx" ON "_redirects_v" USING btree ("version_created_at");
  CREATE INDEX "_redirects_v_version_version__status_idx" ON "_redirects_v" USING btree ("version__status");
  CREATE INDEX "_redirects_v_created_at_idx" ON "_redirects_v" USING btree ("created_at");
  CREATE INDEX "_redirects_v_updated_at_idx" ON "_redirects_v" USING btree ("updated_at");
  CREATE INDEX "_redirects_v_latest_idx" ON "_redirects_v" USING btree ("latest");
  CREATE INDEX "legal_documents_blocks_hero_order_idx" ON "legal_documents_blocks_hero" USING btree ("_order");
  CREATE INDEX "legal_documents_blocks_hero_parent_id_idx" ON "legal_documents_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "legal_documents_blocks_hero_path_idx" ON "legal_documents_blocks_hero" USING btree ("_path");
  CREATE INDEX "legal_documents_blocks_callout_order_idx" ON "legal_documents_blocks_callout" USING btree ("_order");
  CREATE INDEX "legal_documents_blocks_callout_parent_id_idx" ON "legal_documents_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "legal_documents_blocks_callout_path_idx" ON "legal_documents_blocks_callout" USING btree ("_path");
  CREATE INDEX "legal_documents_blocks_faq_order_idx" ON "legal_documents_blocks_faq" USING btree ("_order");
  CREATE INDEX "legal_documents_blocks_faq_parent_id_idx" ON "legal_documents_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "legal_documents_blocks_faq_path_idx" ON "legal_documents_blocks_faq" USING btree ("_path");
  CREATE INDEX "legal_documents_blocks_process_order_idx" ON "legal_documents_blocks_process" USING btree ("_order");
  CREATE INDEX "legal_documents_blocks_process_parent_id_idx" ON "legal_documents_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "legal_documents_blocks_process_path_idx" ON "legal_documents_blocks_process" USING btree ("_path");
  CREATE INDEX "legal_documents_blocks_cta_order_idx" ON "legal_documents_blocks_cta" USING btree ("_order");
  CREATE INDEX "legal_documents_blocks_cta_parent_id_idx" ON "legal_documents_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "legal_documents_blocks_cta_path_idx" ON "legal_documents_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "legal_documents_slug_idx" ON "legal_documents" USING btree ("slug");
  CREATE INDEX "legal_documents_image_idx" ON "legal_documents" USING btree ("image_id");
  CREATE INDEX "legal_documents_updated_at_idx" ON "legal_documents" USING btree ("updated_at");
  CREATE INDEX "legal_documents_created_at_idx" ON "legal_documents" USING btree ("created_at");
  CREATE INDEX "legal_documents__status_idx" ON "legal_documents" USING btree ("_status");
  CREATE INDEX "_legal_documents_v_blocks_hero_order_idx" ON "_legal_documents_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_legal_documents_v_blocks_hero_parent_id_idx" ON "_legal_documents_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_legal_documents_v_blocks_hero_path_idx" ON "_legal_documents_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_legal_documents_v_blocks_callout_order_idx" ON "_legal_documents_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_legal_documents_v_blocks_callout_parent_id_idx" ON "_legal_documents_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_legal_documents_v_blocks_callout_path_idx" ON "_legal_documents_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_legal_documents_v_blocks_faq_order_idx" ON "_legal_documents_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_legal_documents_v_blocks_faq_parent_id_idx" ON "_legal_documents_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_legal_documents_v_blocks_faq_path_idx" ON "_legal_documents_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_legal_documents_v_blocks_process_order_idx" ON "_legal_documents_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_legal_documents_v_blocks_process_parent_id_idx" ON "_legal_documents_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_legal_documents_v_blocks_process_path_idx" ON "_legal_documents_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_legal_documents_v_blocks_cta_order_idx" ON "_legal_documents_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_legal_documents_v_blocks_cta_parent_id_idx" ON "_legal_documents_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_legal_documents_v_blocks_cta_path_idx" ON "_legal_documents_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_legal_documents_v_parent_idx" ON "_legal_documents_v" USING btree ("parent_id");
  CREATE INDEX "_legal_documents_v_version_version_slug_idx" ON "_legal_documents_v" USING btree ("version_slug");
  CREATE INDEX "_legal_documents_v_version_version_image_idx" ON "_legal_documents_v" USING btree ("version_image_id");
  CREATE INDEX "_legal_documents_v_version_version_updated_at_idx" ON "_legal_documents_v" USING btree ("version_updated_at");
  CREATE INDEX "_legal_documents_v_version_version_created_at_idx" ON "_legal_documents_v" USING btree ("version_created_at");
  CREATE INDEX "_legal_documents_v_version_version__status_idx" ON "_legal_documents_v" USING btree ("version__status");
  CREATE INDEX "_legal_documents_v_created_at_idx" ON "_legal_documents_v" USING btree ("created_at");
  CREATE INDEX "_legal_documents_v_updated_at_idx" ON "_legal_documents_v" USING btree ("updated_at");
  CREATE INDEX "_legal_documents_v_latest_idx" ON "_legal_documents_v" USING btree ("latest");
  CREATE INDEX "assistant_rules_blocks_hero_order_idx" ON "assistant_rules_blocks_hero" USING btree ("_order");
  CREATE INDEX "assistant_rules_blocks_hero_parent_id_idx" ON "assistant_rules_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "assistant_rules_blocks_hero_path_idx" ON "assistant_rules_blocks_hero" USING btree ("_path");
  CREATE INDEX "assistant_rules_blocks_callout_order_idx" ON "assistant_rules_blocks_callout" USING btree ("_order");
  CREATE INDEX "assistant_rules_blocks_callout_parent_id_idx" ON "assistant_rules_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "assistant_rules_blocks_callout_path_idx" ON "assistant_rules_blocks_callout" USING btree ("_path");
  CREATE INDEX "assistant_rules_blocks_faq_order_idx" ON "assistant_rules_blocks_faq" USING btree ("_order");
  CREATE INDEX "assistant_rules_blocks_faq_parent_id_idx" ON "assistant_rules_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "assistant_rules_blocks_faq_path_idx" ON "assistant_rules_blocks_faq" USING btree ("_path");
  CREATE INDEX "assistant_rules_blocks_process_order_idx" ON "assistant_rules_blocks_process" USING btree ("_order");
  CREATE INDEX "assistant_rules_blocks_process_parent_id_idx" ON "assistant_rules_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "assistant_rules_blocks_process_path_idx" ON "assistant_rules_blocks_process" USING btree ("_path");
  CREATE INDEX "assistant_rules_blocks_cta_order_idx" ON "assistant_rules_blocks_cta" USING btree ("_order");
  CREATE INDEX "assistant_rules_blocks_cta_parent_id_idx" ON "assistant_rules_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "assistant_rules_blocks_cta_path_idx" ON "assistant_rules_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "assistant_rules_slug_idx" ON "assistant_rules" USING btree ("slug");
  CREATE INDEX "assistant_rules_image_idx" ON "assistant_rules" USING btree ("image_id");
  CREATE INDEX "assistant_rules_updated_at_idx" ON "assistant_rules" USING btree ("updated_at");
  CREATE INDEX "assistant_rules_created_at_idx" ON "assistant_rules" USING btree ("created_at");
  CREATE INDEX "assistant_rules__status_idx" ON "assistant_rules" USING btree ("_status");
  CREATE INDEX "_assistant_rules_v_blocks_hero_order_idx" ON "_assistant_rules_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_assistant_rules_v_blocks_hero_parent_id_idx" ON "_assistant_rules_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_assistant_rules_v_blocks_hero_path_idx" ON "_assistant_rules_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_assistant_rules_v_blocks_callout_order_idx" ON "_assistant_rules_v_blocks_callout" USING btree ("_order");
  CREATE INDEX "_assistant_rules_v_blocks_callout_parent_id_idx" ON "_assistant_rules_v_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "_assistant_rules_v_blocks_callout_path_idx" ON "_assistant_rules_v_blocks_callout" USING btree ("_path");
  CREATE INDEX "_assistant_rules_v_blocks_faq_order_idx" ON "_assistant_rules_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_assistant_rules_v_blocks_faq_parent_id_idx" ON "_assistant_rules_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_assistant_rules_v_blocks_faq_path_idx" ON "_assistant_rules_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_assistant_rules_v_blocks_process_order_idx" ON "_assistant_rules_v_blocks_process" USING btree ("_order");
  CREATE INDEX "_assistant_rules_v_blocks_process_parent_id_idx" ON "_assistant_rules_v_blocks_process" USING btree ("_parent_id");
  CREATE INDEX "_assistant_rules_v_blocks_process_path_idx" ON "_assistant_rules_v_blocks_process" USING btree ("_path");
  CREATE INDEX "_assistant_rules_v_blocks_cta_order_idx" ON "_assistant_rules_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_assistant_rules_v_blocks_cta_parent_id_idx" ON "_assistant_rules_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_assistant_rules_v_blocks_cta_path_idx" ON "_assistant_rules_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_assistant_rules_v_parent_idx" ON "_assistant_rules_v" USING btree ("parent_id");
  CREATE INDEX "_assistant_rules_v_version_version_slug_idx" ON "_assistant_rules_v" USING btree ("version_slug");
  CREATE INDEX "_assistant_rules_v_version_version_image_idx" ON "_assistant_rules_v" USING btree ("version_image_id");
  CREATE INDEX "_assistant_rules_v_version_version_updated_at_idx" ON "_assistant_rules_v" USING btree ("version_updated_at");
  CREATE INDEX "_assistant_rules_v_version_version_created_at_idx" ON "_assistant_rules_v" USING btree ("version_created_at");
  CREATE INDEX "_assistant_rules_v_version_version__status_idx" ON "_assistant_rules_v" USING btree ("version__status");
  CREATE INDEX "_assistant_rules_v_created_at_idx" ON "_assistant_rules_v" USING btree ("created_at");
  CREATE INDEX "_assistant_rules_v_updated_at_idx" ON "_assistant_rules_v" USING btree ("updated_at");
  CREATE INDEX "_assistant_rules_v_latest_idx" ON "_assistant_rules_v" USING btree ("latest");
  CREATE INDEX "organizations_updated_at_idx" ON "organizations" USING btree ("updated_at");
  CREATE INDEX "organizations_created_at_idx" ON "organizations" USING btree ("created_at");
  CREATE INDEX "business_contacts_organization_idx" ON "business_contacts" USING btree ("organization_id");
  CREATE INDEX "business_contacts_updated_at_idx" ON "business_contacts" USING btree ("updated_at");
  CREATE INDEX "business_contacts_created_at_idx" ON "business_contacts" USING btree ("created_at");
  CREATE UNIQUE INDEX "leads_reference_idx" ON "leads" USING btree ("reference");
  CREATE INDEX "leads_organization_idx" ON "leads" USING btree ("organization_id");
  CREATE INDEX "leads_assignee_idx" ON "leads" USING btree ("assignee_id");
  CREATE INDEX "leads_priority_idx" ON "leads" USING btree ("priority");
  CREATE INDEX "leads_status_idx" ON "leads" USING btree ("status");
  CREATE INDEX "leads_updated_at_idx" ON "leads" USING btree ("updated_at");
  CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");
  CREATE UNIQUE INDEX "opportunities_reference_idx" ON "opportunities" USING btree ("reference");
  CREATE INDEX "opportunities_organization_idx" ON "opportunities" USING btree ("organization_id");
  CREATE INDEX "opportunities_assignee_idx" ON "opportunities" USING btree ("assignee_id");
  CREATE INDEX "opportunities_priority_idx" ON "opportunities" USING btree ("priority");
  CREATE INDEX "opportunities_status_idx" ON "opportunities" USING btree ("status");
  CREATE INDEX "opportunities_updated_at_idx" ON "opportunities" USING btree ("updated_at");
  CREATE INDEX "opportunities_created_at_idx" ON "opportunities" USING btree ("created_at");
  CREATE UNIQUE INDEX "enquiries_reference_idx" ON "enquiries" USING btree ("reference");
  CREATE INDEX "enquiries_organization_idx" ON "enquiries" USING btree ("organization_id");
  CREATE INDEX "enquiries_assignee_idx" ON "enquiries" USING btree ("assignee_id");
  CREATE INDEX "enquiries_priority_idx" ON "enquiries" USING btree ("priority");
  CREATE INDEX "enquiries_status_idx" ON "enquiries" USING btree ("status");
  CREATE INDEX "enquiries_updated_at_idx" ON "enquiries" USING btree ("updated_at");
  CREATE INDEX "enquiries_created_at_idx" ON "enquiries" USING btree ("created_at");
  CREATE UNIQUE INDEX "meeting_requests_reference_idx" ON "meeting_requests" USING btree ("reference");
  CREATE INDEX "meeting_requests_organization_idx" ON "meeting_requests" USING btree ("organization_id");
  CREATE INDEX "meeting_requests_assignee_idx" ON "meeting_requests" USING btree ("assignee_id");
  CREATE INDEX "meeting_requests_priority_idx" ON "meeting_requests" USING btree ("priority");
  CREATE INDEX "meeting_requests_status_idx" ON "meeting_requests" USING btree ("status");
  CREATE INDEX "meeting_requests_updated_at_idx" ON "meeting_requests" USING btree ("updated_at");
  CREATE INDEX "meeting_requests_created_at_idx" ON "meeting_requests" USING btree ("created_at");
  CREATE INDEX "client_projects_organization_idx" ON "client_projects" USING btree ("organization_id");
  CREATE INDEX "client_projects_status_idx" ON "client_projects" USING btree ("status");
  CREATE INDEX "client_projects_manager_idx" ON "client_projects" USING btree ("manager_id");
  CREATE INDEX "client_projects_updated_at_idx" ON "client_projects" USING btree ("updated_at");
  CREATE INDEX "client_projects_created_at_idx" ON "client_projects" USING btree ("created_at");
  CREATE INDEX "milestones_organization_idx" ON "milestones" USING btree ("organization_id");
  CREATE INDEX "milestones_project_idx" ON "milestones" USING btree ("project_id");
  CREATE INDEX "milestones_priority_idx" ON "milestones" USING btree ("priority");
  CREATE INDEX "milestones_status_idx" ON "milestones" USING btree ("status");
  CREATE INDEX "milestones_ticket_idx" ON "milestones" USING btree ("ticket_id");
  CREATE INDEX "milestones_document_idx" ON "milestones" USING btree ("document_id");
  CREATE INDEX "milestones_assignee_idx" ON "milestones" USING btree ("assignee_id");
  CREATE INDEX "milestones_updated_at_idx" ON "milestones" USING btree ("updated_at");
  CREATE INDEX "milestones_created_at_idx" ON "milestones" USING btree ("created_at");
  CREATE INDEX "project_updates_organization_idx" ON "project_updates" USING btree ("organization_id");
  CREATE INDEX "project_updates_project_idx" ON "project_updates" USING btree ("project_id");
  CREATE INDEX "project_updates_priority_idx" ON "project_updates" USING btree ("priority");
  CREATE INDEX "project_updates_status_idx" ON "project_updates" USING btree ("status");
  CREATE INDEX "project_updates_ticket_idx" ON "project_updates" USING btree ("ticket_id");
  CREATE INDEX "project_updates_document_idx" ON "project_updates" USING btree ("document_id");
  CREATE INDEX "project_updates_assignee_idx" ON "project_updates" USING btree ("assignee_id");
  CREATE INDEX "project_updates_updated_at_idx" ON "project_updates" USING btree ("updated_at");
  CREATE INDEX "project_updates_created_at_idx" ON "project_updates" USING btree ("created_at");
  CREATE INDEX "support_tickets_organization_idx" ON "support_tickets" USING btree ("organization_id");
  CREATE INDEX "support_tickets_project_idx" ON "support_tickets" USING btree ("project_id");
  CREATE INDEX "support_tickets_priority_idx" ON "support_tickets" USING btree ("priority");
  CREATE INDEX "support_tickets_status_idx" ON "support_tickets" USING btree ("status");
  CREATE INDEX "support_tickets_ticket_idx" ON "support_tickets" USING btree ("ticket_id");
  CREATE INDEX "support_tickets_document_idx" ON "support_tickets" USING btree ("document_id");
  CREATE INDEX "support_tickets_assignee_idx" ON "support_tickets" USING btree ("assignee_id");
  CREATE INDEX "support_tickets_updated_at_idx" ON "support_tickets" USING btree ("updated_at");
  CREATE INDEX "support_tickets_created_at_idx" ON "support_tickets" USING btree ("created_at");
  CREATE INDEX "support_messages_organization_idx" ON "support_messages" USING btree ("organization_id");
  CREATE INDEX "support_messages_project_idx" ON "support_messages" USING btree ("project_id");
  CREATE INDEX "support_messages_priority_idx" ON "support_messages" USING btree ("priority");
  CREATE INDEX "support_messages_status_idx" ON "support_messages" USING btree ("status");
  CREATE INDEX "support_messages_ticket_idx" ON "support_messages" USING btree ("ticket_id");
  CREATE INDEX "support_messages_document_idx" ON "support_messages" USING btree ("document_id");
  CREATE INDEX "support_messages_assignee_idx" ON "support_messages" USING btree ("assignee_id");
  CREATE INDEX "support_messages_updated_at_idx" ON "support_messages" USING btree ("updated_at");
  CREATE INDEX "support_messages_created_at_idx" ON "support_messages" USING btree ("created_at");
  CREATE INDEX "client_conversations_organization_idx" ON "client_conversations" USING btree ("organization_id");
  CREATE INDEX "client_conversations_project_idx" ON "client_conversations" USING btree ("project_id");
  CREATE INDEX "client_conversations_priority_idx" ON "client_conversations" USING btree ("priority");
  CREATE INDEX "client_conversations_status_idx" ON "client_conversations" USING btree ("status");
  CREATE INDEX "client_conversations_ticket_idx" ON "client_conversations" USING btree ("ticket_id");
  CREATE INDEX "client_conversations_document_idx" ON "client_conversations" USING btree ("document_id");
  CREATE INDEX "client_conversations_assignee_idx" ON "client_conversations" USING btree ("assignee_id");
  CREATE INDEX "client_conversations_updated_at_idx" ON "client_conversations" USING btree ("updated_at");
  CREATE INDEX "client_conversations_created_at_idx" ON "client_conversations" USING btree ("created_at");
  CREATE INDEX "invoice_records_organization_idx" ON "invoice_records" USING btree ("organization_id");
  CREATE INDEX "invoice_records_project_idx" ON "invoice_records" USING btree ("project_id");
  CREATE INDEX "invoice_records_priority_idx" ON "invoice_records" USING btree ("priority");
  CREATE INDEX "invoice_records_status_idx" ON "invoice_records" USING btree ("status");
  CREATE INDEX "invoice_records_ticket_idx" ON "invoice_records" USING btree ("ticket_id");
  CREATE INDEX "invoice_records_document_idx" ON "invoice_records" USING btree ("document_id");
  CREATE INDEX "invoice_records_assignee_idx" ON "invoice_records" USING btree ("assignee_id");
  CREATE INDEX "invoice_records_updated_at_idx" ON "invoice_records" USING btree ("updated_at");
  CREATE INDEX "invoice_records_created_at_idx" ON "invoice_records" USING btree ("created_at");
  CREATE INDEX "proposals_items_order_idx" ON "proposals_items" USING btree ("_order");
  CREATE INDEX "proposals_items_parent_id_idx" ON "proposals_items" USING btree ("_parent_id");
  CREATE INDEX "proposals_organization_idx" ON "proposals" USING btree ("organization_id");
  CREATE INDEX "proposals_lead_idx" ON "proposals" USING btree ("lead_id");
  CREATE UNIQUE INDEX "proposals_reference_idx" ON "proposals" USING btree ("reference");
  CREATE INDEX "proposals_status_idx" ON "proposals" USING btree ("status");
  CREATE INDEX "proposals_currency_idx" ON "proposals" USING btree ("currency");
  CREATE INDEX "proposals_updated_at_idx" ON "proposals" USING btree ("updated_at");
  CREATE INDEX "proposals_created_at_idx" ON "proposals" USING btree ("created_at");
  CREATE INDEX "_proposals_v_version_items_order_idx" ON "_proposals_v_version_items" USING btree ("_order");
  CREATE INDEX "_proposals_v_version_items_parent_id_idx" ON "_proposals_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_proposals_v_parent_idx" ON "_proposals_v" USING btree ("parent_id");
  CREATE INDEX "_proposals_v_version_version_organization_idx" ON "_proposals_v" USING btree ("version_organization_id");
  CREATE INDEX "_proposals_v_version_version_lead_idx" ON "_proposals_v" USING btree ("version_lead_id");
  CREATE INDEX "_proposals_v_version_version_reference_idx" ON "_proposals_v" USING btree ("version_reference");
  CREATE INDEX "_proposals_v_version_version_status_idx" ON "_proposals_v" USING btree ("version_status");
  CREATE INDEX "_proposals_v_version_version_currency_idx" ON "_proposals_v" USING btree ("version_currency");
  CREATE INDEX "_proposals_v_version_version_updated_at_idx" ON "_proposals_v" USING btree ("version_updated_at");
  CREATE INDEX "_proposals_v_version_version_created_at_idx" ON "_proposals_v" USING btree ("version_created_at");
  CREATE INDEX "_proposals_v_created_at_idx" ON "_proposals_v" USING btree ("created_at");
  CREATE INDEX "_proposals_v_updated_at_idx" ON "_proposals_v" USING btree ("updated_at");
  CREATE INDEX "quotations_items_order_idx" ON "quotations_items" USING btree ("_order");
  CREATE INDEX "quotations_items_parent_id_idx" ON "quotations_items" USING btree ("_parent_id");
  CREATE INDEX "quotations_organization_idx" ON "quotations" USING btree ("organization_id");
  CREATE INDEX "quotations_lead_idx" ON "quotations" USING btree ("lead_id");
  CREATE UNIQUE INDEX "quotations_reference_idx" ON "quotations" USING btree ("reference");
  CREATE INDEX "quotations_status_idx" ON "quotations" USING btree ("status");
  CREATE INDEX "quotations_currency_idx" ON "quotations" USING btree ("currency");
  CREATE INDEX "quotations_updated_at_idx" ON "quotations" USING btree ("updated_at");
  CREATE INDEX "quotations_created_at_idx" ON "quotations" USING btree ("created_at");
  CREATE INDEX "_quotations_v_version_items_order_idx" ON "_quotations_v_version_items" USING btree ("_order");
  CREATE INDEX "_quotations_v_version_items_parent_id_idx" ON "_quotations_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_quotations_v_parent_idx" ON "_quotations_v" USING btree ("parent_id");
  CREATE INDEX "_quotations_v_version_version_organization_idx" ON "_quotations_v" USING btree ("version_organization_id");
  CREATE INDEX "_quotations_v_version_version_lead_idx" ON "_quotations_v" USING btree ("version_lead_id");
  CREATE INDEX "_quotations_v_version_version_reference_idx" ON "_quotations_v" USING btree ("version_reference");
  CREATE INDEX "_quotations_v_version_version_status_idx" ON "_quotations_v" USING btree ("version_status");
  CREATE INDEX "_quotations_v_version_version_currency_idx" ON "_quotations_v" USING btree ("version_currency");
  CREATE INDEX "_quotations_v_version_version_updated_at_idx" ON "_quotations_v" USING btree ("version_updated_at");
  CREATE INDEX "_quotations_v_version_version_created_at_idx" ON "_quotations_v" USING btree ("version_created_at");
  CREATE INDEX "_quotations_v_created_at_idx" ON "_quotations_v" USING btree ("created_at");
  CREATE INDEX "_quotations_v_updated_at_idx" ON "_quotations_v" USING btree ("updated_at");
  CREATE INDEX "proposal_templates_items_order_idx" ON "proposal_templates_items" USING btree ("_order");
  CREATE INDEX "proposal_templates_items_parent_id_idx" ON "proposal_templates_items" USING btree ("_parent_id");
  CREATE INDEX "proposal_templates_lead_idx" ON "proposal_templates" USING btree ("lead_id");
  CREATE UNIQUE INDEX "proposal_templates_reference_idx" ON "proposal_templates" USING btree ("reference");
  CREATE INDEX "proposal_templates_status_idx" ON "proposal_templates" USING btree ("status");
  CREATE INDEX "proposal_templates_currency_idx" ON "proposal_templates" USING btree ("currency");
  CREATE INDEX "proposal_templates_updated_at_idx" ON "proposal_templates" USING btree ("updated_at");
  CREATE INDEX "proposal_templates_created_at_idx" ON "proposal_templates" USING btree ("created_at");
  CREATE INDEX "_proposal_templates_v_version_items_order_idx" ON "_proposal_templates_v_version_items" USING btree ("_order");
  CREATE INDEX "_proposal_templates_v_version_items_parent_id_idx" ON "_proposal_templates_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_proposal_templates_v_parent_idx" ON "_proposal_templates_v" USING btree ("parent_id");
  CREATE INDEX "_proposal_templates_v_version_version_lead_idx" ON "_proposal_templates_v" USING btree ("version_lead_id");
  CREATE INDEX "_proposal_templates_v_version_version_reference_idx" ON "_proposal_templates_v" USING btree ("version_reference");
  CREATE INDEX "_proposal_templates_v_version_version_status_idx" ON "_proposal_templates_v" USING btree ("version_status");
  CREATE INDEX "_proposal_templates_v_version_version_currency_idx" ON "_proposal_templates_v" USING btree ("version_currency");
  CREATE INDEX "_proposal_templates_v_version_version_updated_at_idx" ON "_proposal_templates_v" USING btree ("version_updated_at");
  CREATE INDEX "_proposal_templates_v_version_version_created_at_idx" ON "_proposal_templates_v" USING btree ("version_created_at");
  CREATE INDEX "_proposal_templates_v_created_at_idx" ON "_proposal_templates_v" USING btree ("created_at");
  CREATE INDEX "_proposal_templates_v_updated_at_idx" ON "_proposal_templates_v" USING btree ("updated_at");
  CREATE INDEX "job_openings_status_idx" ON "job_openings" USING btree ("status");
  CREATE INDEX "job_openings_updated_at_idx" ON "job_openings" USING btree ("updated_at");
  CREATE INDEX "job_openings_created_at_idx" ON "job_openings" USING btree ("created_at");
  CREATE INDEX "job_applications_job_idx" ON "job_applications" USING btree ("job_id");
  CREATE INDEX "job_applications_cv_idx" ON "job_applications" USING btree ("cv_id");
  CREATE INDEX "job_applications_status_idx" ON "job_applications" USING btree ("status");
  CREATE INDEX "job_applications_updated_at_idx" ON "job_applications" USING btree ("updated_at");
  CREATE INDEX "job_applications_created_at_idx" ON "job_applications" USING btree ("created_at");
  CREATE INDEX "interview_records_application_idx" ON "interview_records" USING btree ("application_id");
  CREATE INDEX "interview_records_updated_at_idx" ON "interview_records" USING btree ("updated_at");
  CREATE INDEX "interview_records_created_at_idx" ON "interview_records" USING btree ("created_at");
  CREATE INDEX "recruitment_notes_application_idx" ON "recruitment_notes" USING btree ("application_id");
  CREATE INDEX "recruitment_notes_updated_at_idx" ON "recruitment_notes" USING btree ("updated_at");
  CREATE INDEX "recruitment_notes_created_at_idx" ON "recruitment_notes" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "private_uploads_updated_at_idx" ON "private_uploads" USING btree ("updated_at");
  CREATE INDEX "private_uploads_created_at_idx" ON "private_uploads" USING btree ("created_at");
  CREATE UNIQUE INDEX "private_uploads_filename_idx" ON "private_uploads" USING btree ("filename");
  CREATE INDEX "applicant_documents_updated_at_idx" ON "applicant_documents" USING btree ("updated_at");
  CREATE INDEX "applicant_documents_created_at_idx" ON "applicant_documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "applicant_documents_filename_idx" ON "applicant_documents" USING btree ("filename");
  CREATE INDEX "client_documents_organization_idx" ON "client_documents" USING btree ("organization_id");
  CREATE INDEX "client_documents_updated_at_idx" ON "client_documents" USING btree ("updated_at");
  CREATE INDEX "client_documents_created_at_idx" ON "client_documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "client_documents_filename_idx" ON "client_documents" USING btree ("filename");
  CREATE INDEX "notifications_updated_at_idx" ON "notifications" USING btree ("updated_at");
  CREATE INDEX "notifications_created_at_idx" ON "notifications" USING btree ("created_at");
  CREATE INDEX "email_delivery_records_updated_at_idx" ON "email_delivery_records" USING btree ("updated_at");
  CREATE INDEX "email_delivery_records_created_at_idx" ON "email_delivery_records" USING btree ("created_at");
  CREATE INDEX "activity_records_updated_at_idx" ON "activity_records" USING btree ("updated_at");
  CREATE INDEX "activity_records_created_at_idx" ON "activity_records" USING btree ("created_at");
  CREATE INDEX "audit_events_updated_at_idx" ON "audit_events" USING btree ("updated_at");
  CREATE INDEX "audit_events_created_at_idx" ON "audit_events" USING btree ("created_at");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_admins_id_idx" ON "payload_locked_documents_rels" USING btree ("admins_id");
  CREATE INDEX "payload_locked_documents_rels_clients_id_idx" ON "payload_locked_documents_rels" USING btree ("clients_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_service_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("service_categories_id");
  CREATE INDEX "payload_locked_documents_rels_industries_id_idx" ON "payload_locked_documents_rels" USING btree ("industries_id");
  CREATE INDEX "payload_locked_documents_rels_solutions_id_idx" ON "payload_locked_documents_rels" USING btree ("solutions_id");
  CREATE INDEX "payload_locked_documents_rels_technologies_id_idx" ON "payload_locked_documents_rels" USING btree ("technologies_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_labs_id_idx" ON "payload_locked_documents_rels" USING btree ("labs_id");
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload_locked_documents_rels" USING btree ("team_members_id");
  CREATE INDEX "payload_locked_documents_rels_blog_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_posts_id");
  CREATE INDEX "payload_locked_documents_rels_authors_id_idx" ON "payload_locked_documents_rels" USING btree ("authors_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_pricing_plans_id_idx" ON "payload_locked_documents_rels" USING btree ("pricing_plans_id");
  CREATE INDEX "payload_locked_documents_rels_estimator_rules_id_idx" ON "payload_locked_documents_rels" USING btree ("estimator_rules_id");
  CREATE INDEX "payload_locked_documents_rels_navigation_items_id_idx" ON "payload_locked_documents_rels" USING btree ("navigation_items_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_legal_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("legal_documents_id");
  CREATE INDEX "payload_locked_documents_rels_assistant_rules_id_idx" ON "payload_locked_documents_rels" USING btree ("assistant_rules_id");
  CREATE INDEX "payload_locked_documents_rels_organizations_id_idx" ON "payload_locked_documents_rels" USING btree ("organizations_id");
  CREATE INDEX "payload_locked_documents_rels_business_contacts_id_idx" ON "payload_locked_documents_rels" USING btree ("business_contacts_id");
  CREATE INDEX "payload_locked_documents_rels_leads_id_idx" ON "payload_locked_documents_rels" USING btree ("leads_id");
  CREATE INDEX "payload_locked_documents_rels_opportunities_id_idx" ON "payload_locked_documents_rels" USING btree ("opportunities_id");
  CREATE INDEX "payload_locked_documents_rels_enquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("enquiries_id");
  CREATE INDEX "payload_locked_documents_rels_meeting_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("meeting_requests_id");
  CREATE INDEX "payload_locked_documents_rels_client_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("client_projects_id");
  CREATE INDEX "payload_locked_documents_rels_milestones_id_idx" ON "payload_locked_documents_rels" USING btree ("milestones_id");
  CREATE INDEX "payload_locked_documents_rels_project_updates_id_idx" ON "payload_locked_documents_rels" USING btree ("project_updates_id");
  CREATE INDEX "payload_locked_documents_rels_support_tickets_id_idx" ON "payload_locked_documents_rels" USING btree ("support_tickets_id");
  CREATE INDEX "payload_locked_documents_rels_support_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("support_messages_id");
  CREATE INDEX "payload_locked_documents_rels_client_conversations_id_idx" ON "payload_locked_documents_rels" USING btree ("client_conversations_id");
  CREATE INDEX "payload_locked_documents_rels_invoice_records_id_idx" ON "payload_locked_documents_rels" USING btree ("invoice_records_id");
  CREATE INDEX "payload_locked_documents_rels_proposals_id_idx" ON "payload_locked_documents_rels" USING btree ("proposals_id");
  CREATE INDEX "payload_locked_documents_rels_quotations_id_idx" ON "payload_locked_documents_rels" USING btree ("quotations_id");
  CREATE INDEX "payload_locked_documents_rels_proposal_templates_id_idx" ON "payload_locked_documents_rels" USING btree ("proposal_templates_id");
  CREATE INDEX "payload_locked_documents_rels_job_openings_id_idx" ON "payload_locked_documents_rels" USING btree ("job_openings_id");
  CREATE INDEX "payload_locked_documents_rels_job_applications_id_idx" ON "payload_locked_documents_rels" USING btree ("job_applications_id");
  CREATE INDEX "payload_locked_documents_rels_interview_records_id_idx" ON "payload_locked_documents_rels" USING btree ("interview_records_id");
  CREATE INDEX "payload_locked_documents_rels_recruitment_notes_id_idx" ON "payload_locked_documents_rels" USING btree ("recruitment_notes_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_private_uploads_id_idx" ON "payload_locked_documents_rels" USING btree ("private_uploads_id");
  CREATE INDEX "payload_locked_documents_rels_applicant_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("applicant_documents_id");
  CREATE INDEX "payload_locked_documents_rels_client_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("client_documents_id");
  CREATE INDEX "payload_locked_documents_rels_notifications_id_idx" ON "payload_locked_documents_rels" USING btree ("notifications_id");
  CREATE INDEX "payload_locked_documents_rels_email_delivery_records_id_idx" ON "payload_locked_documents_rels" USING btree ("email_delivery_records_id");
  CREATE INDEX "payload_locked_documents_rels_activity_records_id_idx" ON "payload_locked_documents_rels" USING btree ("activity_records_id");
  CREATE INDEX "payload_locked_documents_rels_audit_events_id_idx" ON "payload_locked_documents_rels" USING btree ("audit_events_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_admins_id_idx" ON "payload_preferences_rels" USING btree ("admins_id");
  CREATE INDEX "payload_preferences_rels_clients_id_idx" ON "payload_preferences_rels" USING btree ("clients_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "admins_sessions" CASCADE;
  DROP TABLE "admins" CASCADE;
  DROP TABLE "clients_sessions" CASCADE;
  DROP TABLE "clients" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_callout" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_process" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_callout" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_process" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "services_blocks_hero" CASCADE;
  DROP TABLE "services_blocks_callout" CASCADE;
  DROP TABLE "services_blocks_faq" CASCADE;
  DROP TABLE "services_blocks_process" CASCADE;
  DROP TABLE "services_blocks_cta" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "_services_v_blocks_hero" CASCADE;
  DROP TABLE "_services_v_blocks_callout" CASCADE;
  DROP TABLE "_services_v_blocks_faq" CASCADE;
  DROP TABLE "_services_v_blocks_process" CASCADE;
  DROP TABLE "_services_v_blocks_cta" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "service_categories_blocks_hero" CASCADE;
  DROP TABLE "service_categories_blocks_callout" CASCADE;
  DROP TABLE "service_categories_blocks_faq" CASCADE;
  DROP TABLE "service_categories_blocks_process" CASCADE;
  DROP TABLE "service_categories_blocks_cta" CASCADE;
  DROP TABLE "service_categories" CASCADE;
  DROP TABLE "_service_categories_v_blocks_hero" CASCADE;
  DROP TABLE "_service_categories_v_blocks_callout" CASCADE;
  DROP TABLE "_service_categories_v_blocks_faq" CASCADE;
  DROP TABLE "_service_categories_v_blocks_process" CASCADE;
  DROP TABLE "_service_categories_v_blocks_cta" CASCADE;
  DROP TABLE "_service_categories_v" CASCADE;
  DROP TABLE "industries_blocks_hero" CASCADE;
  DROP TABLE "industries_blocks_callout" CASCADE;
  DROP TABLE "industries_blocks_faq" CASCADE;
  DROP TABLE "industries_blocks_process" CASCADE;
  DROP TABLE "industries_blocks_cta" CASCADE;
  DROP TABLE "industries" CASCADE;
  DROP TABLE "_industries_v_blocks_hero" CASCADE;
  DROP TABLE "_industries_v_blocks_callout" CASCADE;
  DROP TABLE "_industries_v_blocks_faq" CASCADE;
  DROP TABLE "_industries_v_blocks_process" CASCADE;
  DROP TABLE "_industries_v_blocks_cta" CASCADE;
  DROP TABLE "_industries_v" CASCADE;
  DROP TABLE "solutions_blocks_hero" CASCADE;
  DROP TABLE "solutions_blocks_callout" CASCADE;
  DROP TABLE "solutions_blocks_faq" CASCADE;
  DROP TABLE "solutions_blocks_process" CASCADE;
  DROP TABLE "solutions_blocks_cta" CASCADE;
  DROP TABLE "solutions" CASCADE;
  DROP TABLE "_solutions_v_blocks_hero" CASCADE;
  DROP TABLE "_solutions_v_blocks_callout" CASCADE;
  DROP TABLE "_solutions_v_blocks_faq" CASCADE;
  DROP TABLE "_solutions_v_blocks_process" CASCADE;
  DROP TABLE "_solutions_v_blocks_cta" CASCADE;
  DROP TABLE "_solutions_v" CASCADE;
  DROP TABLE "technologies_blocks_hero" CASCADE;
  DROP TABLE "technologies_blocks_callout" CASCADE;
  DROP TABLE "technologies_blocks_faq" CASCADE;
  DROP TABLE "technologies_blocks_process" CASCADE;
  DROP TABLE "technologies_blocks_cta" CASCADE;
  DROP TABLE "technologies" CASCADE;
  DROP TABLE "_technologies_v_blocks_hero" CASCADE;
  DROP TABLE "_technologies_v_blocks_callout" CASCADE;
  DROP TABLE "_technologies_v_blocks_faq" CASCADE;
  DROP TABLE "_technologies_v_blocks_process" CASCADE;
  DROP TABLE "_technologies_v_blocks_cta" CASCADE;
  DROP TABLE "_technologies_v" CASCADE;
  DROP TABLE "projects_blocks_hero" CASCADE;
  DROP TABLE "projects_blocks_callout" CASCADE;
  DROP TABLE "projects_blocks_faq" CASCADE;
  DROP TABLE "projects_blocks_process" CASCADE;
  DROP TABLE "projects_blocks_cta" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "_projects_v_blocks_hero" CASCADE;
  DROP TABLE "_projects_v_blocks_callout" CASCADE;
  DROP TABLE "_projects_v_blocks_faq" CASCADE;
  DROP TABLE "_projects_v_blocks_process" CASCADE;
  DROP TABLE "_projects_v_blocks_cta" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "labs_blocks_hero" CASCADE;
  DROP TABLE "labs_blocks_callout" CASCADE;
  DROP TABLE "labs_blocks_faq" CASCADE;
  DROP TABLE "labs_blocks_process" CASCADE;
  DROP TABLE "labs_blocks_cta" CASCADE;
  DROP TABLE "labs" CASCADE;
  DROP TABLE "_labs_v_blocks_hero" CASCADE;
  DROP TABLE "_labs_v_blocks_callout" CASCADE;
  DROP TABLE "_labs_v_blocks_faq" CASCADE;
  DROP TABLE "_labs_v_blocks_process" CASCADE;
  DROP TABLE "_labs_v_blocks_cta" CASCADE;
  DROP TABLE "_labs_v" CASCADE;
  DROP TABLE "team_members_blocks_hero" CASCADE;
  DROP TABLE "team_members_blocks_callout" CASCADE;
  DROP TABLE "team_members_blocks_faq" CASCADE;
  DROP TABLE "team_members_blocks_process" CASCADE;
  DROP TABLE "team_members_blocks_cta" CASCADE;
  DROP TABLE "team_members" CASCADE;
  DROP TABLE "_team_members_v_blocks_hero" CASCADE;
  DROP TABLE "_team_members_v_blocks_callout" CASCADE;
  DROP TABLE "_team_members_v_blocks_faq" CASCADE;
  DROP TABLE "_team_members_v_blocks_process" CASCADE;
  DROP TABLE "_team_members_v_blocks_cta" CASCADE;
  DROP TABLE "_team_members_v" CASCADE;
  DROP TABLE "blog_posts_blocks_hero" CASCADE;
  DROP TABLE "blog_posts_blocks_callout" CASCADE;
  DROP TABLE "blog_posts_blocks_faq" CASCADE;
  DROP TABLE "blog_posts_blocks_process" CASCADE;
  DROP TABLE "blog_posts_blocks_cta" CASCADE;
  DROP TABLE "blog_posts" CASCADE;
  DROP TABLE "_blog_posts_v_blocks_hero" CASCADE;
  DROP TABLE "_blog_posts_v_blocks_callout" CASCADE;
  DROP TABLE "_blog_posts_v_blocks_faq" CASCADE;
  DROP TABLE "_blog_posts_v_blocks_process" CASCADE;
  DROP TABLE "_blog_posts_v_blocks_cta" CASCADE;
  DROP TABLE "_blog_posts_v" CASCADE;
  DROP TABLE "authors_blocks_hero" CASCADE;
  DROP TABLE "authors_blocks_callout" CASCADE;
  DROP TABLE "authors_blocks_faq" CASCADE;
  DROP TABLE "authors_blocks_process" CASCADE;
  DROP TABLE "authors_blocks_cta" CASCADE;
  DROP TABLE "authors" CASCADE;
  DROP TABLE "_authors_v_blocks_hero" CASCADE;
  DROP TABLE "_authors_v_blocks_callout" CASCADE;
  DROP TABLE "_authors_v_blocks_faq" CASCADE;
  DROP TABLE "_authors_v_blocks_process" CASCADE;
  DROP TABLE "_authors_v_blocks_cta" CASCADE;
  DROP TABLE "_authors_v" CASCADE;
  DROP TABLE "categories_blocks_hero" CASCADE;
  DROP TABLE "categories_blocks_callout" CASCADE;
  DROP TABLE "categories_blocks_faq" CASCADE;
  DROP TABLE "categories_blocks_process" CASCADE;
  DROP TABLE "categories_blocks_cta" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "_categories_v_blocks_hero" CASCADE;
  DROP TABLE "_categories_v_blocks_callout" CASCADE;
  DROP TABLE "_categories_v_blocks_faq" CASCADE;
  DROP TABLE "_categories_v_blocks_process" CASCADE;
  DROP TABLE "_categories_v_blocks_cta" CASCADE;
  DROP TABLE "_categories_v" CASCADE;
  DROP TABLE "tags_blocks_hero" CASCADE;
  DROP TABLE "tags_blocks_callout" CASCADE;
  DROP TABLE "tags_blocks_faq" CASCADE;
  DROP TABLE "tags_blocks_process" CASCADE;
  DROP TABLE "tags_blocks_cta" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "_tags_v_blocks_hero" CASCADE;
  DROP TABLE "_tags_v_blocks_callout" CASCADE;
  DROP TABLE "_tags_v_blocks_faq" CASCADE;
  DROP TABLE "_tags_v_blocks_process" CASCADE;
  DROP TABLE "_tags_v_blocks_cta" CASCADE;
  DROP TABLE "_tags_v" CASCADE;
  DROP TABLE "faqs_blocks_hero" CASCADE;
  DROP TABLE "faqs_blocks_callout" CASCADE;
  DROP TABLE "faqs_blocks_faq" CASCADE;
  DROP TABLE "faqs_blocks_process" CASCADE;
  DROP TABLE "faqs_blocks_cta" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "_faqs_v_blocks_hero" CASCADE;
  DROP TABLE "_faqs_v_blocks_callout" CASCADE;
  DROP TABLE "_faqs_v_blocks_faq" CASCADE;
  DROP TABLE "_faqs_v_blocks_process" CASCADE;
  DROP TABLE "_faqs_v_blocks_cta" CASCADE;
  DROP TABLE "_faqs_v" CASCADE;
  DROP TABLE "pricing_plans_blocks_hero" CASCADE;
  DROP TABLE "pricing_plans_blocks_callout" CASCADE;
  DROP TABLE "pricing_plans_blocks_faq" CASCADE;
  DROP TABLE "pricing_plans_blocks_process" CASCADE;
  DROP TABLE "pricing_plans_blocks_cta" CASCADE;
  DROP TABLE "pricing_plans" CASCADE;
  DROP TABLE "_pricing_plans_v_blocks_hero" CASCADE;
  DROP TABLE "_pricing_plans_v_blocks_callout" CASCADE;
  DROP TABLE "_pricing_plans_v_blocks_faq" CASCADE;
  DROP TABLE "_pricing_plans_v_blocks_process" CASCADE;
  DROP TABLE "_pricing_plans_v_blocks_cta" CASCADE;
  DROP TABLE "_pricing_plans_v" CASCADE;
  DROP TABLE "estimator_rules_blocks_hero" CASCADE;
  DROP TABLE "estimator_rules_blocks_callout" CASCADE;
  DROP TABLE "estimator_rules_blocks_faq" CASCADE;
  DROP TABLE "estimator_rules_blocks_process" CASCADE;
  DROP TABLE "estimator_rules_blocks_cta" CASCADE;
  DROP TABLE "estimator_rules" CASCADE;
  DROP TABLE "_estimator_rules_v_blocks_hero" CASCADE;
  DROP TABLE "_estimator_rules_v_blocks_callout" CASCADE;
  DROP TABLE "_estimator_rules_v_blocks_faq" CASCADE;
  DROP TABLE "_estimator_rules_v_blocks_process" CASCADE;
  DROP TABLE "_estimator_rules_v_blocks_cta" CASCADE;
  DROP TABLE "_estimator_rules_v" CASCADE;
  DROP TABLE "navigation_items_blocks_hero" CASCADE;
  DROP TABLE "navigation_items_blocks_callout" CASCADE;
  DROP TABLE "navigation_items_blocks_faq" CASCADE;
  DROP TABLE "navigation_items_blocks_process" CASCADE;
  DROP TABLE "navigation_items_blocks_cta" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "_navigation_items_v_blocks_hero" CASCADE;
  DROP TABLE "_navigation_items_v_blocks_callout" CASCADE;
  DROP TABLE "_navigation_items_v_blocks_faq" CASCADE;
  DROP TABLE "_navigation_items_v_blocks_process" CASCADE;
  DROP TABLE "_navigation_items_v_blocks_cta" CASCADE;
  DROP TABLE "_navigation_items_v" CASCADE;
  DROP TABLE "redirects_blocks_hero" CASCADE;
  DROP TABLE "redirects_blocks_callout" CASCADE;
  DROP TABLE "redirects_blocks_faq" CASCADE;
  DROP TABLE "redirects_blocks_process" CASCADE;
  DROP TABLE "redirects_blocks_cta" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "_redirects_v_blocks_hero" CASCADE;
  DROP TABLE "_redirects_v_blocks_callout" CASCADE;
  DROP TABLE "_redirects_v_blocks_faq" CASCADE;
  DROP TABLE "_redirects_v_blocks_process" CASCADE;
  DROP TABLE "_redirects_v_blocks_cta" CASCADE;
  DROP TABLE "_redirects_v" CASCADE;
  DROP TABLE "legal_documents_blocks_hero" CASCADE;
  DROP TABLE "legal_documents_blocks_callout" CASCADE;
  DROP TABLE "legal_documents_blocks_faq" CASCADE;
  DROP TABLE "legal_documents_blocks_process" CASCADE;
  DROP TABLE "legal_documents_blocks_cta" CASCADE;
  DROP TABLE "legal_documents" CASCADE;
  DROP TABLE "_legal_documents_v_blocks_hero" CASCADE;
  DROP TABLE "_legal_documents_v_blocks_callout" CASCADE;
  DROP TABLE "_legal_documents_v_blocks_faq" CASCADE;
  DROP TABLE "_legal_documents_v_blocks_process" CASCADE;
  DROP TABLE "_legal_documents_v_blocks_cta" CASCADE;
  DROP TABLE "_legal_documents_v" CASCADE;
  DROP TABLE "assistant_rules_blocks_hero" CASCADE;
  DROP TABLE "assistant_rules_blocks_callout" CASCADE;
  DROP TABLE "assistant_rules_blocks_faq" CASCADE;
  DROP TABLE "assistant_rules_blocks_process" CASCADE;
  DROP TABLE "assistant_rules_blocks_cta" CASCADE;
  DROP TABLE "assistant_rules" CASCADE;
  DROP TABLE "_assistant_rules_v_blocks_hero" CASCADE;
  DROP TABLE "_assistant_rules_v_blocks_callout" CASCADE;
  DROP TABLE "_assistant_rules_v_blocks_faq" CASCADE;
  DROP TABLE "_assistant_rules_v_blocks_process" CASCADE;
  DROP TABLE "_assistant_rules_v_blocks_cta" CASCADE;
  DROP TABLE "_assistant_rules_v" CASCADE;
  DROP TABLE "organizations" CASCADE;
  DROP TABLE "business_contacts" CASCADE;
  DROP TABLE "leads" CASCADE;
  DROP TABLE "opportunities" CASCADE;
  DROP TABLE "enquiries" CASCADE;
  DROP TABLE "meeting_requests" CASCADE;
  DROP TABLE "client_projects" CASCADE;
  DROP TABLE "milestones" CASCADE;
  DROP TABLE "project_updates" CASCADE;
  DROP TABLE "support_tickets" CASCADE;
  DROP TABLE "support_messages" CASCADE;
  DROP TABLE "client_conversations" CASCADE;
  DROP TABLE "invoice_records" CASCADE;
  DROP TABLE "proposals_items" CASCADE;
  DROP TABLE "proposals" CASCADE;
  DROP TABLE "_proposals_v_version_items" CASCADE;
  DROP TABLE "_proposals_v" CASCADE;
  DROP TABLE "quotations_items" CASCADE;
  DROP TABLE "quotations" CASCADE;
  DROP TABLE "_quotations_v_version_items" CASCADE;
  DROP TABLE "_quotations_v" CASCADE;
  DROP TABLE "proposal_templates_items" CASCADE;
  DROP TABLE "proposal_templates" CASCADE;
  DROP TABLE "_proposal_templates_v_version_items" CASCADE;
  DROP TABLE "_proposal_templates_v" CASCADE;
  DROP TABLE "job_openings" CASCADE;
  DROP TABLE "job_applications" CASCADE;
  DROP TABLE "interview_records" CASCADE;
  DROP TABLE "recruitment_notes" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "private_uploads" CASCADE;
  DROP TABLE "applicant_documents" CASCADE;
  DROP TABLE "client_documents" CASCADE;
  DROP TABLE "notifications" CASCADE;
  DROP TABLE "email_delivery_records" CASCADE;
  DROP TABLE "activity_records" CASCADE;
  DROP TABLE "audit_events" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "experience" CASCADE;
  DROP TYPE "public"."enum_admins_role";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum_service_categories_status";
  DROP TYPE "public"."enum__service_categories_v_version_status";
  DROP TYPE "public"."enum_industries_status";
  DROP TYPE "public"."enum__industries_v_version_status";
  DROP TYPE "public"."enum_solutions_status";
  DROP TYPE "public"."enum__solutions_v_version_status";
  DROP TYPE "public"."enum_technologies_status";
  DROP TYPE "public"."enum__technologies_v_version_status";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_labs_status";
  DROP TYPE "public"."enum__labs_v_version_status";
  DROP TYPE "public"."enum_team_members_status";
  DROP TYPE "public"."enum__team_members_v_version_status";
  DROP TYPE "public"."enum_blog_posts_status";
  DROP TYPE "public"."enum__blog_posts_v_version_status";
  DROP TYPE "public"."enum_authors_status";
  DROP TYPE "public"."enum__authors_v_version_status";
  DROP TYPE "public"."enum_categories_status";
  DROP TYPE "public"."enum__categories_v_version_status";
  DROP TYPE "public"."enum_tags_status";
  DROP TYPE "public"."enum__tags_v_version_status";
  DROP TYPE "public"."enum_faqs_status";
  DROP TYPE "public"."enum__faqs_v_version_status";
  DROP TYPE "public"."enum_pricing_plans_status";
  DROP TYPE "public"."enum__pricing_plans_v_version_status";
  DROP TYPE "public"."enum_estimator_rules_status";
  DROP TYPE "public"."enum__estimator_rules_v_version_status";
  DROP TYPE "public"."enum_navigation_items_status";
  DROP TYPE "public"."enum__navigation_items_v_version_status";
  DROP TYPE "public"."enum_redirects_status";
  DROP TYPE "public"."enum__redirects_v_version_status";
  DROP TYPE "public"."enum_legal_documents_status";
  DROP TYPE "public"."enum__legal_documents_v_version_status";
  DROP TYPE "public"."enum_assistant_rules_status";
  DROP TYPE "public"."enum__assistant_rules_v_version_status";
  DROP TYPE "public"."enum_leads_priority";
  DROP TYPE "public"."enum_leads_status";
  DROP TYPE "public"."enum_opportunities_priority";
  DROP TYPE "public"."enum_opportunities_status";
  DROP TYPE "public"."enum_enquiries_priority";
  DROP TYPE "public"."enum_enquiries_status";
  DROP TYPE "public"."enum_meeting_requests_priority";
  DROP TYPE "public"."enum_meeting_requests_status";
  DROP TYPE "public"."enum_client_projects_status";
  DROP TYPE "public"."enum_milestones_priority";
  DROP TYPE "public"."enum_milestones_status";
  DROP TYPE "public"."enum_project_updates_priority";
  DROP TYPE "public"."enum_project_updates_status";
  DROP TYPE "public"."enum_support_tickets_priority";
  DROP TYPE "public"."enum_support_tickets_status";
  DROP TYPE "public"."enum_support_messages_priority";
  DROP TYPE "public"."enum_support_messages_status";
  DROP TYPE "public"."enum_client_conversations_priority";
  DROP TYPE "public"."enum_client_conversations_status";
  DROP TYPE "public"."enum_invoice_records_priority";
  DROP TYPE "public"."enum_invoice_records_status";
  DROP TYPE "public"."enum_proposals_status";
  DROP TYPE "public"."enum_proposals_currency";
  DROP TYPE "public"."enum__proposals_v_version_status";
  DROP TYPE "public"."enum__proposals_v_version_currency";
  DROP TYPE "public"."enum_quotations_status";
  DROP TYPE "public"."enum_quotations_currency";
  DROP TYPE "public"."enum__quotations_v_version_status";
  DROP TYPE "public"."enum__quotations_v_version_currency";
  DROP TYPE "public"."enum_proposal_templates_status";
  DROP TYPE "public"."enum_proposal_templates_currency";
  DROP TYPE "public"."enum__proposal_templates_v_version_status";
  DROP TYPE "public"."enum__proposal_templates_v_version_currency";
  DROP TYPE "public"."enum_job_openings_status";
  DROP TYPE "public"."enum_job_applications_status";`)
}
