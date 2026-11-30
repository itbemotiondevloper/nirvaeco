import type { CSSProperties } from "react";
import { TESTIMONIALS } from "@/data/site";

export function TestimonialsSection() {
  return (
    <section className="s testi" id="testimonials" data-l="Testimonials">
      <div className="wrap">
        <div className="testi-head">
          <h2>
            <span className="ln">
              <span style={{ "--d": ".04s" } as CSSProperties}>Trusted across</span>
            </span>
            <span className="ln">
              <span style={{ "--d": ".09s" } as CSSProperties}>
                <em>real</em> kitchens.
              </span>
            </span>
          </h2>
          <p className="testi-sub rv" style={{ "--d": ".12s" } as CSSProperties}>
            From high-volume cloud kitchens to regional packaging distributors moving away from single-use plastic.
          </p>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((item, i) => (
            <article
              key={item.num}
              className="tcard rv"
              style={{ "--d": `${0.08 + i * 0.06}s` } as CSSProperties}
            >
              <div className="tcard-top">
                <span className="mono">{item.num} · {item.context}</span>
                <span className="tcard-q" aria-hidden="true">“</span>
              </div>
              <blockquote>
                {item.quoteLead}
                <em>{item.quoteEm}</em>
                {item.quoteTail}
              </blockquote>
              <div className="tcard-foot">
                <b>{item.author}</b>
                <span className="mono">{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
