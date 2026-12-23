import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";
import sharp from "sharp";
import { getPayload } from "payload";
import config from "../payload.config";

const base = "http://127.0.0.1:3117";
assert(
  process.env.SITE_URL === base &&
    process.env.DATABASE_URL?.endsWith("@127.0.0.1:55438/cybit"),
  "Use local preview only",
);
const contract = await readFile("CYBIT_MASTER_PROMPT.md", "utf8");
const names = contract.match(/CMS collections: ([^.]+)\./)?.[1];
assert(names);
const expected = names
  .split(/[,;] /)
  .map((name) =>
    name === "Admin Users"
      ? "admins"
      : name === "Client Users"
        ? "clients"
        : name.toLowerCase().replaceAll(" ", "-"),
  );
assert.equal(new Set(expected).size, 51);
const db = await getPayload({ config });
const created = new Map<string, number | string>();
const uid = randomUUID(),
  email = uid + "@example.invalid",
  password = randomUUID();
const pdf = await PDFDocument.create();
pdf.addPage();
const bytes = Buffer.from(await pdf.save());
const png = await sharp({
  create: { width: 8, height: 8, channels: 3, background: "#000" },
})
  .png()
  .toBuffer();
const groups = new Map<string, number>();
try {
  for (const slug of expected) {
    const cfg = db.collections[slug]?.config;
    assert(cfg, slug);
    const group = cfg.admin.group;
    assert(typeof group === "string", slug);
    groups.set(group, (groups.get(group) || 0) + 1);
    for (const col of cfg.admin.defaultColumns || [])
      assert(
        cfg.flattenedFields.some((f) => f.name === col),
        slug + "." + col,
      );
  }
  console.log("Contract and columns", Object.fromEntries(groups));
  const admin = await db.create({
    collection: "admins",
    context: { trustedBootstrap: true },
    data: { email, password, role: "Super Admin" },
  });
  created.set("admins", admin.id);
  const { token, user } = await db.login({
    collection: "admins",
    data: { email, password },
  });
  assert(token && user);
  const auth = {
    user: { ...user, collection: "admins" },
    overrideAccess: false,
  } as const;
  const order = new Set([
    "organizations",
    "job-openings",
    "applicant-documents",
    "job-applications",
    ...expected,
  ]);
  for (const collection of order) {
    if (collection === "admins") continue;
    const cfg = db.collections[collection].config;
    const data: Record<string, unknown> = {};
    const has = (name: string) =>
      cfg.flattenedFields.some((f) => f.name === name);
    if (has("title")) data.title = "Collection check " + uid;
    if (has("slug")) Object.assign(data, { slug: uid, _status: "draft" });
    if (has("organization")) data.organization = created.get("organizations");
    if (has("email")) data.email = email;
    if (has("reference")) data.reference = uid;
    if (has("items"))
      data.items = [{ label: "Sample", quantity: 1, unitMinor: 100 }];
    if (collection === "clients") Object.assign(data, { name: "QA", password });
    if (collection === "job-applications")
      Object.assign(data, {
        job: created.get("job-openings"),
        cv: created.get("applicant-documents"),
      });
    if (has("application")) data.application = created.get("job-applications");
    const media = collection === "media";
    if (media) data.alt = "Local test";
    const body = media ? png : bytes;
    const file = cfg.upload
      ? {
          data: body,
          name: randomUUID() + (media ? ".png" : ".pdf"),
          mimetype: media ? "image/png" : "application/pdf",
          size: body.length,
        }
      : undefined;
    const doc = await db.create({ ...auth, collection, data, file });
    created.set(collection, doc.id);
    const key = has("title")
      ? "title"
      : media
        ? "alt"
        : collection === "clients"
          ? "name"
          : null;
    if (key)
      await db.update({
        ...auth,
        collection,
        id: doc.id,
        data: { [key]: "Updated " + uid },
      });
    const saved = await db.findByID({
      ...auth,
      collection,
      id: doc.id,
      depth: 0,
    });
    if (key) assert.equal(saved[key], "Updated " + uid, collection);
    if (file) assert.equal(saved.filesize, file.size);
    if (has("slug")) assert.equal(saved._status, "draft");
    if (!media) {
      const result = await db
        .find({
          collection,
          overrideAccess: false,
          where: { id: { equals: doc.id } },
        })
        .catch((e: unknown) => {
          assert.equal((e as { status: number }).status, 403, collection);
          return null;
        });
      assert.equal(result?.totalDocs ?? 0, 0, collection);
    }
    console.log("OK", collection);
  }
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 870 } });
      await page
        .context()
        .addCookies([
          { url: base, name: "payload-token", value: token, httpOnly: true },
        ]);
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      for (const slug of expected) {
        const r = await page.goto(base + "/admin/collections/" + slug);
        assert.equal(r?.status(), 200);
        await page
          .locator(
            'a[href$="/collections/' + slug + "/" + created.get(slug) + '"]',
          )
          .first()
          .waitFor({ timeout: 8000 });
        console.log(width, slug);
        if (slug === "organizations")
          await page.screenshot({
            path: "/tmp/cybit-studio-" + width + ".png",
          });
        assert.equal(await page.locator("[data-circuit]").count(), 0);
      }
      assert.deepEqual(errors, []);
      console.log(width, "Studio groups passed");
      await page.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  const errors = [];
  for (const [collection, id] of [...created].reverse()) {
    try {
      await db.delete({ collection, id, overrideAccess: true });
    } catch (e) {
      errors.push({ collection, id });
    }
  }
  await db.destroy();
  assert.deepEqual(errors, []);
  console.log("Cleaned", created.size, "fixtures");
}
