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
import s from "./labs.module.css";
export function Analytics() {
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
    <>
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
      <Tabs
        items={["Revenue", "Expenses", "Growth"]}
        value={metric}
        change={change}
      />
      <h3>
        {rows[idx].month} ·{" "}
        {metric === "Growth" ? values[idx] + "%" : money(values[idx])}
      </h3>
      <div className={s.chart}>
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
    </>
  );
}
export function Property() {
  const [city, choose] = useState("All"),
    [kind, filter] = useState("All"),
    [max, cap] = useState("3000");
  const [likes, save] = useSession<number[]>("favorites", []),
    [compare, add] = useSession<number[]>("compare", []),
    [sent, enquire] = useSession<number[]>("enquiries", []);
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
    <>
      <Tabs
        value={mode}
        change={go}
        items={["Listings", "Favorites", "Compare"]}
      />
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
            label="Max rent ($)"
            value={max}
            change={cap}
            items={["1500", "2000", "3000"]}
          />
        </div>
      )}
      {!shown.length && (
        <p>No homes selected. Try another filter or choose a listing.</p>
      )}
      <div className={s.grid}>
        {shown.map((x) => (
          <article key={x.id}>
            <Plan id={x.id} />
            <small>
              {x.location} / {x.type}
            </small>
            <h3>
              {x.name} · {money(x.rent)}/mo
            </h3>
            <p>
              {45 + 15 * x.id} m² · {x.id + 1} bedrooms · Agent {guests[x.id]}
            </p>
            <div className={s.row}>
              <button
                aria-pressed={likes.includes(x.id)}
                onClick={() => save(toggle(likes, x.id))}
              >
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
                {sent.includes(x.id) ? "Enquiry simulated" : "Simulate enquiry"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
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
    <>
      <div className={s.flow}>
        {nodes.map((v, i) => (
          <div key={i}>
            <article>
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
                onClick={() => connect(links.map((x, j) => (j === i ? !x : x)))}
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
      <h3>Run history</h3>
      {!history.length && <p>Connect all steps to test the workflow.</p>}
      {history.map((h, i) => (
        <p key={i}>
          #{history.length - i} · {h}
        </p>
      ))}
    </>
  );
}
export function Chain() {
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
    <>
      <Stats
        values={{
          "Demo wallet": "CX-17",
          "Read only": "82 units",
          Blocks: blocks.length,
        }}
      />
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
            Concept contract · A receipt records each simulated transfer. This
            explorer reads local examples only.
          </p>
        </article>
      )}
    </>
  );
}
