"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, RotateCcw } from "lucide-react";
import { Scope } from "./shared";
import { Commerce, Dine, Reserve, Mobile } from "./store";
import { CRM, Desk, Logistics, ERP } from "./business";
import { Property, Analytics, Flow, Chain } from "./explore";
import s from "./labs.module.css";
const subscribe = () => () => {};
const apps = {
  Commerce,
  Dine,
  Reserve,
  Mobile,
  CRM,
  Desk,
  Logistics,
  ERP,
  Property,
  Analytics,
  Flow,
  Chain,
};
export default function Simulator({ name }: { name: keyof typeof apps }) {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const App = apps[name],
    scope = "cybit.lab.v1." + name + ".";
  const [version, reset] = useState(0);
  function clear() {
    try {
      Object.keys(sessionStorage)
        .filter((k) => k.startsWith(scope))
        .forEach((k) => sessionStorage.removeItem(k));
    } catch {}
    reset((v) => v + 1);
  }
  return (
    <section className={s.frame} aria-label={name + " simulation"}>
      <div className={s.bar}>
        <Link href="/labs">
          <ArrowLeft size={14} /> All Labs
        </Link>
        <span>CYBIT {name} · Fictional demo</span>
        <button onClick={clear}>
          <RotateCcw size={15} /> Reset
        </button>
        <Link
          href={"/start-project?service=" + encodeURIComponent("CYBIT " + name)}
        >
          Request similar <ArrowUpRight size={14} />
        </Link>
      </div>
      <div className={s.surface}>
        <Scope.Provider value={scope}>
          {ready ? <App key={version} /> : <p>Loading simulation…</p>}
        </Scope.Provider>
        <span role="status" className={s.sr}>
          {version > 0 ? "Reset simulation " + version : ""}
        </span>
      </div>
    </section>
  );
}
