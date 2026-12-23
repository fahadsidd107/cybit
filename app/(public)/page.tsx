import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers3 } from "lucide-react";
import { settings, content } from "@/lib/db";
import Core from "@/components/Core";
import { Boundary, Ticker } from "./shell";
import { services, work } from "./catalogue";
import { TechnologyBadges, technologyRows } from "./technology";
import { Cards, Process, Founder, Questions, Final } from "./shared";
import { Explorer, Picker } from "./tools";
export default async function Home() {
  const [s, articles, catalogue] = await Promise.all([
    settings(),
    content("blog-posts"),
    content("technologies"),
  ]);
  const rows = technologyRows(catalogue);
  return (
    <main>
      <div className="wrap hero">
        <div className="copy">
          <div className="eyebrow">
            {s.eyebrow || "Engineering without limits"}
          </div>
          <h1>
            {s.headline || (
              <>
                Engineering
                <br />
                what comes
                <br />
                <em>next.</em>
              </>
            )}
          </h1>
          <p>
            {s.intro ||
              "We create, repair and evolve technology. Exceptional digital experiences, powerful enterprise software and intelligent business solutions."}
          </p>
          <div className="actions">
            <Link className="btn" href={s.ctaPath}>
              {s.ctaLabel || "Start your project"} <ArrowUpRight size={19} />
            </Link>
            <Link className="btn ghost" href="#capabilities">
              <Layers3 size={17} /> Explore capabilities
            </Link>
          </div>
        </div>
        <div className="processor">
          <Boundary>
            <Core />
          </Boundary>
        </div>
      </div>
      {s.enableMarquee && rows.length > 0 && (
        <Ticker
          speed={s.speed}
          reverse={s.reverse}
          duplicate={<TechnologyBadges rows={rows} duplicate />}
        >
          <TechnologyBadges rows={rows} />
        </Ticker>
      )}
      <div className="wrap">
        <section className="band" id="capabilities">
          <div className="eyebrow">Capabilities</div>
          <h2>Create. Repair. Evolve.</h2>
          <div className="bento">
            <Cards
              list={[
                services[0],
                services[18],
                services[5],
                services[12],
                services[4],
              ]}
              base="services"
            />
          </div>
          <Link className="more" href="/services">
            All engineering services <ArrowRight />
          </Link>
        </section>
        <section className="band">
          <div className="eyebrow">Solution finder</div>
          <h2>What needs to change?</h2>
          <Picker />
        </section>
        <section className="band">
          <div className="eyebrow">Industries</div>
          <h2>How your business works</h2>
          <Picker industry />
        </section>
        <section className="band">
          <div className="eyebrow">Interactive concepts</div>
          <h2>CYBIT Labs</h2>
          <Cards list={work.slice(0, 3)} base="labs" />
          <Link className="more" href="/labs">
            Explore all twelve Labs <ArrowRight />
          </Link>
        </section>
        <section className="band">
          <div className="eyebrow">Architecture explorer</div>
          <h2>Inside the system</h2>
          <Explorer />
        </section>
        <section className="band">
          <h2>From discovery to release</h2>
          <Process />
        </section>
        <section className="band">
          <div className="eyebrow">Why CYBIT</div>
          <h2>Direct access to engineering</h2>
          <p>
            Discuss trade-offs with the person building your product. Agree on a
            scope, see working increments and leave with a documented handover.
          </p>
          <div className="actions">
            <Link className="btn" href="/pricing">
              Explore pricing
            </Link>
            <Link href="/engagement-models">Ways to work together ↗</Link>
          </div>
        </section>
        <section className="band">
          <div className="eyebrow">Founder</div>
          <Founder />
        </section>
        {s.showInsights && articles.length > 0 && (
          <section className="band">
            <h2>Insights</h2>
            {articles.slice(0, 3).map((a) => (
              <Link className="more" key={a.slug} href={"/insights/" + a.slug}>
                {a.title} ↗
              </Link>
            ))}
          </section>
        )}
        <section className="band">
          <Link className="more" href="/careers">
            Careers at CYBIT <ArrowUpRight />
          </Link>
          <h2>Frequently asked questions</h2>
          <Questions />
        </section>
        <Final />
      </div>
    </main>
  );
}
