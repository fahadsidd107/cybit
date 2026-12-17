import Image from "next/image";
import Link from "next/link";
import { Blocks, Cable, Component, Cpu, Network } from "lucide-react";
import { technologies } from "./catalogue";
import type { content } from "@/lib/db";

type RecordRow = Awaited<ReturnType<typeof content>>[number];
const genericSymbols = new Map([
  ["rest", Cable],
  ["microservices", Network],
  ["glsl", Cpu],
  ["blockchain", Blocks],
]);
const darkMarks = new Set(
  "next-js three-js payload express rust django flask websockets kafka aws sanity webgl solidity openai mcp sentry".split(
    " ",
  ),
);
export function technologyRows(records: RecordRow[]) {
  const bySlug = new Map(technologies.map((item) => [item.slug, item]));
  const rows = records.flatMap((row) => {
    const fallback = bySlug.get(row.slug);
    bySlug.delete(row.slug);
    if (row.hidden || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug)) return [];
    const src =
      row.logoURL && /^\/api\/media\/file\//.test(row.logoURL)
        ? row.logoURL
        : "";
    return [
      {
        name: row.title || fallback?.name || row.slug,
        slug: row.slug,
        src,
        builtin: !!fallback,
      },
    ];
  });
  return [
    ...rows,
    ...Array.from(bySlug.values(), (item) => ({
      name: item.name,
      slug: item.slug,
      src: "",
      builtin: true,
    })),
  ];
}
export function TechnologyBadges({
  rows,
  duplicate = false,
}: {
  rows: ReturnType<typeof technologyRows>;
  duplicate?: boolean;
}) {
  return rows.map(({ name, slug, src, builtin }) => {
    const Symbol = genericSymbols.get(slug) ?? Component;
    const image =
      src ||
      (builtin && !genericSymbols.has(slug)
        ? "/technology/" + slug + ".svg"
        : "");
    return (
      <Link
        key={slug}
        href={"/technologies/" + slug}
        prefetch={false}
        tabIndex={duplicate ? -1 : undefined}
      >
        {image ? (
          <Image
            unoptimized
            width={24}
            height={24}
            alt=""
            src={image}
            className={!src && darkMarks.has(slug) ? "ink" : ""}
          />
        ) : (
          <Symbol size={22} aria-hidden />
        )}
        {name}
      </Link>
    );
  });
}
