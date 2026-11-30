import type { CSSProperties } from "react";
import { BEYOND_ROWS } from "@/data/site";

export function BeyondSection() {
  return (
    <section className="s rws" id="rows" data-l="Beyond">
      <div className="wrap">
        <h2>
          <span className="ln">
            <span style={{ "--d": ".04s" } as CSSProperties}>Beyond plastic.</span>
          </span>
          <span className="ln">
            <span style={{ "--d": ".09s" } as CSSProperties}>
              <em>Without</em> the trade-offs.
            </span>
          </span>
        </h2>
        <div className="rws-l" id="rwl">
          {BEYOND_ROWS.map((row, i) => (
            <div
              key={row.title}
              className="row rv"
              style={{ "--d": `${0.08 + i * 0.04}s` } as CSSProperties}
            >
              <span className="mono">0{i + 1}</span>
              <h3>{row.title}</h3>
              <p>{row.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
