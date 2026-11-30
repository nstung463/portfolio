"use client";

import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { useId, useRef, useState } from "react";
import { careerConstellations } from "../data/career-constellations";
import { cn } from "@/lib/utils";

const starShapes = [
  [[-32, 13], [-19, -21], [0, 0], [24, -27], [38, 9]],
  [[-36, 12], [-25, -24], [0, 0], [25, -27], [38, 9]],
  [[-37, -7], [-17, 24], [0, 0], [15, -30], [39, -11]],
  [[-35, 21], [-29, -18], [0, 0], [27, -20], [35, 17]],
  [[-34, -24], [-21, 14], [0, 0], [28, 20], [38, -12]],
  [[-33, 18], [-24, -20], [0, 0], [24, -26], [36, 13]],
  [[-36, 15], [-18, -16], [0, 0], [22, 15], [38, -20]],
];

export function ExperienceSection() {
  const [selected, setSelected] = useState(5);
  const starsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const panelId = useId();
  const current = careerConstellations[selected];

  function select(index: number, focus = false) {
    const next = (index + careerConstellations.length) % careerConstellations.length;
    setSelected(next);
    if (focus) starsRef.current[next]?.focus();
  }

  return (
    <section id="experience" aria-labelledby="career-heading" className="career-atlas relative overflow-hidden py-20 sm:py-28">
      <div className="relative mx-auto max-w-6xl px-5">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--feature-accent)] uppercase">03 · A career in constellations</p>
            <h2 id="career-heading" className="section-heading mt-4 text-4xl sm:text-6xl">Work, written in the stars.</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-foreground/70">From seeing the world to building agents that act in it. Seven projects, one connected journey.</p>
          </div>
          <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-foreground/60 uppercase"><Compass className="size-4" aria-hidden /> Select a constellation to explore</p>
        </header>

        <div className="mt-10 grid overflow-hidden rounded-[1.75rem] border border-foreground/15 lg:grid-cols-[1.5fr_1fr]">
          <div className="career-sky relative min-w-0 overflow-hidden">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {Array.from({ length: 65 }, (_, i) => (
                <span key={i} className="absolute rounded-full bg-current" style={{ left: `${(i * 37 + 11) % 100}%`, top: `${(i * 23 + 7) % 100}%`, width: i % 5 === 0 ? 3 : 1.5, height: i % 5 === 0 ? 3 : 1.5, opacity: i % 5 === 0 ? 0.45 : 0.18 }} />
              ))}
            </div>
            <div className="relative flex items-center justify-between px-6 pt-6 font-mono text-[9px] tracking-[0.16em] text-foreground/55 uppercase">
              <span>Celestial field notes / 001—007</span><Sparkles className="size-4" aria-hidden />
            </div>
            <div className="overflow-x-auto">
              <div className="career-map relative h-[510px] min-w-[590px] overflow-hidden">
                <svg aria-hidden className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 1000 650" preserveAspectRatio="none">
                  <path d="M110 390 C145 350 185 169 250 169 S340 345 390 345 S455 150 510 150 S585 325 640 325 S715 202 770 202 S835 423 880 423" className="career-orbit" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 7" />
                  {careerConstellations.map((item, index) => (
                    <g key={item.name} transform={`translate(${item.x * 10} ${item.y * 6.5}) rotate(${index * 19 - 30})`} className={cn("career-constellation", index === selected && "is-selected")}>
                      <polyline points={starShapes[index].map(([x, y]) => `${x * 1.5},${y * 1.5}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.3" />
                      {starShapes[index].map(([x, y], i) => <circle key={i} cx={x * 1.5} cy={y * 1.5} r={i === 2 ? 4 : 2.5} fill="currentColor" />)}
                    </g>
                  ))}
                </svg>
                {careerConstellations.map((item, index) => (
                  <button
                    key={item.name}
                    ref={el => { starsRef.current[index] = el; }}
                    type="button"
                    aria-pressed={selected === index}
                    aria-controls={panelId}
                    aria-label={`${item.name}, ${item.period}${item.patent ? ", US patent application" : ""}`}
                    onClick={() => select(index)}
                    onKeyDown={event => {
                      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
                        event.preventDefault();
                        select(event.key === "Home" ? 0 : event.key === "End" ? careerConstellations.length - 1 : index + (event.key === "ArrowRight" ? 1 : -1), true);
                      }
                    }}
                    className={cn("career-star group absolute flex w-32 -translate-x-1/2 -translate-y-6 flex-col items-center rounded-lg px-1 pb-2 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary", selected === index && "is-selected")}
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  >
                    <span aria-hidden className="career-star-core relative grid size-12 place-items-center"><span className="text-[28px] leading-none">✦</span></span>
                    <span className="mt-2 text-xs font-semibold tracking-wide">{item.name}</span>
                    <span className="mt-1 font-mono text-[9px] tracking-[0.08em] opacity-65">{item.epoch}</span>
                    {item.patent && <span className="mt-1.5 rounded-full border border-current/30 px-2 py-0.5 font-mono text-[8px] tracking-widest uppercase">US patent filed</span>}
                  </button>
                ))}
                <span aria-hidden className="absolute bottom-3 left-6 font-mono text-[9px] tracking-[0.16em] text-foreground/45 uppercase">2024 → Present · A connected journey</span>
              </div>
            </div>
            <div className="relative flex items-center justify-between border-t border-foreground/10 px-6 py-4 text-[10px] text-foreground/60">
              <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary" /> Selected star</span>
              <span className="font-mono">← → to travel <span className="ml-2 lg:hidden">· swipe map</span></span>
            </div>
          </div>

          <div id={panelId} role="region" aria-label="Selected project details" className="career-dossier relative flex min-w-0 flex-col border-t border-foreground/15 p-6 sm:p-8 lg:border-t-0 lg:border-l">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.15em] uppercase">
              <span className="text-foreground/55">Constellation / {String(selected + 1).padStart(2, "0")}</span>
              {current.period.includes("Present") && <span className="flex items-center gap-1.5 text-[var(--feature-accent)]"><span className="size-1.5 rounded-full bg-current" /> In orbit · Now</span>}
            </div>
            <div key={current.name} className="career-detail mt-8 flex flex-1 flex-col">
              <p className="font-mono text-[10px] tracking-wide text-[var(--feature-accent)]">{current.period}</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">{current.name}</h3>
              <p className="mt-2 text-sm text-foreground/75">{current.role}</p>
              <div className="mt-5 flex flex-wrap gap-2">{current.facts.map(fact => <span key={fact} className="rounded-full border border-foreground/15 px-2.5 py-1 text-[10px] text-foreground/75">{fact}</span>)}</div>
              <ul className="my-6 space-y-3 border-t border-foreground/12 pt-6 text-sm leading-6 text-foreground/80">{current.points.map(point => <li key={point} className="flex gap-2.5"><ArrowDownRight aria-hidden className="mt-1 size-3.5 shrink-0 text-[var(--feature-accent)]" /><span>{point}</span></li>)}</ul>
              <div className="mt-auto flex flex-wrap gap-2">{current.stack.map(tech => <span key={tech} className="rounded bg-foreground/5 px-2 py-1 font-mono text-[9px] text-foreground/60">{tech}</span>)}</div>
              <a href={current.patent ?? `#project-${current.projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} target={current.patent ? "_blank" : undefined} rel={current.patent ? "noreferrer" : undefined} className="mt-6 inline-flex w-fit items-center gap-2 rounded-sm border-b border-current/30 pb-1 text-xs font-semibold text-[var(--feature-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{current.patent ? "US20260189519A1 · View patent application" : "Explore project & demos"}<ArrowUpRight aria-hidden className="size-3.5" /></a>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-foreground/12 pt-4">
              <button type="button" onClick={() => select(selected - 1)} className="career-travel"><ArrowLeft aria-hidden className="size-3.5" /> Previous</button>
              <span aria-live="polite" className="sr-only">{current.name}, {current.period}</span>
              <button type="button" onClick={() => select(selected + 1)} className="career-travel">Next <ArrowRight aria-hidden className="size-3.5" /></button>
            </div>
          </div>
        </div>

        <nav aria-label="Career chronology" className="mt-6 flex overflow-x-auto pb-3">
          {careerConstellations.map((item, index) => <button type="button" key={item.name} aria-pressed={selected === index} onClick={() => select(index)} className={cn("career-epoch relative min-w-32 flex-1 border-t px-3 pt-4 pb-2 text-left focus-visible:outline-2 focus-visible:outline-primary", selected === index ? "border-primary text-foreground" : "border-foreground/15 text-foreground/55")}><span aria-hidden className={cn("absolute -top-1 left-3 size-2 rounded-full", selected === index ? "bg-primary shadow-[0_0_12px_var(--primary)]" : "bg-muted-foreground")} /><span className="block font-mono text-[9px]">{item.epoch}</span><span className="mt-1 block text-[11px] font-medium">{item.name}</span></button>)}
        </nav>
        <p className="mt-2 font-mono text-[9px] leading-5 text-foreground/50">Dates follow project start dates where available. Year-only milestones are placed approximately; ongoing projects overlap.</p>
      </div>
    </section>
  );
}
