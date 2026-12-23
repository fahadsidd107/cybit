import Environment from "./labs/Environment";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./public.css";
import Link from "next/link";
import Board from "@/components/Board";
import { settings } from "@/lib/db";
import { Header, Assistant, Boundary, Logo } from "./shell";
export async function generateMetadata() {
  const s = await settings();
  return {
    metadataBase: new URL(s.publicOrigin || process.env.SITE_URL!),
    alternates: { types: { "application/rss+xml": "/feed.xml" } },
    title: {
      default: s.seoTitle || "CYBIT — Engineering what comes next.",
      template: "%s | " + s.siteName,
    },
    description:
      s.seoDescription ||
      "Software engineering and digital solutions. Explore CYBIT services, product concepts and delivery process.",
    ...(s.noIndex || s.maintenance
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const s = await settings();
  const origin = s.publicOrigin || process.env.SITE_URL;
  if (s.maintenance)
    return (
      <html lang={s.locale} data-theme={s.initialTheme}>
        <body className="publicSite">
          <main className="wrap inner">
            <h1>Maintenance</h1>
            <p>{s.maintenanceMessage || "We’ll be back shortly."}</p>
          </main>
        </body>
      </html>
    );
  return (
    <html
      lang={s.locale}
      data-theme={s.initialTheme}
      style={
        {
          "--orange": s.accent || undefined,
          "--display": s.headingFont || undefined,
        } as React.CSSProperties
      }
      data-radius={s.radius}
    >
      <body className="publicSite">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: s.siteName,
                  url: origin,
                  logo: origin + (s.logo || "/brand/symbol.svg"),
                },
                {
                  "@type": "WebSite",
                  name: s.siteName,
                  url: origin,
                },
              ],
            }).replaceAll("<", "\\u003c"),
          }}
        />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Environment>
          <Boundary>{s.enableBoard && <Board />}</Boundary>
        </Environment>
        {s.announcement && (
          <aside className="siteNotice">{s.announcement}</aside>
        )}
        <Header
          sound={s.sound}
          initialTheme={s.initialTheme}
          name={s.siteName}
          logo={s.logo}
          ctaLabel={s.ctaLabel}
          ctaPath={s.ctaPath}
          showInsights={s.showInsights}
        />
        <div id="content">{children}</div>
        <footer className="wrap base">
          <div>
            <Logo name={s.siteName} logo={s.logo} />
            {s.footerNote && <p>{s.footerNote}</p>}
            {/* Public contacts */}
            {s.publicEmail && (
              <a href={"mailto:" + s.publicEmail}>{s.publicEmail}</a>
            )}
            {s.whatsapp && <a href={"https://wa.me/" + s.whatsapp}>WhatsApp</a>}
            {s.socialURL && <a href={s.socialURL}>Social profile</a>}
            {s.legalName && <p>{s.legalName}</p>}
            {s.legalNotice && <p>{s.legalNotice}</p>}
            {/* End contacts */}
          </div>
          {[
            [
              "Services",
              "Solutions",
              "Industries",
              "Technologies",
              "Labs",
              "Work",
            ],
            ["About", "Team", "Careers", "Insights", "Contact", "Portal"],
            [
              "Privacy policy",
              "Cookie policy",
              "Terms of service",
              "Legal",
              "Status",
              "Search",
            ],
          ].map((col) => (
            <div key={col[0]}>
              {col
                .filter((p) => s.showInsights || p !== "Insights")
                .map((p) => (
                  <Link
                    key={p}
                    href={"/" + p.toLowerCase().replaceAll(" ", "-")}
                  >
                    {p}
                  </Link>
                ))}
            </div>
          ))}
        </footer>
        <Environment>
          {s.enableAssistant && (
            <Assistant greeting={s.greeting || "What would you like to do?"} />
          )}
        </Environment>
      </body>
    </html>
  );
}
