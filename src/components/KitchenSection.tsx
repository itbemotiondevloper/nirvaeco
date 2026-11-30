import type { CSSProperties } from "react";
import { KITCHEN_CHIPS } from "@/data/site";

export function KitchenSection() {
  return (
    <section className="s kit" id="kitchen" data-l="Kitchen">
      <div className="wrap">
        <div className="kimg clip">
          <img data-px="" src="/images/kitchen.webp" alt="" />
          <div className="kt">
            <h2>
              <span className="ln">
                <span style={{ "--d": ".18s" } as CSSProperties}>Made for every</span>
              </span>
              <span className="ln">
                <span style={{ "--d": ".24s" } as CSSProperties}>
                  <em>kitchen.</em>
                </span>
              </span>
            </h2>
            <div className="chips rv" style={{ "--d": ".3s" } as CSSProperties}>
              {KITCHEN_CHIPS.map((chip) => (
                <span key={chip} className="chip">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
