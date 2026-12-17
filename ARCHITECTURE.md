# Architecture

Next App Router has three layout groups. Public content uses Payload Local API through lib/db.ts. Studio mounts Payload views and REST under /admin and /api. Portal renders only allowlisted fields from lib/tenant.ts. Requests originating from the browser cannot select a collection or replace an organization filter. The service layer uses elevated reads only after tenant scoping or public projection. Concept Lab state belongs to the browser session.

PostgreSQL schema history is in migrations. Payload push is disabled. Media and private PDFs are separate on disk. Public forms use server actions and Zod. Quote totals operate on integer minor units with BigInt arithmetic. Authentication uses Payload collections admins and clients. Production storage and delivery infrastructure remain open.
