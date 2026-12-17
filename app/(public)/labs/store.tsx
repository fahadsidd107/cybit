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

export function Commerce() {
  return <Store dine={false} />;
}
export function Dine() {
  return <Store dine />;
}
function Store({ dine }: { dine: boolean }) {
  const [items, set] = useSession(
    "items",
    (dine
      ? ["Basil gnocchi", "Citrus salad", "Wild mushroom rice", "Lime soda"]
      : ["Studio lamp", "Oak tray", "Reading light", "Walnut stand"]
    ).map((name, id) => ({
      name,
      id,
      stock: id + 4,
      price: (dine ? [17, 9, 14, 4] : [68, 32, 115, 48])[id],
      category: (dine
        ? ["Mains", "Sides", "Mains", "Drinks"]
        : ["Lighting", "Office", "Lighting", "Office"])[id],
      diet: dine ? ["Vegetarian · dairy", "Vegan", "Vegan", "Vegan"][id] : "",
    })),
  );
  const [cart, update] = useSession<Record<number, number>>("cart", {});
  const [orders, save] = useSession("orders", [
    {
      who: dine ? "Table 2" : "Rae",
      total: items[0].price,
      detail: "1 × " + items[0].name,
      step: 0,
    },
  ]);
  const [query, search] = useState(""),
    [category, filter] = useState("All"),
    [discount, apply] = useSession("discount", "0"),
    [who, customer] = useState(dine ? "Table 1" : guests[0]);
  const shop = dine ? "Menu" : "Storefront",
    admin = dine ? "Admin preview" : "Products",
    queue = dine ? "Kitchen" : "Orders";
  const [tab, go] = useState(shop);
  const basket = items.filter((i) => cart[i.id] > 0);
  const total =
    (basket.reduce((a, b) => a + b.price * cart[b.id], 0) *
      (100 - Number(discount))) /
    100;
  const stages = dine
    ? ["Received", "Cooking", "Ready", "Served"]
    : ["Placed", "Packed", "Shipped", "Delivered"];
  const visible = items.filter(
    (i) =>
      matches(i.name, query) && (category === "All" || category === i.category),
  );
  function checkout() {
    save([
      {
        who,
        total,
        step: 0,
        detail: basket.map((i) => cart[i.id] + " × " + i.name).join(", "),
      },
      ...orders,
    ]);
    set(items.map((i) => ({ ...i, stock: i.stock - (cart[i.id] || 0) })));
    update({});
    go(queue);
  }
  return (
    <>
      <Stats
        values={{
          [queue]: orders.length,
          "Order value": money(orders.reduce((a, b) => a + b.total, 0)),
          "In stock": items.reduce((a, b) => a + b.stock, 0),
        }}
      />
      <Tabs items={[shop, "Cart", queue, admin]} value={tab} change={go} />
      {(tab === shop || tab === admin) && (
        <>
          <div className={s.row}>
            <Search value={query} change={search} />
            <Choices
              label="Category"
              items={["All", ...new Set(items.map((i) => i.category))]}
              value={category}
              change={filter}
            />
          </div>
          {tab === admin && (
            <form
              className={s.row}
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                const name = String(f.get("name")).trim();
                if (!name) return;
                set([
                  ...items,
                  {
                    id: Math.max(-1, ...items.map((i) => i.id)) + 1,
                    name,
                    price: Number(f.get("price")),
                    stock: 5,
                    category: "Other",
                    diet: "",
                  },
                ]);
                filter("All");
                search("");
                e.currentTarget.reset();
              }}
            >
              <label>
                New item
                <input required name="name" maxLength={45} />
              </label>
              <label>
                Price ($)
                <input required name="price" type="number" min={1} max={9999} />
              </label>
              <button>Add item</button>
            </form>
          )}
          <div className={s.grid}>
            {visible.map((i) => (
              <article key={i.id}>
                <small>
                  {i.category} / {i.stock} left
                </small>
                <h3>{i.name}</h3>
                <p>
                  {i.diet} {money(i.price)}
                </p>
                {tab === shop ? (
                  <button
                    disabled={(cart[i.id] || 0) >= i.stock}
                    onClick={() =>
                      update({ ...cart, [i.id]: (cart[i.id] || 0) + 1 })
                    }
                  >
                    Add to cart · {cart[i.id] || 0}
                  </button>
                ) : (
                  <>
                    <label>
                      Item name
                      <input
                        value={i.name}
                        maxLength={45}
                        onChange={(e) =>
                          set(
                            items.map((x) =>
                              x === i ? { ...i, name: e.target.value } : x,
                            ),
                          )
                        }
                      />
                    </label>
                    <div className={s.row}>
                      <button
                        onClick={() =>
                          set(
                            items.map((x) =>
                              x === i ? { ...i, stock: i.stock + 1 } : x,
                            ),
                          )
                        }
                      >
                        Restock +1
                      </button>
                      <button
                        onClick={() => {
                          set(items.filter((x) => x !== i));
                          update({ ...cart, [i.id]: 0 });
                          filter("All");
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
          {!visible.length && <p>No matching items.</p>}
        </>
      )}
      {tab === "Cart" && (
        <>
          {basket.map((i) => (
            <div key={i.id} className={s.row}>
              {cart[i.id]} × {i.name} · {money(cart[i.id] * i.price)}
              <button
                onClick={() => update({ ...cart, [i.id]: cart[i.id] - 1 })}
              >
                Remove one
              </button>
            </div>
          ))}
          {basket.length ? (
            <div className={s.row}>
              <Choices
                label={dine ? "Table" : "Customer"}
                items={
                  dine ? ["Table 1", "Table 2", "Table 3", "Table 4"] : guests
                }
                value={who}
                change={customer}
              />
              {!dine && (
                <Choices
                  label="Discount (%)"
                  value={discount}
                  change={apply}
                  items={["0", "10", "20"]}
                />
              )}
              <button className={s.primary} onClick={checkout}>
                Simulate checkout · {money(total)}
              </button>
            </div>
          ) : (
            <p>Your cart is empty.</p>
          )}
        </>
      )}
      {tab === queue &&
        orders.map((o, i) => (
          <article key={orders.length - i}>
            <small>
              #{orders.length - i} · {stages[o.step]}
            </small>
            <h3>
              {o.who} · {money(o.total)}
            </h3>
            <p>{o.detail}</p>
            {o.step < 3 && (
              <button
                onClick={() =>
                  save(
                    orders.map((x) =>
                      x === o ? { ...o, step: o.step + 1 } : x,
                    ),
                  )
                }
              >
                Move to {stages[o.step + 1]}
              </button>
            )}
          </article>
        ))}
    </>
  );
}
export function Reserve() {
  const [day, pick] = useSession("day", 1),
    [range, view] = useState("Week"),
    [room, choose] = useState("Studio A"),
    [guest, select] = useState(guests[0]);
  const [bookings, save] = useSession("bookings", [
    { day: 1, room: "Studio A", time: "10:00", guest: "Jo", active: true },
  ]);
  const active = bookings.filter((b) => b.active),
    slots = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00"];
  const start =
    range === "Month"
      ? 1
      : range === "Week"
        ? 1 + Math.floor((day - 1) / 7) * 7
        : day;
  return (
    <>
      <Stats
        values={{
          Confirmed: active.length,
          Cancelled: bookings.length - active.length,
          Customers: new Set(active.map((b) => b.guest)).size,
        }}
      />
      <div className={s.row}>
        <h3>June 2026</h3>
        <Tabs items={["Day", "Week", "Month"]} value={range} change={view} />
      </div>
      <div className={s.row}>
        <button disabled={day === 1} onClick={() => pick(day - 1)}>
          ← Earlier
        </button>
        <button disabled={day === 30} onClick={() => pick(day + 1)}>
          Later →
        </button>
      </div>
      <div className={s.calendar}>
        {Array.from(
          {
            length: Math.min(
              31 - start,
              range === "Month" ? 30 : range === "Week" ? 7 : 1,
            ),
          },
          (_, i) => start + i,
        ).map((d) => (
          <button key={d} aria-pressed={d === day} onClick={() => pick(d)}>
            {d}
            {active.some((b) => b.day === d && b.room === room) ? " •" : ""}
          </button>
        ))}
      </div>
      <div className={s.row}>
        <Choices
          label="Resource"
          items={["Studio A", "Studio B"]}
          value={room}
          change={choose}
        />
        <Choices
          label="Customer"
          items={guests}
          value={guest}
          change={select}
        />
      </div>
      <h3>Book a slot · June {day}</h3>
      <div className={s.row}>
        {slots.map((time) => (
          <button
            key={time}
            disabled={active.some(
              (b) => b.day === day && b.room === room && b.time === time,
            )}
            onClick={() =>
              save([{ day, room, guest, time, active: true }, ...bookings])
            }
          >
            {time}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {bookings.map((b, i) => (
          <div className={s.row} key={bookings.length - i}>
            {b.active ? "Confirmed" : "Cancelled"} · June {b.day} · {b.time} ·{" "}
            {b.room} · {b.guest}
            {b.active && (
              <button
                onClick={() =>
                  save(
                    bookings.map((x) =>
                      x === b ? { ...b, active: false } : x,
                    ),
                  )
                }
              >
                Cancel
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
export function Mobile() {
  const [tab, go] = useState("Home"),
    [large, expand] = useState(false),
    [profile, set] = useSession("profile", guests[0]),
    [bookings, book] = useSession<string[]>("bookings", []);
  return (
    <div className={large ? s.full : s.phone}>
      <div className={s.row}>
        <small>STUDIO / CONCEPT</small>
        <button onClick={() => expand(!large)}>
          {large ? "Exit fullscreen" : "Fullscreen"}
        </button>
      </div>
      <h3>Welcome, {profile}</h3>
      <p>{bookings.length} upcoming classes</p>
      <Tabs
        items={["Home", "Browse", "Profile", "Alerts"]}
        value={tab}
        change={go}
      />
      {tab === "Profile" ? (
        <Choices
          value={profile}
          change={set}
          items={guests}
          label="Demo profile"
        />
      ) : tab === "Browse" ? (
        ["08:30 · Pilates", "12:00 · Movement", "16:00 · Balance"].map((x) => (
          <article key={x}>
            <h3>{x}</h3>
            <button
              disabled={bookings.includes(x)}
              onClick={() => book([...bookings, x])}
            >
              {bookings.includes(x) ? "Confirmed" : "Book class"}
            </button>
          </article>
        ))
      ) : bookings.length ? (
        bookings.map((x) => (
          <p key={x}>
            {tab === "Alerts" ? "Booking confirmed · " : ""}
            {x}
          </p>
        ))
      ) : (
        <p>
          {tab === "Home"
            ? "Browse classes to plan your day."
            : "No alerts yet."}
        </p>
      )}
    </div>
  );
}
