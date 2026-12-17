"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import s from "./labs.module.css";
export const Scope = createContext("");
export function useSession<T>(key: string, initial: T) {
  const storage = useContext(Scope) + key;
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = sessionStorage.getItem(storage);
      if (raw !== null) return JSON.parse(raw) as T;
    } catch {}
    return initial;
  });
  useEffect(() => {
    try {
      sessionStorage.setItem(storage, JSON.stringify(value));
    } catch {}
  }, [storage, value]);
  return [value, setValue] as const;
}
export function Choices({
  items,
  value,
  change,
  label,
}: {
  items: readonly string[];
  value: string;
  change: (v: string) => void;
  label: string;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => change(e.target.value)}>
        {items.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
}
export function Tabs({
  items,
  value,
  change,
}: {
  items: string[];
  value: string;
  change: (v: string) => void;
}) {
  return (
    <div className={s.row}>
      {items.map((x) => (
        <button key={x} aria-pressed={x === value} onClick={() => change(x)}>
          {x}
        </button>
      ))}
    </div>
  );
}
export function Search({
  value,
  change,
}: {
  value: string;
  change: (v: string) => void;
}) {
  return (
    <label>
      Search
      <input
        type="search"
        maxLength={70}
        value={value}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  );
}
export function Stats({ values }: { values: Record<string, ReactNode> }) {
  return (
    <div className={s.stats}>
      {Object.entries(values).map(([k, v]) => (
        <div key={k}>
          <small>{k}</small>
          <strong>{v}</strong>
        </div>
      ))}
    </div>
  );
}
export function matches(text: string, query: string) {
  return text.toLowerCase().includes(query.trim().toLowerCase());
}
export const guests = ["Ari", "Rae", "Miki", "Jo"];
export const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
