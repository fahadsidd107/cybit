import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "technologies" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "_technologies_v" ADD COLUMN "version_hidden" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "technologies" DROP COLUMN "hidden";
  ALTER TABLE "_technologies_v" DROP COLUMN "version_hidden";`)
}
