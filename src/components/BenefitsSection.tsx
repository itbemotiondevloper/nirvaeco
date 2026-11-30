import type { CSSProperties } from "react";
import { BENEFITS } from "@/data/site";

export function BenefitsSection() {
  return (
    <section className="s ben" id="benefits" data-l="Benefits">
      <div className="wrap">
        <div className="food clip">
          <img data-px="" src="/images/benefits-food.webp" alt="" />
          <h2>
            <span className="ln">
              <span style={{ "--d": ".16s" } as CSSProperties}>Strength you</span>
            </span>
            <span className="ln">
              <span style={{ "--d": ".22s" } as CSSProperties}>
                can <em>trust.</em>
              </span>
            </span>
          </h2>
        </div>
        <div className="tiles" id="tiles">
          {BENEFITS.map((benefit, i) => (
            <div
              key={benefit.title}
              className="tile rv"
              style={{ "--d": `${0.06 + i * 0.035}s` } as CSSProperties}
            >
              <svg viewBox="0 0 24 24">
                <path d={benefit.path} />
              </svg>
              {benefit.title}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
