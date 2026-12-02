import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { isSectionLive, liveSections } from "@/lib/sections";
import { sqlite } from "@/db/index";
import { collectSitemapPaths } from "@/lib/sitemap-paths";

export const dynamic = "force-dynamic";

function query(sql: string): string[] {
  try {
    return (sqlite.prepare(sql).all() as { v: string | number | null }[])
      .map((row) => (row.v == null ? "" : String(row.v)))
      .filter((value) => value !== "");
  } catch {
    return [];
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = collectSitemapPaths(
    liveSections().map((s) => s.href),
    isSectionLive,
    query,
  );
  // Real dates only: bills carry updated_at from LegiScan syncs. Other pages have no stored edit date, so they get none.
  const billDates = new Map<string, string>();
  for (const row of query("SELECT id || ' ' || substr(updated_at, 1, 10) AS v FROM bills WHERE updated_at IS NOT NULL AND updated_at != ''")) {
    const [id, date] = row.split(" ");
    if (id && date && /^\d{4}-\d{2}-\d{2}$/.test(date)) billDates.set(`/legislation/bills/${id}`, date);
  }
  const newestBill = [...billDates.values()].sort().pop();
  return paths.map((p) => {
    const lastModified = billDates.get(p) ?? (p === "/legislation" ? newestBill : undefined);
    return { url: `${SITE.url}${p === "/" ? "" : p}`, ...(lastModified ? { lastModified } : {}) };
  });
}
