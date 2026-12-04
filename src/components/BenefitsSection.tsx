import type { CSSProperties } from "react";
import { BENEFITS } from "@/data/site";

export function BenefitsSection() {
  const [, , durable, resistant, hotCold, microFreezer, foodGrade, takeaway] = BENEFITS;

  return (
    <section className="s ben" id="benefits" data-l="Benefits">
      <div className="wrap">
        <div className="ben-head">
          <h2>
            <span className="ln">
              <span style={{ "--d": ".04s" } as CSSProperties}>Strength you</span>
            </span>
            <span className="ln">
              <span style={{ "--d": ".09s" } as CSSProperties}>
                can <em>trust.</em>
              </span>
            </span>
          </h2>
          <p className="ben-sub rv" style={{ "--d": ".12s" } as CSSProperties}>
            Built for commercial kitchens and food brands that need rigid, leak-resistant tableware
            without a drop of plastic—holding piping-hot gravies, freezer storage, and takeaway
            delivery before returning cleanly to earth.
          </p>
        </div>

        <div className="ben-grid">
          <div className="ben-photo clip" style={{ "--d": ".08s" } as CSSProperties}>
            <img data-px="" src="/images/benefits-food.webp" alt="Hot meal served in bagasse clamshell" />
            <span className="lab ben-tag">
              <i />
              100% Sugarcane Pulp
            </span>
            <div className="ben-cap">
              <span className="mono">Thermal window</span>
              <b>-20°C to 220°C · Zero plastic lining</b>
            </div>
          </div>

          <div className="ben-bento">
            <div className="ben-card rv" style={{ "--d": ".1s" } as CSSProperties}>
              <div className="ben-ic">
                <svg viewBox="0 0 24 24">
                  <path d={durable.path} />
                </svg>
              </div>
              <div>
                <h3>{durable.title}</h3>
                <p>Rigid walls hold heavy portions without flexing.</p>
              </div>
            </div>

            <div className="ben-card rv" style={{ "--d": ".15s" } as CSSProperties}>
              <div className="ben-ic">
                <svg viewBox="0 0 24 24">
                  <path d={resistant.path} />
                </svg>
              </div>
              <div>
                <h3>{resistant.title}</h3>
                <p>Resists hot oils, sauces, and curries without soak-through.</p>
              </div>
            </div>

            <div className="ben-strip rv" style={{ "--d": ".2s" } as CSSProperties}>
              <div className="ben-strip-item">
                <div className="ben-ic sm">
                  <svg viewBox="0 0 24 24">
                    <path d={hotCold.path} />
                  </svg>
                </div>
                <div>
                  <b>{hotCold.title}</b>
                  <span className="mono">Piping hot to chilled</span>
                </div>
              </div>
              <div className="ben-strip-div" aria-hidden="true" />
              <div className="ben-strip-item">
                <div className="ben-ic sm">
                  <svg viewBox="0 0 24 24">
                    <path d={microFreezer.path} />
                  </svg>
                </div>
                <div>
                  <b>{microFreezer.title}</b>
                  <span className="mono">Reheat &amp; cold storage</span>
                </div>
              </div>
            </div>

            <div className="ben-card rv" style={{ "--d": ".25s" } as CSSProperties}>
              <div className="ben-ic">
                <svg viewBox="0 0 24 24">
                  <path d={foodGrade.path} />
                </svg>
              </div>
              <div>
                <h3>{foodGrade.title}</h3>
                <p>BRC, ISO 9001, ISO 14001 &amp; FDA compliant.</p>
              </div>
            </div>

            <div className="ben-card rv" style={{ "--d": ".3s" } as CSSProperties}>
              <div className="ben-ic">
                <svg viewBox="0 0 24 24">
                  <path d={takeaway.path} />
                </svg>
              </div>
              <div>
                <h3>{takeaway.title}</h3>
                <p>Positive hinge locks built for transit &amp; delivery.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
