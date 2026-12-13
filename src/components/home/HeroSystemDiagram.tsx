"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, LineChart, Package, Zap } from "lucide-react";
import { InteractiveAvatar3D } from "@/components/InteractiveAvatar3D";

interface HeroSystemDiagramProps {
  avatarUrl?: string | null;
  name?: string;
}

const PIPELINE_STAGES = [
  {
    index: "01",
    domainTag: "ETL",
    title: "Ingest & Automate",
    detail: "Check incoming orders and flag duplicates.",
    icon: Zap,
    iconClasses: "text-primary bg-primary/10 border-primary/20",
    trace: {
      input: "ERP orders + shipping notices",
      engine: "Python + Airflow",
      output: "Clean orders + exception alerts",
    },
  },
  {
    index: "02",
    domainTag: "S&OP",
    title: "Model & Forecast",
    detail: "Estimate demand and set reorder points.",
    icon: Package,
    iconClasses: "text-secondary bg-secondary/10 border-secondary/20",
    trace: {
      input: "Order history + lead times",
      engine: "Safety stock model",
      output: "Reorder queue by SKU",
    },
  },
  {
    index: "03",
    domainTag: "OLAP",
    title: "Decide & Monitor",
    detail: "Track supplier performance in Power BI.",
    icon: LineChart,
    iconClasses: "text-tertiary bg-tertiary/10 border-tertiary/20",
    trace: {
      input: "Orders + supplier deliveries",
      engine: "Power BI + DAX",
      output: "On-time delivery + fill rates",
    },
  },
] as const;

export default function HeroSystemDiagram({ name = "Essa Ahmed" }: HeroSystemDiagramProps) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const traceId = useId();
  const selected = PIPELINE_STAGES[active];

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = PIPELINE_STAGES.length;
    let next: number;
    switch (event.key) {
      case "ArrowDown": next = (index + 1) % count; break;
      case "ArrowUp": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    buttons.current[next]?.focus();
    setActive(next);
  }

  return (
    <section aria-label="Decision systems pipeline" className="pipeline card-elevated overflow-hidden border">
      <div className="flex items-center justify-between gap-2 border-b border-outline-variant/40 px-4 py-3 sm:px-5">
        <h2 className="font-code text-[11px] font-medium uppercase tracking-widest text-on-surface-variant">
          System architecture
        </h2>
        <span className="font-code text-[11px] text-outline">0{active + 1} / 03</span>
      </div>
      <div className="pipeline-grid bg-grid-pattern p-3 sm:p-5">
        {PIPELINE_STAGES.map(({ icon: Icon, ...stage }, index) => (
          <div key={stage.index} className="pipeline-step">
            <button
              type="button"
              ref={(button) => { buttons.current[index] = button; }}
              aria-pressed={index === active}
              aria-controls={traceId}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              onKeyDown={(event) => navigate(event, index)}
              className="pipeline-node relative flex w-full items-center gap-3 rounded-xl border p-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-3"
            >
              <span className={`grid size-8 shrink-0 place-items-center rounded-lg border sm:size-9 ${stage.iconClasses}`}>
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="flex items-center gap-2">
                  <span className="font-code text-[11px] text-outline">{stage.index}</span>
                  <span className="font-display text-sm font-semibold">{stage.title}</span>
                </span>
                <span className="mt-1 hidden text-xs leading-snug text-on-surface-variant sm:block">
                  {stage.detail}
                </span>
              </span>
            </button>
            {index < PIPELINE_STAGES.length - 1 && (
              <div className="pipeline-connector" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <div id={traceId} aria-live="polite" aria-atomic="true" className="pipeline-trace bg-[#0d131f] px-4 py-3 font-code text-[11px] leading-4 text-slate-100 sm:px-5 sm:py-4">
        <div key={selected.index} className="pipeline-readout">
          <div className="mb-2 flex items-center justify-between text-slate-300">
            <span className="uppercase tracking-widest">Stage {selected.index} · {selected.domainTag}</span>
            <span aria-hidden="true" className="flex gap-1">
              {PIPELINE_STAGES.map(({ index }, i) => (
                <span key={index} className={`h-1 w-4 rounded-full ${i <= active ? "bg-emerald-300" : "bg-slate-600"}`} />
              ))}
            </span>
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5">
            <dt className="uppercase text-slate-400">Input</dt>
            <dd>{selected.trace.input}</dd>
            <dt className="uppercase text-slate-400">Engine</dt>
            <dd className="text-sky-200">{selected.trace.engine}</dd>
            <dt className="uppercase text-slate-400">Output</dt>
            <dd className="text-emerald-300">{selected.trace.output}</dd>
          </dl>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 px-4 sm:px-5">
        <div className="flex items-center gap-2 text-xs text-on-surface-variant">
          <InteractiveAvatar3D variant="badge" name={name} />
          Select a stage
        </div>
        <Link href="/lab" className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-primary hover:underline">
          S&amp;OP Lab <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
