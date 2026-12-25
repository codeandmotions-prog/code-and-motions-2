"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight, Check, Pause, Play, Send } from "lucide-react";
import { whatsappHref } from "@/data/aiWorkspace";
import { demoScenarios, type DemoResult, type DemoScenario } from "@/data/aiWorkspaceDemo";
import { Sparkle, WhatsAppIcon } from "./ui";

/**
 * Animated window used on the homepage and on /ai-workspace: a visitor "types" a request, the workspace
 * works on it, and a sample result appears, for each of the six services. All content is sample content.
 *
 * Everything on screen is a pure function of one clock (`t`, in milliseconds, per scenario), so the demo can
 * be paused, resumed and restarted cleanly. The clock only runs while the window is on screen, the tab is
 * visible, and the visitor has not paused it. Visitors who ask for reduced motion get the finished result
 * and no animation. The server renders the calm "ready to type" state, so nothing flashes on load.
 */

const START = 450; // pause before typing starts
const SEND = 480; // send button press
const WORK = 1500; // "working" state
const ROW = 430; // time between result rows appearing
const HOLD = 3600; // how long a finished result stays

type Line = { times: number[]; typedEnd: number; sendEnd: number; workEnd: number; rows: number; total: number };

function rowCount(r: DemoResult) {
  if (r.kind === "findings") return r.items.length + 1;
  if (r.kind === "brief") return r.items.length + 1;
  return 3;
}

const lines: Line[] = demoScenarios.map((s) => {
  const times: number[] = [];
  let acc = START;
  for (let i = 0; i < s.prompt.length; i++) {
    acc += 30 + ((i * 7) % 5) * 8 + (s.prompt[i] === "," ? 120 : 0);
    times.push(acc);
  }
  const typedEnd = acc;
  const sendEnd = typedEnd + SEND;
  const workEnd = sendEnd + WORK;
  const rows = rowCount(s.result);
  return { times, typedEnd, sendEnd, workEnd, rows, total: workEnd + rows * ROW + HOLD };
});

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(motionQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const prefersReduced = () => window.matchMedia(motionQuery).matches;

const levelTone = {
  High: "bg-[#fde8e8] text-[#9b1c1c]",
  Medium: "bg-[#fff1d6] text-[#8a4b00]",
  Low: "bg-[#e8edf5] text-[#38465f]",
} as const;

export default function PromptDemo({ className = "", fit = false }: { className?: string; fit?: boolean }) {
  const reduced = useSyncExternalStore(subscribeMotion, prefersReduced, () => false);
  const [state, setState] = useState({ idx: 0, t: 0 });
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);
  const sparkId = `aw-demo-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const running = inView && tabVisible && !paused && !reduced;

  // Only animate while the window is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // ...and only while the tab is visible.
  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // The clock.
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    let sinceRender = 0;
    const frame = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      sinceRender += dt;
      const cur = stateRef.current;
      let t = cur.t + dt;
      let idx = cur.idx;
      if (t >= lines[idx].total) {
        idx = (idx + 1) % demoScenarios.length;
        t = 0;
        sinceRender = 40;
      }
      stateRef.current = { idx, t };
      if (sinceRender >= 32) {
        sinceRender = 0;
        setState({ idx, t });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const select = useCallback((i: number) => {
    stateRef.current = { idx: i, t: 0 };
    setState({ idx: i, t: 0 });
    setPaused(false);
  }, []);

  // Keep the active chip visible in the phone row (scrolls the row only, never the page).
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.children[state.idx] as HTMLElement | undefined;
    if (row && chip) row.scrollTo({ left: Math.max(0, chip.offsetLeft - 12), behavior: reduced ? "auto" : "smooth" });
  }, [state.idx, reduced]);

  const scenario: DemoScenario = demoScenarios[state.idx];
  const line = lines[state.idx];
  // With reduced motion, show the finished result and nothing moves.
  const t = reduced ? line.total - 1 : state.t;

  let typed = 0;
  while (typed < line.times.length && line.times[typed] <= t) typed++;
  const sending = t >= line.typedEnd && t < line.sendEnd;
  const sent = t >= line.sendEnd;
  const working = sent && t < line.workEnd;
  const rowsShown = t < line.workEnd ? 0 : Math.min(line.rows, Math.floor((t - line.workEnd) / ROW) + 1);
  const workingText = scenario.working[Math.min(scenario.working.length - 1, Math.floor(Math.max(0, t - line.sendEnd) / (WORK / scenario.working.length)))];
  const started = typed > 0 && !sent;
  const rise = reduced ? "" : "aw-rise";

  return (
    <div ref={rootRef} className={`@container relative w-full min-w-0 max-w-full text-(--color-ink) ${className}`}>
      <p className="sr-only">
        Animated example. A visitor types &ldquo;{scenario.prompt}&rdquo; and the workspace returns a sample result. Choose a
        service in the list to see its example, or use the pause button to stop the animation.
      </p>

      <div className="overflow-hidden rounded-[26px] border border-white/70 bg-white shadow-[0_44px_90px_-38px_rgba(73,61,245,0.55)]">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-(--color-line) bg-[#f7f8fc] px-4 py-3">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#ffc94d]" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#3ed17f]" />
          <span className="ml-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-aw-ink-soft">AI Workspace</span>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-aw-green px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#096a36] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <WhatsAppIcon className="h-3 w-3" />
            Need a human?
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
        </div>

        {/* Services: chips on phones, a list on larger screens */}
        <div ref={chipsRef} className="no-scrollbar flex gap-2 overflow-x-auto border-b border-(--color-line) bg-[#fbfbfe] px-3 py-2.5 @lg:hidden">
          {demoScenarios.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => select(i)}
              aria-pressed={i === state.idx}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                i === state.idx ? "border-(--color-ink) bg-(--color-ink) text-white" : "border-(--color-line) bg-white text-aw-ink-soft"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid @lg:grid-cols-[186px_1fr]">
          <aside className="relative hidden border-r border-(--color-line) bg-[#fbfbfe] @lg:block">
            <div className="flex flex-col gap-1 p-3 @lg:absolute @lg:inset-0 @lg:overflow-hidden">
            <div className="mb-2 flex items-center gap-2 px-1.5 py-1">
              <Image src="/images/ai-workspace/cm-mark.png" alt="" width={24} height={24} className="h-6 w-6" />
              <span className="text-[13px] font-bold">Workspace</span>
            </div>
            {demoScenarios.map((s, i) => {
              const active = i === state.idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={active}
                  className={`flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-left text-[12px] font-medium transition-colors ${
                    active
                      ? "bg-white text-(--color-ink) shadow-[0_6px_16px_-10px_rgba(73,61,245,0.6)] ring-1 ring-(--color-line)"
                      : "text-aw-ink-soft hover:bg-white/70"
                  }`}
                >
                  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md text-white" style={{ background: s.gradient }}>
                    <s.Icon size={13} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="truncate">{s.label}</span>
                </button>
              );
            })}
            <div className="mt-3 space-y-2 rounded-2xl border border-(--color-line) bg-white p-3 text-[11px] leading-snug text-aw-ink-soft [@media(max-height:820px)]:hidden">
              <p className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-[3px] h-2 w-2 shrink-0 rounded-full bg-aw-indigo" />
                <span>
                  <strong className="font-semibold text-(--color-ink)">AI studio</strong> answers right here
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-[3px] h-2 w-2 shrink-0 rounded-full bg-aw-green" />
                <span>
                  <strong className="font-semibold text-(--color-ink)">Our team</strong> does the work, on request
                </span>
              </p>
            </div>
            </div>
          </aside>

          <div className="min-w-0">
            {/* Conversation (fixed height so nothing jumps) */}
            <div
              aria-hidden="true"
              data-aw-conv=""
              className={`flex flex-col gap-3 overflow-hidden px-4 pt-4 @lg:px-5 ${fit ? "h-[392px] lg:h-(--aw-conv-h)" : "h-[392px]"}`}
            >
              {!sent && (
                <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                  <span className="relative block">
                    <span className="absolute inset-0 scale-150 rounded-full bg-aw-violet/20 blur-2xl" />
                    <span className="relative block">
                      <Sparkle size={44} id={sparkId} />
                    </span>
                  </span>
                  <p className="text-[17px] font-bold tracking-[-0.01em]">What would you like to do?</p>
                  <p className="max-w-[260px] text-[12px] leading-snug text-aw-muted">
                    {started ? "Typing your request…" : "Type a request. Get a result."}
                  </p>
                </div>
              )}

              {sent && (
                <>
                  <div key={`u-${state.idx}`} className={`${rise} ml-auto max-w-[90%] rounded-2xl rounded-br-md bg-(--color-ink) px-4 py-3 text-[13px] leading-snug text-white`}>
                    {scenario.prompt}
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4f1ff]">
                      <Sparkle size={18} id={`${sparkId}-a`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      {working && (
                        <div className={`${rise} inline-flex items-center gap-2.5 rounded-2xl rounded-tl-md border border-(--color-line) bg-white px-4 py-3 text-[12.5px] text-aw-ink-soft`}>
                          <span className="flex gap-1" aria-hidden="true">
                            {[0, 1, 2].map((d) => (
                              <span key={d} className="aw-dot h-1.5 w-1.5 rounded-full bg-aw-indigo" style={{ animationDelay: `${d * 160}ms` }} />
                            ))}
                          </span>
                          {workingText}
                        </div>
                      )}
                      {rowsShown > 0 && <ResultCard key={`r-${state.idx}`} scenario={scenario} rows={rowsShown} rise={rise} />}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Composer */}
            <div aria-hidden="true" data-aw-composer="" className="mx-4 mb-3 flex h-[62px] items-center gap-2 rounded-2xl border border-(--color-line) bg-white py-1.5 pl-4 pr-1.5 shadow-[0_10px_24px_-18px_rgba(73,61,245,0.5)] @lg:mx-5">
              <p className="min-w-0 flex-1 text-[12.5px] leading-snug">
                {typed > 0 && !sent ? (
                  <>
                    <span className="text-(--color-ink)">{scenario.prompt.slice(0, typed)}</span>
                    {!sending && <span className="aw-caret ml-px inline-block h-[1em] w-px translate-y-[2px] bg-aw-indigo align-baseline" />}
                  </>
                ) : (
                  <span className="text-aw-muted">
                    Describe what you need
                    <span className="aw-caret ml-0.5 inline-block h-[1em] w-px translate-y-[2px] bg-aw-indigo align-baseline" />
                  </span>
                )}
              </p>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-all duration-200 ${
                  sending ? "scale-110 bg-aw-indigo shadow-[0_0_0_6px_rgba(73,61,245,0.18)]" : typed > 0 && !sent ? "bg-aw-indigo" : "bg-(--color-ink)"
                }`}
              >
                <Send size={14} />
              </span>
            </div>

            {/* Footer strip: pause on the left, so nothing important sits under the page's round WhatsApp button */}
            <div className="flex items-center gap-3 border-t border-(--color-line) bg-[#fbfbfe] px-3 py-1.5 text-[11px] text-aw-muted @lg:px-4">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                disabled={reduced}
                aria-label={paused ? "Play the animation" : "Pause the animation"}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 font-semibold text-aw-ink-soft transition-colors hover:bg-white disabled:hidden"
              >
                {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
                {paused ? "Play" : "Pause"}
              </button>
              <span className="truncate">
                {scenario.who === "studio" ? "Sample result · AI studio, at early access" : "Sample brief · our team, on request"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultCard({ scenario, rows, rise }: { scenario: DemoScenario; rows: number; rise: string }) {
  const r = scenario.result;
  return (
    <div className={`${rise} min-w-0 rounded-2xl rounded-tl-md border border-(--color-line) bg-white p-4 shadow-[0_14px_30px_-22px_rgba(73,61,245,0.5)]`}>
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 text-[13px] font-bold leading-tight">{r.name}</p>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] ${
            scenario.who === "studio" ? "bg-[#f4f1ff] text-aw-indigo" : "bg-aw-green/10 text-aw-green"
          }`}
        >
          {scenario.who === "studio" ? "AI studio" : "Our team"}
        </span>
      </div>
      <ResultBody result={r} rows={rows} rise={rise} />
    </div>
  );
}

function ResultBody({ result: r, rows, rise }: { result: DemoResult; rows: number; rise: string }) {
  if (r.kind === "findings") {
    return (
      <>
        <ul className="mt-3 space-y-2.5">
          {r.items.slice(0, rows).map((f) => (
            <li key={f.title} className={`${rise} flex items-start gap-2.5`}>
              <span className={`mt-0.5 shrink-0 rounded-md px-2 py-[3px] text-[10px] font-bold uppercase leading-none tracking-[0.04em] ${levelTone[f.level]}`}>
                {f.level}
              </span>
              <span className="min-w-0 text-[12.5px] leading-snug">
                <span className="font-semibold">{f.title}.</span> <span className="text-aw-ink-soft">{f.fix}</span>
              </span>
            </li>
          ))}
        </ul>
        {rows > r.items.length && (
          <div className={`${rise} mt-4 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] px-4 py-2 text-[12px] font-semibold text-white`}>
            {r.cta}
            <ArrowRight size={13} />
          </div>
        )}
      </>
    );
  }

  if (r.kind === "ad") {
    return (
      <div className="mt-2.5 space-y-2.5">
        <div className={`${rise} flex items-end gap-2.5`}>
          <div
            className="flex aspect-square w-[80px] flex-col justify-between rounded-xl p-2 text-white shadow-[0_12px_24px_-14px_rgba(73,61,245,0.8)]"
            style={{ background: "linear-gradient(145deg,#DA55FC,#493DF5 55%,#00CEFD)" }}
          >
            <span className="text-[9px] font-semibold uppercase tracking-[0.1em] opacity-80">{r.sizes[0]}</span>
            <span className="text-[15px] font-extrabold leading-[1.05] tracking-[-0.02em]">{r.headline}</span>
          </div>
          <div
            className="flex h-[80px] w-[46px] items-end rounded-xl p-1.5 text-white"
            style={{ background: "linear-gradient(180deg,#493DF5,#DA55FC)" }}
          >
            <span className="text-[8px] font-semibold uppercase tracking-[0.1em] opacity-85">{r.sizes[1]}</span>
          </div>
          <div
            className="flex h-[38px] min-w-0 flex-1 items-end rounded-xl p-1.5 text-white"
            style={{ background: "linear-gradient(90deg,#256FFD,#00CEFD)" }}
          >
            <span className="text-[8px] font-semibold uppercase tracking-[0.1em] opacity-85">{r.sizes[2]}</span>
          </div>
        </div>
        {rows > 1 && (
          <p className={`${rise} rounded-xl bg-[#f7f5ff] px-3 py-2 text-[12px] leading-snug text-aw-ink-soft`}>
            <span className="font-semibold text-(--color-ink)">Ad copy.</span> {r.variants[0]}
          </p>
        )}
        {rows > 2 && (
          <div className={`${rise} inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#8731FA] via-[#493DF5] to-[#256FFD] px-4 py-2 text-[12px] font-semibold text-white`}>
            {r.cta}
            <ArrowRight size={13} />
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <ul className="mt-3 space-y-2">
        {r.items.slice(0, rows).map((item) => (
          <li key={item} className={`${rise} flex items-start gap-2.5 text-[12.5px] leading-snug text-aw-ink-soft`}>
            <span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-aw-indigo/10 text-aw-indigo">
              <Check size={10} strokeWidth={3} aria-hidden="true" />
            </span>
            {item}
          </li>
        ))}
      </ul>
      {rows > r.items.length && (
        <div className={`${rise} mt-3.5 flex items-center gap-2.5 rounded-xl border border-aw-green/25 bg-aw-green/[0.08] px-3 py-2.5`}>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#06210f]">
            <WhatsAppIcon className="h-3.5 w-3.5" />
          </span>
          <p className="text-[12px] leading-snug">
            <span className="font-bold text-aw-green">A person replies on WhatsApp.</span>{" "}
            <span className="text-aw-ink-soft">First reply target: 5 minutes.</span>
          </p>
        </div>
      )}
    </>
  );
}
