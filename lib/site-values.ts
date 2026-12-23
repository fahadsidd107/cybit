export function siteValues(g: Record<string, unknown> = {}) {
  const text = (key: string) =>
    typeof g[key] === "string" ? g[key].trim() : "";
  const logo = g.logo as { url?: string } | null;
  return {
    siteName: text("siteName") || "CYBIT",
    logo: logo?.url?.startsWith("/api/media/file/") ? logo.url : "",
    initialTheme: g.initialTheme === "light" ? "light" : "dark",
    locale: text("locale") || "en",
    publicOrigin: text("publicOrigin"),
    accent: g.accent === "Electric orange" ? "#ff9a3d" : "",
    headingFont:
      g.headingFont === "Inter" ? "'Inter Variable', sans-serif" : "",
    eyebrow: text("eyebrow"),
    ctaLabel: text("ctaLabel"),
    ctaPath: text("ctaPath") || "/start-project",
    showInsights: g.showInsights !== false,
    announcement: text("announcement"),
    footerNote: text("footerNote"),
    publicEmail: text("publicEmail"),
    whatsapp: text("whatsapp"),
    socialURL: text("socialURL"),
    legalName: text("legalName"),
    legalNotice: text("legalNotice"),
    seoTitle: text("seoTitle"),
    seoDescription: text("seoDescription"),
    noIndex: !!g.noIndex,
    enableAssistant: g.enableAssistant !== false,
    enableBoard: g.enableBoard !== false,
    enableMarquee: g.enableMarquee !== false,
    maintenance: !!g.maintenance,
    maintenanceMessage: text("maintenanceMessage"),
  };
}
