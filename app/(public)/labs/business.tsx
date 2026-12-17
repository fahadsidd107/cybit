"use client";
import { useState } from "react";
import {
  Choices,
  Search,
  Stats,
  guests,
  matches,
  money,
  useSession,
} from "./shared";
import s from "./labs.module.css";
import { Analytics } from "./explore";
export function ERP() {
  const [stock, set] = useSession("stock", [23, 8, 14]);
  const [orders, save] = useSession("orders", [
    { id: 1, count: 8, approved: false, staff: "Ari" },
  ]);
  const [staff, choose] = useState(guests[0]);
  const products = ["Copper wire", "Controller", "Sensor"];
  return (
    <>
      <Stats
        values={{
          Inventory: stock.reduce((a, b) => a + b, 0),
          "Awaiting approval": orders.filter((o) => !o.approved).length,
          "Committed spend": money(
            orders.reduce((a, b) => a + (b.approved ? b.count * 12 : 0), 0),
          ),
        }}
      />
      <Choices
        label="Staff member"
        value={staff}
        change={choose}
        items={guests}
      />
      <div className={s.grid}>
        {stock.map((qty, id) => (
          <article key={id}>
            <small>Supplier / {["North", "East", "West"][id]} Parts</small>
            <h3>
              {products[id]} · {qty}
            </h3>
            <div className={s.row}>
              <button
                disabled={!qty}
                onClick={() => set(stock.map((n, i) => (i === id ? n - 1 : n)))}
              >
                Use one
              </button>
              <button
                onClick={() =>
                  save([{ id, count: 10, approved: false, staff }, ...orders])
                }
              >
                Request 10
              </button>
            </div>
          </article>
        ))}
      </div>
      <h3>Purchase orders</h3>
      {orders.map((o, i) => (
        <div className={s.row} key={orders.length - i}>
          {o.staff} · {o.count} × {products[o.id]} · {money(o.count * 12)}
          {o.approved ? (
            "Received"
          ) : (
            <button
              onClick={() => {
                save(
                  orders.map((x) => (x === o ? { ...o, approved: true } : x)),
                );
                set(stock.map((v, id) => (id === o.id ? v + o.count : v)));
              }}
            >
              Approve & receive
            </button>
          )}
        </div>
      ))}
      <h3>Historical financial report</h3>
      <Analytics />
    </>
  );
}
export function CRM() {
  const stages = ["New", "Qualified", "Won"];
  const [leads, set] = useSession(
    "leads",
    guests.map((name, i) => ({
      name,
      company: ["Oak", "Peak", "Vale", "Blue"][i],
      value: [900, 5300, 2700, 450][i],
      stage: i % 3,
      task: "Call",
      due: "",
      log: ["Opportunity created"],
    })),
  );
  const [q, search] = useState("");
  const visible = leads.filter((l) => matches(l.name + " " + l.company, q));
  return (
    <>
      <Stats
        values={{
          Opportunities: visible.length,
          "Open value": money(
            visible.reduce((a, b) => a + (b.stage !== 2 ? b.value : 0), 0),
          ),
          Won: visible.filter((l) => l.stage === 2).length,
        }}
      />
      <Search value={q} change={search} />
      <div className={s.grid}>
        {stages.map((stage, i) => (
          <section key={stage}>
            <h3>{stage}</h3>
            {visible
              .filter((x) => x.stage === i)
              .map((l) => {
                function edit(data: Partial<typeof l>, log?: string) {
                  set(
                    leads.map((x) =>
                      x === l
                        ? { ...x, ...data, log: log ? [log, ...l.log] : l.log }
                        : x,
                    ),
                  );
                }
                return (
                  <article key={l.name}>
                    <small>
                      Score {20 + l.stage * 30 + (l.value > 2000 ? 20 : 0)} /
                      100
                    </small>
                    <h3>
                      {l.company} · {money(l.value)}
                    </h3>
                    <p>Contact · {l.name}</p>
                    <Choices
                      items={stages}
                      label="Move to"
                      value={stage}
                      change={(v) =>
                        edit({ stage: stages.indexOf(v) }, "Moved to " + v)
                      }
                    />
                    <Choices
                      items={["Call", "Send brief", "Demo", "Complete"]}
                      value={l.task}
                      change={(v) => edit({ task: v }, "Task · " + v)}
                      label="Task"
                    />
                    <label>
                      Follow up
                      <input
                        type="date"
                        value={l.due}
                        onChange={(e) => edit({ due: e.target.value })}
                      />
                    </label>
                    <details>
                      <summary>Activity ({l.log.length})</summary>
                      {l.log.map((a, n) => (
                        <p key={n}>{a}</p>
                      ))}
                    </details>
                  </article>
                );
              })}
          </section>
        ))}
      </div>
    </>
  );
}
export function Desk() {
  return <Queue logistics={false} />;
}
export function Logistics() {
  return <Queue logistics />;
}
function Queue({ logistics }: { logistics: boolean }) {
  const options = logistics
    ? ["Port → Hub", "Hub → City", "City → Port"]
    : ["Access", "Billing", "Product"];
  const stages = logistics
    ? ["Created", "Collected", "In transit", "Delivered"]
    : ["Open", "Assigned", "Review", "Resolved"];
  const [items, set] = useSession(
    "queue",
    guests
      .slice(0, 3)
      .map((owner, id) => ({
        owner,
        id: id + 1,
        title: (logistics
          ? ["Spare parts", "Textiles", "Books"]
          : ["Password reset", "Missing receipt", "Export report"])[id],
        category: options[id],
        priority: "Normal",
        stage: id,
        replies: [] as string[],
      })),
  );
  const [filter, select] = useState("All"),
    [query, search] = useState(""),
    [category, choose] = useState(options[0]);
  const shown = items.filter(
    (x) =>
      (filter === "All" || stages[x.stage] === filter) &&
      matches([x.title, x.category, x.owner, x.id].join(" "), query),
  );
  return (
    <>
      <Stats
        values={{
          [logistics ? "Shipments" : "Tickets"]: items.length,
          Active: items.filter((i) => i.stage < 3).length,
          [stages[3]]: items.filter((i) => i.stage === 3).length,
        }}
      />
      <form
        className={s.row}
        onSubmit={(e) => {
          e.preventDefault();
          const title = String(
            new FormData(e.currentTarget).get("title"),
          ).trim();
          if (!title) return;
          set([
            {
              title,
              category,
              owner: guests[0],
              priority: "Normal",
              stage: 0,
              replies: [],
              id: items.length + 1,
            },
            ...items,
          ]);
          e.currentTarget.reset();
          select("All");
          search("");
        }}
      >
        <label>
          {logistics ? "Cargo" : "Subject"}
          <input name="title" required maxLength={70} />
        </label>
        <Choices
          label={logistics ? "Route" : "Category"}
          value={category}
          change={choose}
          items={options}
        />
        <button>Create {logistics ? "shipment" : "ticket"}</button>
      </form>
      <div className={s.row}>
        <Search value={query} change={search} />
        <Choices
          label="Status"
          items={["All", ...stages]}
          value={filter}
          change={select}
        />
      </div>
      {!logistics && (
        <details>
          <summary>Knowledge base</summary>
          <p>
            Access · Choose Reset password on the login screen. Billing · Find
            receipts under account settings. Product · Open Reports and select
            Export.
          </p>
        </details>
      )}
      {!shown.length && <p>No results.</p>}
      <div className={s.grid}>
        {shown.map((x) => {
          function edit(data: Partial<typeof x>) {
            set(items.map((y) => (y === x ? { ...y, ...data } : y)));
          }
          return (
            <article key={x.id}>
              <small>
                #{x.id} · {x.category}
              </small>
              <h3>{x.title}</h3>
              <Choices
                label={logistics ? "Driver" : "Assigned to"}
                value={x.owner}
                change={(owner) => edit({ owner })}
                items={guests}
              />
              {logistics ? (
                <>
                  <p>Van 0{guests.indexOf(x.owner) + 1}</p>
                  <ol>
                    {stages.slice(0, x.stage + 1).map((z) => (
                      <li key={z}>{z}</li>
                    ))}
                  </ol>
                </>
              ) : (
                <>
                  <Choices
                    label="Priority"
                    items={["Low", "Normal", "High"]}
                    value={x.priority}
                    change={(priority) => edit({ priority })}
                  />
                  <p>{stages[x.stage]}</p>
                  {x.replies.map((r, n) => (
                    <p key={n}>{r}</p>
                  ))}
                  <button
                    onClick={() =>
                      edit({
                        replies: [
                          ...x.replies,
                          x.owner +
                            " · " +
                            [
                              "We received your request.",
                              "I’m investigating.",
                              "Please try again.",
                              "The issue is resolved.",
                            ][x.stage],
                        ],
                      })
                    }
                  >
                    Simulate reply
                  </button>
                </>
              )}
              {x.stage < 3 && (
                <button onClick={() => edit({ stage: x.stage + 1 })}>
                  → {stages[x.stage + 1]}
                </button>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
