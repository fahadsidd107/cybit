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
import b from "./business.module.css";
import {
  Boxes,
  Orbit,
  Truck,
  Headphones,
  ArrowUpRight,
  CircleCheck,
  type LucideIcon,
} from "lucide-react";
function Brand({
  icon: Icon,
  name,
  tabs,
  active,
  set,
}: {
  icon: LucideIcon;
  name: string;
  tabs: string[];
  active: number;
  set: (n: number) => void;
}) {
  return (
    <div className={b.brand}>
      <strong>
        <Icon size={28} />
        {name}
      </strong>
      <nav aria-label={name}>
        {tabs.map((tab, i) => (
          <button key={tab} aria-pressed={i === active} onClick={() => set(i)}>
            {tab}
          </button>
        ))}
      </nav>
    </div>
  );
}
const history = [
  ["Jan", 8200, 5100],
  ["Feb", 10300, 6400],
  ["Mar", 9700, 6500],
  ["Apr", 14200, 7300],
  ["May", 12900, 6700],
  ["Jun", 16400, 8400],
] as const;
function Finances({
  spend,
  report = false,
}: {
  spend: number;
  report?: boolean;
}) {
  const [month, select] = useState(5);
  const data = history.map(([name, r, c], i) => ({
    name,
    r,
    c: c + (i === 5 ? spend : 0),
  }));
  const current = data[month],
    max = Math.max(...data.map((x) => Math.max(x.r, x.c)));
  return (
    <article className={b.finance}>
      <div className={b.legend}>
        <b>Monthly performance</b>
        <span>Revenue</span>
        <span>Expenses</span>
      </div>
      <div className={b.chart}>
        {data.map(({ name, r, c }, i) => (
          <button
            key={name}
            onClick={() => select(i)}
            aria-pressed={month === i}
            aria-label={name + " revenue " + money(r) + " expenses " + money(c)}
          >
            <i style={{ height: (r / max) * 85 + "%" }} />
            <i style={{ height: (c / max) * 85 + "%" }} />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className={b.legend}>
        <b>{current.name} · Net income</b>
        <strong>{money(current.r - current.c)}</strong>
      </div>
      {report && (
        <div className={s.table}>
          <table>
            <thead>
              <tr>
                {["Month", "Revenue", "Expenses", "Profit"].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((x) => (
                <tr key={x.name}>
                  <td>{x.name}</td>
                  <td>{money(x.r)}</td>
                  <td>{money(x.c)}</td>
                  <td>{money(x.r - x.c)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export function ERP() {
  const [stock, set] = useSession("stock", [23, 8, 14]);
  const [orders, save] = useSession("orders", [
    { id: 1, count: 8, approved: false, staff: "Ari" },
  ]);
  const [staff, choose] = useState(guests[0]);
  const products = ["Copper wire", "Controller", "Sensor"];
  const [view, change] = useState(0);
  const spend = orders.reduce((a, x) => a + (x.approved ? x.count * 12 : 0), 0);
  return (
    <div className={b.erp}>
      <Brand
        icon={Boxes}
        name="Strata ERP"
        tabs={["Overview", "Purchasing", "Finance"]}
        active={view}
        set={change}
      />
      <h2>
        {
          ["Operations overview", "Procurement desk", "Financial statement"][
            view
          ]
        }
      </h2>
      <Stats
        values={{
          Inventory: stock.reduce((a, b) => a + b, 0),
          "Awaiting approval": orders.filter((o) => !o.approved).length,
          "Committed spend": money(
            orders.reduce((a, b) => a + (b.approved ? b.count * 12 : 0), 0),
          ),
        }}
      />
      {view === 0 && (
        <div className={b.split}>
          <Finances spend={spend} />
          <article className={b.stock}>
            <b>Stock on hand</b>
            {stock.map((qty, i) => (
              <div key={i}>
                <div className={b.legend}>
                  {products[i]}
                  <strong>{qty} units</strong>
                </div>
                <div className={b.track}>
                  <i
                    style={{
                      width: (qty / Math.max(...stock, 30)) * 100 + "%",
                      background: qty < 10 ? "#dd8221" : "#3268dc",
                    }}
                  />
                </div>
              </div>
            ))}
            <button onClick={() => change(1)}>
              Manage inventory <ArrowUpRight size={16} />
            </button>
          </article>
        </div>
      )}
      {view === 2 ? (
        <Finances spend={spend} report />
      ) : (
        <>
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
                    onClick={() =>
                      set(stock.map((n, i) => (i === id ? n - 1 : n)))
                    }
                  >
                    Use one
                  </button>
                  <button
                    onClick={() =>
                      save([
                        { id, count: 10, approved: false, staff },
                        ...orders,
                      ])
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
                      orders.map((x) =>
                        x === o ? { ...o, approved: true } : x,
                      ),
                    );
                    set(stock.map((v, id) => (id === o.id ? v + o.count : v)));
                  }}
                >
                  Approve & receive
                </button>
              )}
            </div>
          ))}
        </>
      )}
    </div>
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
  const [view, change] = useState(0);
  return (
    <div className={b.crm}>
      <Brand
        name="Kindred"
        icon={Orbit}
        tabs={["Deal board", "Follow-ups"]}
        active={view}
        set={change}
      />
      <h2>{view ? "Your next conversations" : "Sales pipeline"}</h2>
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
      {!visible.length && <p>No contacts match this search.</p>}
      {view ? (
        <div className={b.agenda}>
          {[...visible]
            .sort((a, b) => (a.due || "z").localeCompare(b.due || "z"))
            .map((l) => (
              <article key={l.name}>
                <b>
                  {l.name} · {l.company}
                </b>
                <span>{l.task}</span>
                <span>{l.due || "No due date"}</span>
                <button
                  onClick={() =>
                    set(
                      leads.map((x) =>
                        x === l
                          ? {
                              ...x,
                              task: l.task === "Complete" ? "Call" : "Complete",
                              log: [
                                l.task === "Complete"
                                  ? "Reopened"
                                  : "Completed",
                                ...l.log,
                              ],
                            }
                          : x,
                      ),
                    )
                  }
                >
                  <CircleCheck size={16} />
                  {l.task === "Complete" ? "Reopen" : "Mark done"}
                </button>
              </article>
            ))}
        </div>
      ) : (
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
                          ? {
                              ...x,
                              ...data,
                              log: log ? [log, ...l.log] : l.log,
                            }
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
      )}
    </div>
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
    guests.slice(0, 3).map((owner, id) => ({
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
  const [view, change] = useState(0);
  const [driver, focus] = useState("All");
  return (
    <div className={logistics ? b.freight : b.desk}>
      <Brand
        name={logistics ? "HAUL / 06" : "helloDesk"}
        icon={logistics ? Truck : Headphones}
        tabs={
          logistics ? ["Dispatch", "Fleet routes"] : ["Inbox", "Help center"]
        }
        active={view}
        set={change}
      />
      <h2>
        {logistics
          ? view
            ? "Fleet routes"
            : "Dispatch board"
          : view
            ? "How can we help?"
            : "Team inbox"}
      </h2>
      {view ? (
        logistics ? (
          <>
            <Choices
              label="Show driver"
              items={["All", ...guests]}
              value={driver}
              change={focus}
            />
            <div className={s.grid}>
              {guests
                .map((name, i) => ({
                  name,
                  i,
                  loads: items.filter((x) => x.owner === name),
                }))
                .filter((x) => driver === "All" || driver === x.name)
                .map(({ name, i, loads }) => (
                  <article key={name}>
                    <Truck />
                    <h3>
                      Van 0{i + 1} · {name}
                    </h3>
                    {!loads.length && <p>Available for dispatch</p>}
                    {loads.map((x) => (
                      <div key={x.id}>
                        <b>{x.category}</b>
                        <p>
                          {x.title} · {stages[x.stage]}
                        </p>
                        <div className={b.track}>
                          <i style={{ width: (x.stage + 1) * 25 + "%" }} />
                        </div>
                        <button
                          onClick={() => {
                            search(x.title);
                            select("All");
                            change(0);
                          }}
                        >
                          Manage #{x.id}
                        </button>
                      </div>
                    ))}
                  </article>
                ))}
            </div>
          </>
        ) : (
          <div className={s.grid}>
            {[
              "Reset your password",
              "Download an invoice",
              "Export your data",
            ].map((title, i) => (
              <article key={title}>
                <small>{options[i]}</small>
                <h3>{title}</h3>
                <p>
                  {
                    [
                      "Select Forgot password at sign-in. Open the latest link in your inbox, choose a new password and sign in again.",
                      "Go to Settings, then Billing. Select a payment date in the receipt history and choose Download PDF.",
                      "Open Reports, choose the date range and select Export. Choose CSV to open the result in your spreadsheet.",
                    ][i]
                  }
                </p>
                <button
                  onClick={() => {
                    choose(options[i]);
                    change(0);
                  }}
                >
                  Get help with {options[i]}
                </button>
              </article>
            ))}
          </div>
        )
      ) : (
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
                Access · Choose Reset password on the login screen. Billing ·
                Find receipts under account settings. Product · Open Reports and
                select Export.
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
      )}
    </div>
  );
}
