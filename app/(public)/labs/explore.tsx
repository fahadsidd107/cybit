"use client";
import { useState } from "react";
import {
  Choices,
  Search,
  Stats,
  Tabs,
  guests,
  matches,
  money,
  useSession,
} from "./shared";
import {
  House,
  ChartNoAxesCombined,
  Workflow,
  Boxes,
  Heart,
  ArrowUpRight,
  MapPin,
  BedDouble,
  Ruler,
  Zap,
  GitBranch,
  Inbox,
} from "lucide-react";
import xcss from "./explore.module.css";
import s from "./labs.module.css";
export function Analytics() {
  const [view, setView] = useState("Overview");
  const [channel, select] = useSession("channel", "All"),
    [period, range] = useSession("period", "Full year"),
    [metric, change] = useSession("metric", "Revenue");
  const rows = Array.from({ length: 12 }, (_, i) => {
    const revenue = (n: number) =>
      ([14, 21, 17, 28, 30, 27, 34, 32, 31, 42, 38, 51][n] || 12) *
      100 *
      (channel === "All" ? 3 : channel === "Retail" ? 2 : 1);
    return {
      month: "2025-" + String(i + 1).padStart(2, "0"),
      Revenue: revenue(i),
      Expenses:
        (8 + ((i * 7) % 10)) *
        100 *
        (channel === "All" ? 3 : channel === "Retail" ? 2 : 1),
      Growth: Math.round((revenue(i) / revenue(i - 1) - 1) * 100),
    };
  }).slice(period === "Full year" ? 0 : period === "Last 6 months" ? 6 : 9);
  const csv = [
    "Month,Revenue USD,Expenses USD,Growth percent",
    ...rows.map((r) => Object.values(r).join(",")),
  ].join("\n");
  const values = rows.map((r) =>
    metric === "Revenue"
      ? r.Revenue
      : metric === "Expenses"
        ? r.Expenses
        : r.Growth,
  );
  const [focus, pick] = useState(0),
    idx = Math.min(focus, rows.length - 1);
  return (
    <div className={xcss.finance}>
      <div className={xcss.nav}>
        <b>
          <ChartNoAxesCombined /> Vesper
        </b>
        <Tabs
          items={["Overview", "Monthly ledger"]}
          value={view}
          change={setView}
        />
      </div>
      <h2>{view === "Overview" ? "Financial overview" : "Monthly ledger"}</h2>
      <div className={s.row}>
        <Choices
          label="Channel"
          items={["All", "Retail", "Online"]}
          value={channel}
          change={select}
        />
        <Choices
          label="Period"
          value={period}
          items={["Full year", "Last 6 months", "Last quarter"]}
          change={range}
        />
        <a
          download="fictional-report.csv"
          href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)}
        >
          Export CSV ↓
        </a>
      </div>
      {view === "Overview" ? (
        <>
          <Stats
            values={{
              "Total revenue": money(rows.reduce((a, b) => a + b.Revenue, 0)),
              "Operating costs": money(
                rows.reduce((a, b) => a + b.Expenses, 0),
              ),
              "Net income": money(
                rows.reduce((a, b) => a + b.Revenue - b.Expenses, 0),
              ),
            }}
          />
          <article>
            <Tabs
              items={["Revenue", "Expenses", "Growth"]}
              value={metric}
              change={change}
            />
            <h3>
              {rows[idx].month} ·{" "}
              {metric === "Growth" ? values[idx] + "%" : money(values[idx])}
            </h3>
            <div className={s.chart + " " + xcss.bars}>
              {values.map((v, i) => (
                <button
                  key={i}
                  aria-label={rows[i].month + " " + metric + " " + v}
                  aria-pressed={i === idx}
                  onClick={() => pick(i)}
                  style={{
                    height:
                      Math.max(
                        4,
                        (Math.abs(v) / Math.max(...values.map(Math.abs))) * 100,
                      ) + "%",
                    background: v < 0 ? "#ff7a18" : undefined,
                  }}
                />
              ))}
            </div>
            {metric === "Growth" && (
              <p>Monthly change in revenue. Orange bars indicate declines.</p>
            )}
            <div className={xcss.axis}>
              {rows.map((r) => (
                <span key={r.month}>{r.month.slice(-2)}</span>
              ))}
            </div>
          </article>
        </>
      ) : (
        <div className={s.table}>
          <table>
            <thead>
              <tr>
                {["Month", "Revenue", "Expenses", "Growth"].map((k) => (
                  <th key={k}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.month}>
                  <td>{r.month}</td>
                  <td>{money(r.Revenue)}</td>
                  <td>{money(r.Expenses)}</td>
                  <td>{r.Growth}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
export function Property() {
  const [city, choose] = useState("All"),
    [kind, filter] = useState("All"),
    [max, cap] = useState("3000");
  const [likes, save] = useSession<number[]>("favorites", []),
    [compare, add] = useSession<number[]>("compare", []),
    [sent, enquire] = useSession<number[]>("enquiries", []);
  const [detail, open] = useState<number | null>(null);
  const [mode, go] = useState("Listings");
  const homes = ["Cedar", "Harbor", "Grove", "Cliff"].map((name, id) => ({
    name,
    id,
    location: id % 2 ? "Bay" : "Park",
    rent: 1150 + id * 450,
    type: id < 2 ? "Loft" : "House",
  }));
  const shown = homes.filter((x) =>
    mode === "Compare"
      ? compare.includes(x.id)
      : mode === "Favorites"
        ? likes.includes(x.id)
        : (city === "All" || x.location === city) &&
          (kind === "All" || kind === x.type) &&
          x.rent <= Number(max),
  );
  function toggle(ids: number[], id: number) {
    return ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id];
  }
  return (
    <div className={xcss.homes}>
      <div className={xcss.nav}>
        <b>
          <House /> Alder & Bay
        </b>
        <Tabs
          value={mode}
          change={(v) => {
            go(v);
            open(null);
          }}
          items={["Listings", "Favorites", "Compare"]}
        />
      </div>
      {detail !== null ? (
        <button onClick={() => open(null)}>
          ← Back to {mode.toLowerCase()}
        </button>
      ) : (
        <>
          <h2>
            {mode === "Listings"
              ? "Find your next home."
              : mode === "Favorites"
                ? "Your saved homes"
                : "Compare rentals"}
          </h2>
          {mode === "Listings" && (
            <div className={s.row}>
              <Choices
                label="Location"
                items={["All", "Bay", "Park"]}
                value={city}
                change={choose}
              />
              <Choices
                label="Home type"
                value={kind}
                change={filter}
                items={["All", "Loft", "House"]}
              />
              <Choices
                label="Monthly budget ($)"
                value={max}
                change={cap}
                items={["1500", "2000", "3000"]}
              />
            </div>
          )}
        </>
      )}
      {!shown.length && (
        <p>No homes selected. Try another filter or choose a listing.</p>
      )}
      <div className={detail !== null ? xcss.detail : xcss.catalog}>
        {shown
          .filter((x) => detail === null || detail === x.id)
          .map((x) => (
            <article key={x.id}>
              <Facade id={x.id} />
              <div className={xcss.caption}>
                <small>
                  <MapPin size={14} /> {x.location} district · {x.type}
                </small>
                <h3>
                  {x.name} {x.type} <span>{money(x.rent)} / mo</span>
                </h3>
                <p>
                  <Ruler size={16} /> {45 + 15 * x.id} m² ·{" "}
                  <BedDouble size={16} /> {x.id + 1} bed · Agent {guests[x.id]}
                </p>
                <div className={s.row}>
                  <button
                    aria-pressed={likes.includes(x.id)}
                    onClick={() => save(toggle(likes, x.id))}
                  >
                    <Heart
                      size={16}
                      fill={likes.includes(x.id) ? "currentColor" : "none"}
                    />{" "}
                    Favorite
                  </button>
                  <button
                    aria-pressed={compare.includes(x.id)}
                    onClick={() => add(toggle(compare, x.id))}
                  >
                    Compare
                  </button>
                  <button
                    disabled={sent.includes(x.id)}
                    onClick={() => enquire([...sent, x.id])}
                  >
                    {sent.includes(x.id)
                      ? "Enquiry simulated"
                      : "Simulate enquiry"}
                  </button>
                </div>
                {detail === null ? (
                  <button
                    className={xcss.action}
                    onClick={() => {
                      open(x.id);
                      window.scrollTo(0, 0);
                    }}
                  >
                    View home <ArrowUpRight size={16} />
                  </button>
                ) : (
                  <>
                    <p>
                      {
                        [
                          "A sunlit studio overlooking the cedar walk, with a tucked-away reading nook.",
                          "A waterfront loft with tall glazing and a sheltered balcony.",
                          "A garden courtyard links the living room to a private studio.",
                          "A terraced house with a sea-facing deck and room for guests.",
                        ][x.id]
                      }
                    </p>
                    <Plan id={x.id} />
                  </>
                )}
              </div>
            </article>
          ))}
      </div>
    </div>
  );
}
function Facade({ id }: { id: number }) {
  const sky = ["#efc998", "#9ebec3", "#d0c595", "#ecaf83"][id],
    wall = ["#ebd6b3", "#f3ede1", "#d39369", "#f3e5cb"][id],
    wood = ["#935943", "#704834", "#675443", "#a25a39"][id];
  return (
    <svg
      className={xcss.art}
      viewBox="0 0 600 324"
      role="img"
      aria-label="Architectural illustration of the home"
    >
      <rect width="600" height="324" fill={sky} />
      <circle cx={id % 2 ? 109 : 476} cy="73" r="44" fill="#fff5ce" />
      <path
        d="M0 176L84 96 186 173 350 99 425 164 535 92 600 130V324H0"
        fill="#718577"
        opacity=".54"
      />
      <path d="M0 204Q145 125 330 210T600 162V324H0" fill="#465a49" />
      <rect
        y="273"
        width="600"
        height="51"
        fill={id % 2 ? "#689a9b" : "#82965f"}
      />
      <g transform={id % 2 ? "translate(600 0) scale(-1 1)" : ""}>
        <path d="M78 161H498V278H78Z" fill={wall} />
        <path d="M498 161L551 188V278H498Z" fill={wood} />
        <rect x="101" y="185" width="368" height="93" fill="#283935" />
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i}>
            <rect
              x={104 + i * 36}
              y="187"
              width="33"
              height="87"
              fill={i < 4 ? "#997757" : "#45625b"}
            />
            <path
              d={`M${104 + i * 36} 187h33v26l-33 22Z`}
              fill="#fff"
              opacity=".13"
            />
          </g>
        ))}
        <path d="M61 159H506L559 182H113Z" fill="#33241e" opacity=".45" />
        <g transform={`translate(${id * 24} 0)`}>
          <rect x="118" y="83" width="301" height="76" fill={wood} />
          {Array.from({ length: 18 }, (_, i) => (
            <rect
              key={i}
              x={120 + i * 5}
              y="85"
              height="73"
              width="2"
              fill="#341b12"
              opacity=".45"
            />
          ))}
          <rect x="220" y="94" width="181" height="65" fill="#233e3c" />
          {[225, 270, 315, 360].map((x) => (
            <rect key={x} x={x} y="98" width="39" height="59" fill="#67817b" />
          ))}
          <path
            d={id > 1 ? "M102 84L254 26 437 84Z" : "M101 69H434V84H101Z"}
            fill={wall}
          />
        </g>
        <rect x="59" y="153" width="453" height="12" fill={wall} />
        <path d="M85 278H515L537 291H42Z" fill="#c1b09a" />
        {[39, 542, 570].map((x, i) => (
          <g key={x}>
            <rect x={x} y="98" width="5" height="195" fill="#4a3e2d" />
            <ellipse
              cx={x}
              cy={130 + i * 19}
              rx={26 - i * 3}
              ry={109 - i * 15}
              fill={i === 1 ? "#455d39" : "#263f32"}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
function Plan({ id }: { id: number }) {
  const [view, set] = useState("Plan");
  return (
    <>
      <svg viewBox="0 0 220 124" role="img" aria-label={"Home " + view}>
        <g stroke="currentColor" fill="#9333ea22" strokeWidth="2">
          {view === "Plan" ? (
            <>
              <rect x="12" y="12" width={145 + id * 16} height="100" />
              <path
                d={
                  "M70 12V74 M70 88V112 M70 55H114 M130 55H" +
                  (157 + id * 16) +
                  " M120 55V112"
                }
              />
              <rect x="22" y="23" width="36" height="46" />
            </>
          ) : (
            <>
              <path d={"M20 110V50L100 " + (10 + id * 8) + "L196 50V110Z"} />
              <rect x="94" y="65" width="24" height="45" />
              {[42, 145].map((x) => (
                <rect key={x} x={x} y="61" width="28" height="25" />
              ))}
            </>
          )}
        </g>
      </svg>
      <Tabs items={["Plan", "Elevation"]} value={view} change={set} />
    </>
  );
}
export function Flow() {
  const [view, change] = useState("Builder");
  const [nodes, edit] = useSession("nodes", [
      "Order",
      "Above $50",
      "Create ticket",
    ]),
    [links, connect] = useSession("links", [true, false]),
    [history, run] = useSession<string[]>("history", []),
    [amount, set] = useState("75");
  const options = [
    ["Order", "Refund"],
    ["Above $50", "Below $50", "Always"],
    ["Create ticket", "Flag for review", "Update stock"],
  ];
  const pass =
    nodes[1] === "Always" ||
    (nodes[1] === "Above $50" ? +amount > 50 : +amount < 50);
  return (
    <div className={xcss.flow}>
      <div className={xcss.nav}>
        <b>
          <Workflow /> Relay
        </b>
        <Tabs
          items={["Builder", "Activity log"]}
          value={view}
          change={change}
        />
      </div>
      <h2>{view === "Builder" ? "Order automation" : "Activity log"}</h2>
      {view === "Builder" ? (
        <>
          <div className={s.flow + " " + xcss.canvas}>
            {nodes.map((v, i) => (
              <div key={i}>
                <article>
                  {i === 0 ? <Zap /> : i === 1 ? <GitBranch /> : <Inbox />}
                  <Choices
                    label={["01 Trigger", "02 Condition", "03 Action"][i]}
                    items={options[i]}
                    value={v}
                    change={(value) =>
                      edit(nodes.map((n, j) => (i === j ? value : n)))
                    }
                  />
                </article>
                {i < 2 && (
                  <button
                    aria-pressed={links[i]}
                    onClick={() =>
                      connect(links.map((x, j) => (j === i ? !x : x)))
                    }
                  >
                    {links[i] ? "↓ Disconnect" : "＋ Connect"}
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className={s.row}>
            <Choices
              label="Test amount ($)"
              items={["25", "50", "75"]}
              value={amount}
              change={set}
            />
            <button
              disabled={!links.every(Boolean)}
              onClick={() =>
                run([
                  nodes[0] +
                    " $" +
                    amount +
                    " · " +
                    nodes[1] +
                    " · " +
                    (pass ? "Completed → " + nodes[2] : "Skipped"),
                  ...history,
                ])
              }
            >
              Run simulation
            </button>
          </div>
          {history.length > 0 && <p role="status">{history[0]}</p>}
        </>
      ) : (
        <>
          <h3>{history.length} simulation runs</h3>
          {!history.length && <p>Connect all steps to test the workflow.</p>}
          {history.map((h, i) => (
            <p key={i}>
              #{history.length - i} · {h}
            </p>
          ))}
        </>
      )}
    </div>
  );
}
export function Chain() {
  const [view, change] = useState("Explorer");
  const [q, search] = useState(""),
    [status, filter] = useState("All"),
    [id, pick] = useSession("block", 3);
  const blocks = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    hash: "BX" + (734 + i * 57),
    amount: 13 + i * 3,
    state: i === 5 ? "Pending" : "Confirmed",
  }));
  const shown = blocks.filter(
    (b) =>
      matches(b.hash + " " + b.id, q) &&
      (status === "All" || status === b.state),
  );
  const active = shown.find((b) => b.id === id) ?? shown[0] ?? blocks[id];
  return (
    <div className={xcss.chain}>
      <div className={xcss.nav}>
        <b>
          <Boxes /> Hexfield
        </b>
        <Tabs items={["Explorer", "Wallet"]} value={view} change={change} />
      </div>
      <h2>{view === "Explorer" ? "Block explorer" : "CX-17 / Read only"}</h2>
      <Stats
        values={{
          "Demo wallet": "CX-17",
          "Read only": "82 units",
          Blocks: blocks.length,
        }}
      />
      {view === "Wallet" ? (
        <>
          <h3>Outgoing transfers</h3>
          {blocks.map((b) => (
            <button
              key={b.id}
              className={xcss.transfer}
              onClick={() => {
                search("");
                filter("All");
                pick(b.id);
                change("Explorer");
              }}
            >
              <span>
                {b.hash} → CX-{40 + b.id}
              </span>
              <span>
                {b.amount} units · {b.state}
              </span>
            </button>
          ))}
        </>
      ) : (
        <>
          <div className={s.row}>
            <Search value={q} change={search} />
            <Choices
              label="Status"
              items={["All", "Pending", "Confirmed"]}
              value={status}
              change={filter}
            />
          </div>
          <div className={s.row}>
            {shown.map((b) => (
              <button
                key={b.id}
                aria-pressed={active.id === b.id}
                onClick={() => pick(b.id)}
              >
                Block {b.id} · {b.hash} →
              </button>
            ))}
          </div>
          {shown.length === 0 ? (
            <p>No matching transactions.</p>
          ) : (
            <article>
              <h3>
                Block {active.id} / {active.state}
              </h3>
              <svg
                viewBox="0 0 310 126"
                role="img"
                aria-label="Transfer network from wallet CX-17 to six recipients"
                style={{ width: "100%", maxWidth: 470 }}
              >
                {blocks.map((b, i) => (
                  <g
                    key={i}
                    stroke={i === active.id ? "var(--hot)" : "var(--muted)"}
                    fill="none"
                    strokeWidth={i === active.id ? 2 : 1}
                  >
                    <path d={"M60 63 Q140 63 223 " + (13 + i * 20)} />
                    <circle
                      cx="224"
                      cy={13 + i * 20}
                      r={i === active.id ? 5 : 3}
                      fill="var(--base)"
                    />
                    <text
                      x="238"
                      y={17 + i * 20}
                      stroke="none"
                      fill={i === active.id ? "var(--hot)" : "currentColor"}
                      fontSize="12"
                    >
                      CX-{40 + i}
                    </text>
                  </g>
                ))}
                <circle cx="59" cy="63" r="6" fill="var(--accent)" />
                <text x="3" y="67" fontSize="12" fill="currentColor">
                  CX-17
                </text>
              </svg>
              <p>Parent · {blocks[active.id - 1]?.hash ?? "Genesis"}</p>
              <p>
                Transaction {active.hash} · CX-17 → CX-{40 + active.id} ·{" "}
                {active.amount} units
              </p>
              <p>
                Concept contract · A receipt records each simulated transfer.
                This explorer reads local examples only.
              </p>
            </article>
          )}
        </>
      )}
    </div>
  );
}
