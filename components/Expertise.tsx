"use client";

import { useState } from "react";
import { expertise, number } from "@/data/portfolio";
import { Art } from "./ui";

export default function Expertise() {
  const [chosen, choose] = useState<number | null>(null);
  const [hover, preview] = useState<number | null>(null);
  const current = hover ?? chosen;
  return <div className="fields" data-active={current !== null}
    onPointerLeave={() => preview(null)}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) preview(null); }}
    onKeyDown={e => { if (e.key === "Escape") { choose(null); preview(null); } }}>
    {expertise.map(([title, description, art], index) =>
      <div key={title} className="field">
        <button aria-pressed={chosen === index} aria-describedby={`skill-${index}`}
          data-active={current === index}
          onFocus={e => { if (e.currentTarget.matches(":focus-visible")) preview(index); }}
          onPointerEnter={e => { if (e.pointerType === "mouse") preview(index); }}
          onClick={() => { preview(null); choose(chosen === index ? null : index); }}>
          <small aria-hidden="true">{number(index)}</small>{title}
          <span aria-hidden="true">{current === index ? "−" : "+"}</span>
        </button>
        <span id={`skill-${index}`} className="sr-only">{description}</span>
        <div className="sample" aria-hidden="true"><Art name={art} alt="" /></div>
      </div>
    )}
    <div className="hint" aria-live="polite">
      {current === null ? <><span>Hover to explore</span><span>Tap a field to explore</span><small>01 &nbsp; — &nbsp; 04</small></>
        : <p key={current}>{expertise[current][1]}</p>}
    </div>
  </div>;
}
