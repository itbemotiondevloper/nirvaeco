import type { CSSProperties } from "react";
import { CYCLE_STEPS } from "@/data/site";

export function CycleSection() {
  return (
    <div className="pinw" id="cw" style={{ height: "260vh" }}>
      <div className="pin">
        <section className="s cyc" id="cycle" data-l="Cycle">
          <div className="wrap">
            <h2>
              <span className="ln">
                <span style={{ "--d": ".04s" } as CSSProperties}>Field to compost,</span>
              </span>
              <span className="ln">
                <span style={{ "--d": ".09s" } as CSSProperties}>
                  and back <em>again.</em>
                </span>
              </span>
            </h2>
            <div className="steps" id="steps">
              {CYCLE_STEPS.map((step, i) => (
                <div key={step.title} className="st">
                  <div className="nd" style={{ "--i": i } as CSSProperties}>
                    <svg viewBox="0 0 24 24">
                      <path d={step.path} />
                    </svg>
                  </div>
                  <h3>{step.title}</h3>
                  <span className="mono">{step.subtitle}</span>
                </div>
              ))}
            </div>
            <div className="ret rv" style={{ "--d": ".3s" } as CSSProperties}>
              <span className="chip mono">Back to the earth</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
