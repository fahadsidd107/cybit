"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, Component, type ReactNode } from "react";

import {
  Sun,
  Moon,
  ArrowUpRight,
  AudioLines,
  VolumeX,
  ChevronDown,
  Menu,
  X,
  MessageSquareText,
  Pause,
  Play,
  Search,
} from "lucide-react";
import { sections, catalogues, labs, labUrl, faq } from "./catalogue";
export class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error) {
    console.warn("Optional visual unavailable", error.message);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function Logo({ name = "CYBIT", logo = "" } = {}) {
  return (
    <Link className="brand" href="/" aria-label={name + " home"}>
      {logo ? (
        <Image src={logo} unoptimized alt="" width={40} height={40} />
      ) : (
        <svg viewBox="0 0 56 56" width="40" height="40" aria-hidden>
          <path
            pathLength="100"
            fill="#a855f7"
            d="M37 5H15L3 28l12 23h22l-9-12h-7l-6-11 6-11h7Z"
          />
          <path
            pathLength="100"
            fill="#ff7a18"
            d="M39 13l14 15-14 15-10-10 5-5-5-5Z"
          />
        </svg>
      )}
      {name}
    </Link>
  );
}
const nav: Record<string, string[]> = {
  Services: [
    "services",
    "technologies",
    "pricing",
    "project-estimator",
    "website-review",
  ],
  Solutions: ["solutions", "solution-finder", "digital-assessment"],
  Industries: ["industries"],
  Work: ["work", "labs"],
  Company: [
    "about",
    "team",
    "process",
    "engagement-models",
    "careers",
    "contact",
    "faq",
    "portal",
    "search",
  ],
};
const label = (s: string) =>
  sections[s] ?? s.charAt(0).toUpperCase() + s.slice(1).replaceAll("-", " ");
const defaultAudio = {
  ambient: false,
  electrical: false,
  master: 55,
  music: 35,
  ticks: 45,
  mute: false,
};
type AudioPrefs = typeof defaultAudio;
function audible(p: AudioPrefs) {
  return (
    !p.mute &&
    p.master > 0 &&
    ((p.ambient && p.music > 0) || (p.electrical && p.ticks > 0))
  );
}
function savedAudio(raw: string): AudioPrefs {
  const values = JSON.parse(raw);
  const next = { ...defaultAudio };
  for (const key of ["master", "music", "ticks"] as const)
    if (Number.isFinite(values?.[key]))
      next[key] = Math.max(0, Math.min(100, Math.round(values[key])));
  for (const key of ["mute", "electrical", "ambient"] as const)
    if (typeof values?.[key] === "boolean") next[key] = values[key];
  return next;
}
function Sound() {
  const [prefs, setPrefs] = useState(defaultAudio);
  const [error, setError] = useState(false);
  const lastPulse = useRef(-1);
  const engine = useRef<{
    ctx: AudioContext;
    gain: GainNode;
    bed: GainNode;
  } | null>(null);
  const playing = useRef(false);
  const fail = () => {
    playing.current = false;
    const current = engine.current;
    engine.current = null;
    if (current) void current.ctx.close().catch(() => {});
    setError(true);
  };
  const [armed, arm] = useState(false);
  const update = (change: Partial<AudioPrefs>, resume = false) => {
    const next = { ...prefs, ...change };
    setPrefs(next);
    try {
      localStorage.setItem("cybit-audio", JSON.stringify(next));
    } catch {}
    const requested =
      resume || change.ambient === true || change.electrical === true;
    if (!armed && !requested) return;
    if (!next.ambient && !next.electrical) arm(false);
    else if (requested) arm(true);
    playing.current = audible(next);
    try {
      if (!playing.current || document.hidden) {
        const current = engine.current;
        if (current) {
          current.gain.gain.setValueAtTime(0, current.ctx.currentTime);
          void current.ctx.suspend().catch(fail);
        }
        return;
      }
      if (!engine.current) {
        const ctx = new AudioContext(),
          gain = ctx.createGain(),
          bed = ctx.createGain();
        gain.gain.value = bed.gain.value = 0;
        gain.connect(ctx.destination);
        bed.connect(gain);
        engine.current = { ctx, gain, bed };
        for (const [i, hz] of [110, 164.81, 220.3, 277.18, 329.4].entries()) {
          const wave = ctx.createOscillator(),
            level = ctx.createGain(),
            lfo = ctx.createOscillator(),
            depth = ctx.createGain();
          level.gain.value = 0.032 / (1 + i * 0.25);
          depth.gain.value = 0.014;
          lfo.frequency.value = 0.045 + i * 0.013;
          wave.frequency.value = hz;
          lfo.connect(depth).connect(level.gain);
          wave.connect(level).connect(bed);
          wave.start();
          lfo.start();
        }
      }
      const { ctx, gain, bed } = engine.current;
      if (ctx.state !== "running") void ctx.resume().catch(fail);
      gain.gain.setTargetAtTime(
        next.mute ? 0 : next.master / 100,
        ctx.currentTime,
        0.025,
      );
      bed.gain.setTargetAtTime(
        next.ambient ? next.music / 100 : 0,
        ctx.currentTime,
        0.2,
      );
    } catch {
      fail();
    }
  };
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cybit-audio");
      if (saved) {
        const value = savedAudio(saved);
        queueMicrotask(() => setPrefs(value));
      }
    } catch {}
    return () => {
      playing.current = false;
      void engine.current?.ctx.close().catch(() => {});
      engine.current = null;
    };
  }, []);
  useEffect(() => {
    function pulse() {
      if (
        !engine.current ||
        document.hidden ||
        !playing.current ||
        !prefs.electrical ||
        prefs.ticks === 0 ||
        prefs.mute
      )
        return;
      const { ctx, gain } = engine.current,
        t = ctx.currentTime;
      if (t - lastPulse.current < 0.24 || ctx.state !== "running") return;
      lastPulse.current = t;
      try {
        const wave = ctx.createOscillator(),
          level = ctx.createGain();
        wave.type = "triangle";
        wave.frequency.setValueAtTime(930, t);
        wave.frequency.exponentialRampToValueAtTime(215, t + 0.058);
        level.gain.setValueAtTime(0, t);
        level.gain.linearRampToValueAtTime(
          0.0001 + prefs.ticks * 0.00085,
          t + 0.005,
        );
        level.gain.exponentialRampToValueAtTime(0.00001, t + 0.075);
        wave.connect(level).connect(gain);
        wave.start();
        wave.onended = () => {
          wave.disconnect();
          level.disconnect();
        };
        wave.stop(t + 0.08);
      } catch {
        fail();
      }
    }
    function visibility() {
      const ctx = engine.current?.ctx;
      if (!ctx) return;
      if (document.hidden || !playing.current) void ctx.suspend().catch(fail);
      else void ctx.resume().catch(fail);
    }
    window.addEventListener("cybit-pulse", pulse);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("cybit-pulse", pulse);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [prefs]);
  return (
    <div className="fly sound">
      <b>Sound settings</b>
      {error ? (
        <p>Audio is unavailable in this browser.</p>
      ) : (
        <>
          {(["electrical", "ambient", "mute"] as const).map((k) => (
            <label key={k}>
              {k === "electrical"
                ? "Electrical ticks"
                : k === "ambient"
                  ? "Ambient soundtrack"
                  : "Mute all"}
              <input
                type="checkbox"
                checked={prefs[k]}
                onChange={(e) => update({ [k]: e.target.checked })}
              />
            </label>
          ))}
          {(["master", "music", "ticks"] as const).map((k) => (
            <label key={k}>
              <span>
                {k} {prefs[k]}%
              </span>
              <input
                aria-label={k}
                aria-valuetext={prefs[k] + "%"}
                type="range"
                min="0"
                max="100"
                value={prefs[k]}
                onChange={(e) => update({ [k]: +e.target.value })}
              />
            </label>
          ))}
          {(prefs.ambient || prefs.electrical) && !armed && (
            <button
              className="btn"
              onClick={() => update({ mute: false }, true)}
            >
              Resume audio
            </button>
          )}
        </>
      )}
    </div>
  );
}
export function SearchBox({
  close,
  extras = [],
}: {
  close?: () => void;
  extras?: [string, string][];
}) {
  const [q, setQ] = useState(""),
    [group, setGroup] = useState("");
  const items = [
    ...Object.keys(sections)
      .concat(
        "contact",
        "start-project",
        "book-meeting",
        "website-review",
        "careers",
        "labs",
      )
      .map((s) => [label(s), "/" + s, "Pages"]),
    ...Object.entries(catalogues).flatMap(([k, arr]) =>
      arr.map((x) => [x.name, "/" + k + "/" + x.slug, label(k), x.summary]),
    ),
    ...labs.map((l) => ["CYBIT " + l, labUrl(l), "Labs"]),
    ...faq.map(([title]) => [title, "/faq", "FAQ"]),
    ...extras.map(([name, url]) => [name, url, "Published"]),
  ];
  const hits = items.filter(
    ([n, , g, s]) =>
      (!group || g === group) &&
      (n + " " + (s || "")).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <div className="lookup">
      <input
        aria-label="Search public pages"
        placeholder="Search services, solutions, Labs…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <select
        aria-label="Filter results"
        value={group}
        onChange={(e) => setGroup(e.target.value)}
      >
        <option value="">All categories</option>
        {Array.from(new Set(items.map((i) => i[2]))).map((g) => (
          <option key={g}>{g}</option>
        ))}
      </select>
      {!hits.length && <p>No matching pages. Try a broader term.</p>}
      {hits.map(([name, url, g]) => (
        <Link onClick={close} key={url + name + g} href={url}>
          {name}
          <small>{g}</small>
        </Link>
      ))}
    </div>
  );
}
export function Header({
  sound,
  initialTheme,
  name,
  logo,
  ctaLabel,
  ctaPath,
  showInsights,
}: {
  sound: boolean;
  initialTheme: string;
  name: string;
  logo: string;
  ctaLabel: string;
  ctaPath: string;
  showInsights: boolean;
}) {
  const [open, setOpen] = useState(""),
    [mobile, setMobile] = useState(false),
    [light, setLight] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    header = useRef<HTMLElement>(null);

  function close() {
    setOpen("");
    setMobile(false);
    dialog.current?.close();
  }
  function theme(value: boolean, persist = true) {
    document.documentElement.dataset.theme = value ? "light" : "dark";
    setLight(value);
    try {
      if (persist) localStorage.setItem("theme", value ? "light" : "dark");
    } catch {}
  }
  useEffect(() => {
    try {
      const light = (localStorage.getItem("theme") || initialTheme) === "light";
      queueMicrotask(() => theme(light, false));
    } catch {}
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dialog.current?.showModal();
      }
    }
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [initialTheme]);

  return (
    <header
      className="top"
      ref={header}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap bar">
        <Logo name={name} logo={logo} />
        <nav className={mobile ? "expanded" : ""} aria-label="Main">
          {Object.entries(nav).map(([key, paths]) => {
            const entries = catalogues[paths[0] as keyof typeof catalogues];
            return (
              <div key={key}>
                <button
                  aria-expanded={open === key}
                  onClick={() => setOpen(open === key ? "" : key)}
                >
                  {key}
                  <ChevronDown size={13} />
                </button>
                {open === key && (
                  <div className="fly mega">
                    {paths.map((p) => (
                      <Link key={p} href={"/" + p}>
                        {label(p)} <ArrowUpRight size={15} />
                      </Link>
                    ))}
                    {entries?.slice(0, 6).map((x) => (
                      <Link key={x.slug} href={"/" + paths[0] + "/" + x.slug}>
                        {x.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          {showInsights && <Link href="/insights">Insights</Link>}
        </nav>
        <div className="tools">
          <button
            aria-label="Search"
            className="desktopSearch icon"
            onClick={() => dialog.current?.showModal()}
          >
            <Search size={18} />
          </button>
          <button
            className="icon"
            aria-label="Toggle theme"
            onClick={() => theme(!light)}
          >
            {light ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          {sound && (
            <div className="audio">
              <button
                className="icon"
                aria-label="Sound settings"
                aria-expanded={open === "sound"}
                onClick={() => {
                  setMobile(false);
                  setOpen(open === "sound" ? "" : "sound");
                }}
              >
                {open === "sound" ? (
                  <AudioLines size={19} />
                ) : (
                  <VolumeX size={19} />
                )}
              </button>
              <div hidden={open !== "sound"}>
                <Sound />
              </div>
            </div>
          )}
          <Link className="btn" href={ctaPath}>
            {ctaLabel || "Start a Project"} <ArrowUpRight size={17} />
          </Link>
          <button
            className="hamburger icon"
            aria-label="Menu"
            aria-expanded={mobile}
            onClick={() => {
              setOpen("");
              setMobile(!mobile);
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <dialog className="palette" ref={dialog}>
        <button className="icon" aria-label="Close search" onClick={close}>
          <X />
        </button>
        <SearchBox close={close} />
      </dialog>
    </header>
  );
}
const answers = [
  [
    "Build a product",
    "Choose a workflow first. We can map it to a prototype and then scope a release.",
    "/solution-finder",
    "Find a solution",
    "build|create|product|new|website",
  ],
  [
    "Fix an issue",
    "Describe what happened and how to reproduce it. Please leave out private data.",
    "/services/bug-fixing",
    "Explore repairs",
    "repair|fix|broken|bug",
  ],
  [
    "Estimate costs",
    "Use the estimator to explore scope and indicative costs before requesting a formal proposal.",
    "/project-estimator",
    "Estimate a project",
    "cost|estimate|budget|quote",
  ],
  [
    "View prices",
    "See starting prices and what is billed separately.",
    "/pricing",
    "See pricing",
    "pric|rate",
  ],
  [
    "Explore demos",
    "Try a working concept with fictional data.",
    "/labs",
    "Visit Labs",
    "lab|demo|example",
  ],
  [
    "Talk to CYBIT",
    "Send a brief or request a meeting. A meeting needs confirmation.",
    "/contact",
    "Contact CYBIT",
    "contact|talk|meeting|hello",
  ],
];
export function Assistant({ greeting }: { greeting: string }) {
  const [open, set] = useState(false),
    [chosen, pick] = useState(-1),
    [q, write] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open)
      panel.current
        ?.querySelector<HTMLElement>(".btn,button")
        ?.focus({ preventScroll: true });
  }, [open, chosen]);
  const trigger = useRef<HTMLButtonElement>(null),
    item = answers[chosen];
  function close() {
    set(false);
    trigger.current?.focus();
  }
  return (
    <aside
      className="assistant"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <button
        className="chat"
        ref={trigger}
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <MessageSquareText size={22} />}
      </button>
      {open && (
        <div className="fly" ref={panel}>
          <strong>CYBIT guide</strong>
          <small>Rule-based assistant</small>
          <p aria-live="polite">
            {item?.[1] ??
              (chosen === -2
                ? "Try “pricing”, “repair” or a topic below."
                : greeting)}
          </p>
          {item ? (
            <Link className="btn" onClick={close} href={item[2]}>
              {item[3]} <ArrowUpRight size={16} />
            </Link>
          ) : (
            <div>
              {answers.map(([name], i) => (
                <button key={name} onClick={() => pick(i)}>
                  {name}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const i = answers.findIndex((a) => new RegExp(a[4], "i").test(q));
              pick(i < 0 ? -2 : i);
              write("");
            }}
          >
            <input
              required
              aria-label="Ask the guide"
              placeholder="Type a topic"
              value={q}
              onChange={(e) => write(e.target.value)}
            />
            <button>Ask</button>
          </form>
          <button
            onClick={() => {
              pick(-1);
              write("");
            }}
          >
            Reset
          </button>
        </div>
      )}
    </aside>
  );
}
export function Ticker({
  children,
  duplicate,
  speed,
  reverse,
}: {
  children: ReactNode;
  duplicate: ReactNode;
  speed: number;
  reverse: boolean;
}) {
  const [paused, set] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = rail.current?.firstElementChild as HTMLDivElement | null;
    if (!track) return;
    const size = () => {
      track.style.animationDuration =
        track.scrollWidth / 2 / Math.min(180, Math.max(12, speed)) + "s";
    };
    size();
    const observer = new ResizeObserver(size);
    observer.observe(track);
    return () => observer.disconnect();
  }, [speed]);
  return (
    <section
      aria-label="Technology marquee"
      className={"ticker " + (paused ? "paused" : "")}
    >
      <div
        className="rail"
        ref={rail}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget))
            e.currentTarget.scrollLeft = 0;
        }}
        onTouchStart={() => set(true)}
      >
        <div style={{ animationDirection: reverse ? "reverse" : "normal" }}>
          <div>{children}</div>
          <div aria-hidden>{duplicate}</div>
        </div>
      </div>
      <button
        className="icon"
        aria-label={paused ? "Play marquee" : "Pause marquee"}
        onClick={() => {
          if (rail.current) rail.current.scrollLeft = 0;
          set(!paused);
        }}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </section>
  );
}
