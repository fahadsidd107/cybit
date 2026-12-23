import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
  readdirSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
const root = ".demo-build",
  site = "app/(public)/";
rmSync(root, { recursive: true, force: true });
const copy = (p) => cpSync(p, root + "/" + p, { recursive: true });
const read = (p) => readFileSync(p, "utf8");
const put = (p, data) => {
  mkdirSync(resolve(root, p, ".."), { recursive: true });
  writeFileSync(root + "/" + p, data);
};
for (const p of [
  "postcss.config.mjs",
  "lib/site-values.ts",
  "app/icon.svg",
  "app/apple-icon.png",
  "public/brand",
  "public/technology",
  "public/lab-previews",
  "components/Core.module.css",
  "components/Board.tsx",
  "components/Core.tsx",
  "components/CoreScene.tsx",
])
  copy(p);
for (const p of [
  "labs",
  "page.tsx",
  "layout.tsx",
  "public.css",
  "shared.tsx",
  "shell.tsx",
  "catalogue.ts",
  "tools.tsx",
  "technology.tsx",
  "not-found.tsx",
  "[...path]/page.tsx",
])
  copy(site + p);
put(
  "package.json",
  JSON.stringify({ name: "cybit-demo", private: true, type: "module" }),
);
put("tsconfig.json", read("tsconfig.json"));
put(
  "next.config.mjs",
  'export default {output:"export",trailingSlash:true,images:{unoptimized:true},experimental:{cpus:2}}',
);
put("public/robots.txt", "User-agent: *\nDisallow: /\n");
put(
  "lib/db.ts",
  `import {siteValues} from "./site-values";export async function settings(){return {...siteValues(),headline:"",intro:"",speed:48,radius:210,greeting:"Explore this fictional demo.",sound:true,reverse:false}}
export async function content(_collection:string):Promise<Array<{hidden:boolean,logoURL:string,title:string,slug:string,description:string}>>{return []}`,
);
const edit = (file, regex, replacement) => {
  const path = site + file,
    original = read(root + "/" + path);
  if (!regex.test(original))
    throw Error("Review demo override in " + path + " " + regex);
  put(path, original.replace(regex, replacement));
};
edit(
  "layout.tsx",
  /metadataBase:[\s\S]*?title: \{/,
  "robots:{index:false,follow:false}, title: {",
);
edit("layout.tsx", /<script[\s\S]*?\/>/, "");
edit("layout.tsx", /<Logo [^>]+>/, "<Logo /><small>Interactive demo</small>");
edit(
  "layout.tsx",
  /\{\/\* Public contacts \*\/\}[\s\S]*?\{\/\* End contacts \*\/\}/,
  "",
);
edit("layout.tsx", /, "Portal"/, "");
edit("shell.tsx", /"portal",/, "");
edit(
  "shared.tsx",
  /export async function Founder\(\).*$/m,
  'export function Founder(){return <div><h2>Inside the studio</h2><p>Explore fictional product designs, from restaurant ordering to fleet planning.</p><Link className="more" href="/labs">Visit Labs ↗</Link></div>}',
);
edit("page.tsx", />Founder</, ">Product concepts<");
edit("catalogue.ts", /Our founder/, "Studio concept");
edit(
  "shell.tsx",
  /Send a brief or request a meeting. A meeting needs confirmation./,
  "Explore a sample enquiry. No messages or reservations are sent.",
);
edit(
  "shell.tsx",
  /before requesting a formal proposal/,
  "with fictional amounts",
);
edit("shell.tsx", /Talk to CYBIT/, "Sample enquiry");
edit(
  "shared.tsx",
  /Let’s build something that matters./,
  "Try a sample project brief",
);
edit("page.tsx", /Explore pricing/, "Sample pricing");
const path = "[...path]/page.tsx";
edit(
  path,
  /pricing:'.*$/m,
  "pricing:'Fictional USD examples for testing the estimator. No services are offered for sale.',",
);
edit(path, /,alternates:.*?\.href\}/, "");
edit(
  path,
  /status:'.*\n'privacy-policy':.*/,
  `status:'Local simulations only. Client access is disabled.',
'privacy-policy':'No submissions are collected. Preferences and simulations stay in the browser. The hosting provider may process access logs.',`,
);
put(
  site + path,
  read(root + "/" + site + path) +
    `
export function generateStaticParams(){
 return [...Object.keys(sections).map(key=>({path:[key]})), ...Object.entries(catalogues).flatMap(([key,rows])=>rows.map(row=>({path:[key,row.slug]})))]
}`,
);
for (const [route, title, example] of [
  [
    "contact",
    "Sample enquiry",
    "A fictional cafe wants to explore online ordering.",
  ],
  [
    "start-project",
    "Sample quote request",
    "A bookstore needs a catalogue and cart. No quotation will be issued.",
  ],
  [
    "careers",
    "Sample application",
    "Product designer · Fictional candidate · No CV required.",
  ],
  [
    "book-meeting",
    "Sample meeting",
    "Design walkthrough · Tuesday at 10 AM UTC · No calendar reservation.",
  ],
  [
    "website-review",
    "Sample site review",
    "Review the navigation of a fictional store on mobile.",
  ],
])
  put(
    site + route + "/page.tsx",
    read("scripts/demo/sample.tsx.template")
      .replace("__TITLE__", title)
      .replace("__EXAMPLE__", example),
  );
for (const file of readdirSync(root + "/" + site, { recursive: true }).filter(
  (x) => /\.tsx?$/.test(x),
)) {
  const p = site + file;
  put(
    p,
    read(root + "/" + p)
      .replace(
        /Start (a|your) project|Discuss this project|Request a formal proposal|Request similar/gi,
        "Sample request",
      )
      .replace(/Book a meeting/gi, "Sample meeting"),
  );
}
execFileSync(
  process.execPath,
  [resolve("node_modules/next/dist/bin/next"), "build", "--webpack"],
  {
    cwd: root,
    stdio: "inherit",
    env: {
      PATH: process.env.PATH,
      HOME: process.env.HOME,
      NEXT_TELEMETRY_DISABLED: "1",
      NODE_ENV: "production",
    },
  },
);
const out = root + "/out/";
for (const file of readdirSync(out, { recursive: true })) {
  if (/^(api|admin|portal|files|studio)(\/|$)|\.map$|\.env/i.test(file))
    throw Error("Forbidden output " + file);
  if (!/\.(html|txt|js|json|svg|css)$/.test(file)) continue;
  const data = read(out + file);
  if (
    /fahad|siddiqui|mailto:|tel:\+|postgres(ql)?:\/\/|PAYLOAD_SECRET|type="file"|localhost:|127\.0\.0\.1:3117/i.test(
      data,
    )
  )
    throw Error("Unsafe output " + file);
  if (file.endsWith(".html") && !data.includes("noindex"))
    throw Error("Missing noindex " + file);
}
