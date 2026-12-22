import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createLocalReq, getPayload } from "payload";
import { PDFDocument } from "pdf-lib";
import { chromium } from "playwright";
import config from "../payload.config";
const base = "http://127.0.0.1:3117";
assert(
  process.env.DATABASE_URL?.endsWith("@127.0.0.1:55438/cybit") &&
    process.env.SITE_URL === base,
);
const p = await getPayload({ config });
const cleanup: Array<() => Promise<unknown>> = [];
const pdf = await PDFDocument.create();
pdf.addPage();
const data = Buffer.from(await pdf.save());
async function create(
  collection: string,
  fields: Record<string, unknown>,
  upload = false,
) {
  const doc = await p.create({
    collection,
    data: fields,
    context: { trustedBootstrap: true },
    overrideAccess: true,
    file: upload
      ? {
          data,
          name: randomUUID() + ".pdf",
          size: data.length,
          mimetype: "application/pdf",
        }
      : undefined,
  });
  cleanup.unshift(() =>
    p.delete({ collection, id: doc.id, overrideAccess: true }),
  );
  return doc;
}
async function account(role: string, organization?: number) {
  const collection = organization ? "clients" : "admins";
  const email = randomUUID() + "@example.invalid",
    password = randomUUID();
  await create(collection, {
    email,
    password,
    ...(organization ? { organization, name: "QA" } : { role }),
  });
  const { token, user } = await p.login({
    collection,
    data: { email, password },
  });
  assert(token && user);
  return { token, user: { ...user, collection } };
}
const browser = await chromium.launch({ channel: "chrome" });
try {
  const a = await create("organizations", { title: randomUUID() }),
    b = await create("organizations", { title: randomUUID() });
  const shared = await create(
    "client-documents",
    { organization: a.id, shared: true },
    true,
  );
  const hidden = await create(
    "client-documents",
    { organization: a.id, shared: false },
    true,
  );
  const other = await create(
    "client-documents",
    { organization: b.id, shared: true },
    true,
  );
  const files = [
    ["client-documents", shared, "Project Manager"],
    [
      "applicant-documents",
      await create("applicant-documents", {}, true),
      "Recruitment Manager",
    ],
    [
      "private-uploads",
      await create("private-uploads", {}, true),
      "Business Development",
    ],
  ] as const;
  const client = await account("Client", Number(a.id));
  const portal = "/files/documents/";
  async function get(path: string, token?: string) {
    return fetch(base + path, {
      redirect: "manual",
      headers: {
        origin: base,
        ...(token ? { cookie: "payload-token=" + token } : {}),
      },
    });
  }
  for (const role of [
    "Anonymous",
    "Client",
    "Viewer",
    "Developer",
    "Content Manager",
    "Editor",
    "Project Manager",
    "Recruitment Manager",
    "Business Development",
    "Super Admin",
  ]) {
    const actor =
      role === "Anonymous"
        ? undefined
        : role === "Client"
          ? client
          : await account(role);
    const req = await createLocalReq({ user: actor?.user }, p);
    const permissions: Record<string, string[]> = {
      admins: [],
      clients: [],
      pages: ["Content Manager", "Editor"],
      leads: ["Business Development"],
      "job-applications": ["Recruitment Manager"],
      "client-projects": ["Project Manager"],
      organizations: ["Project Manager", "Business Development"],
      "audit-events": [],
    };
    for (const [collection, , owner] of files)
      permissions[collection] = [owner];
    for (const [collection, owners] of Object.entries(permissions)) {
      for (const action of ["create", "update", "delete"] as const) {
        const permitted =
          role === "Super Admin" ||
          (action !== "delete" && owners.includes(role));
        assert.equal(
          await p.collections[collection].config.access[action]({ req }),
          permitted,
          role + " " + action + " " + collection,
        );
      }
    }
    const write = p.update({
      collection: "client-documents",
      id: hidden.id,
      overrideAccess: false,
      user: actor?.user,
      data: { category: "QA" },
    });
    if (role === "Super Admin" || role === "Project Manager") await write;
    else await assert.rejects(write, (e: any) => [403, 404].includes(e.status));
    for (const [collection, file, owner] of files) {
      const expected = role === owner || role === "Super Admin";
      const res = await get(
        "/api/" + collection + "/file/" + file.filename,
        actor?.token,
      );
      assert(
        expected ? res.status === 200 : [401, 403, 404].includes(res.status),
        role + " " + collection + " HTTP " + res.status,
      );
      if (expected)
        assert.deepEqual(Buffer.from(await res.arrayBuffer()), data);
      const read = p.findByID({
        collection,
        id: file.id,
        user: actor?.user,
        overrideAccess: false,
      });
      if (expected) assert.equal((await read).id, file.id);
      else
        await assert.rejects(read, (e: any) => [403, 404].includes(e.status));
    }
    for (const [collection, owners] of Object.entries({
      leads: ["Business Development"],
      "client-projects": ["Project Manager"],
      "job-applications": ["Recruitment Manager"],
      admins: [],
      clients: [],
    }) as [string, string[]][]) {
      const read = p.find({
        collection,
        user: actor?.user,
        overrideAccess: false,
        limit: 1,
        depth: 0,
        where: { id: { equals: -1 } },
      });
      if (role === "Super Admin" || owners.includes(role)) await read;
      else await assert.rejects(read, (e: any) => e.status === 403);
    }
    if (role !== "Client")
      assert.equal(
        (await get(portal + shared.id, actor?.token)).status,
        307,
        role,
      );
    console.log(role, "passed");
  }
  for (const file of [hidden, other])
    assert.equal((await get(portal + file.id, client.token)).status, 404);
  const download = await get(portal + shared.id, client.token);
  assert.equal(download.status, 200);
  assert.match(download.headers.get("cache-control") || "", /no-store/);
  assert.deepEqual(Buffer.from(await download.arrayBuffer()), data);
  for (const width of [1280, 375]) {
    const page = await browser.newPage({ viewport: { width, height: 820 } });
    await page
      .context()
      .addCookies([
        {
          url: base,
          name: "payload-token",
          value: client.token,
          httpOnly: true,
        },
      ]);
    await page.goto(base + "/portal/documents");
    await page.getByText("Download PDF").waitFor({ timeout: 8000 });
    assert.equal(await page.locator("article").count(), 1);
    assert.equal(
      await page.getByText("Download PDF").getAttribute("href"),
      portal + shared.id,
    );
    for (const file of [hidden, other])
      assert(!(await page.content()).includes(file.filename));
    await page.screenshot({ path: "/tmp/cybit-access-" + width + ".png" });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow " + width,
    );
    await page.close();
  }
  await p.update({
    collection: "client-documents",
    id: shared.id,
    data: { shared: false },
    overrideAccess: true,
  });
  assert.equal((await get(portal + shared.id, client.token)).status, 404);
  console.log(
    "Shared PDF, tenant isolation, desktop/mobile and revocation passed",
  );
} finally {
  await browser.close();
  const failures = [];
  for (const remove of cleanup)
    try {
      await remove();
    } catch (e) {
      failures.push(e);
    }
  await p.destroy();
  assert.equal(failures.length, 0, "Check fixture cleanup");
  console.log("Fixtures removed");
}
