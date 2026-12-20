import Environment from "./labs/Environment";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./public.css";
import Link from "next/link";
import Board from "@/components/Board";
import { settings } from "@/lib/db";
import { Header, Assistant, Boundary, Logo } from "./shell";
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL!),
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  title: {
    default: "CYBIT — Engineering what comes next.",
    template: "%s | CYBIT",
  },
  description:
    "Software engineering and digital solutions. Explore CYBIT services, product concepts and delivery process.",
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const s = await settings();
  return (
    <html lang="en" data-theme="dark" data-radius={s.radius}>
      <body className="publicSite">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: "CYBIT",
                  url: process.env.SITE_URL,
                  logo: process.env.SITE_URL + "/brand/symbol.svg",
                },
                {
                  "@type": "WebSite",
                  name: "CYBIT",
                  url: process.env.SITE_URL,
                },
              ],
            }).replaceAll("<", "\\u003c"),
          }}
        />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Environment>
          <Boundary>
            <Board />
          </Boundary>
        </Environment>
        <Header sound={s.sound} />
        <div id="content">{children}</div>
        <footer className="wrap base">
          <Logo />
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
              {col.map((p) => (
                <Link key={p} href={"/" + p.toLowerCase().replaceAll(" ", "-")}>
                  {p}
                </Link>
              ))}
            </div>
          ))}
        </footer>
        <Environment>
          <Assistant greeting={s.greeting || "What would you like to do?"} />
        </Environment>
      </body>
    </html>
  );
}
