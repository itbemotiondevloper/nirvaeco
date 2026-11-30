"use client";

import type { MouseEvent } from "react";
import { CONTACT_INFO, PRODUCTS } from "@/data/site";
import { smoothScrollTo } from "@/lib/smoothScroll";

export function RangeSection() {
  const handleCardClick = (index: number, e: MouseEvent<HTMLDivElement>) => {
    const fc = e.currentTarget;
    if (
      window.innerWidth <= 900 ||
      fc.classList.contains("on") ||
      (e.target as HTMLElement).closest("a")
    ) {
      return;
    }
    const hs = document.getElementById("hs");
    if (!hs) return;
    const total = hs.offsetHeight - window.innerHeight;
    if (total <= 0) return;
    const top = hs.getBoundingClientRect().top + window.scrollY;
    const stops = [0.02, 0.4, 0.74];
    smoothScrollTo(top + (stops[index] ?? 0.4) * total);
  };

  return (
    <div className="pinw" id="hs" style={{ height: "360vh" }}>
      <div className="pin rg">
        <div className="wrap rgh">
          <h2>The range.</h2>
          <span className="mono" id="hc">
            01 / 04 · Scroll to explore
          </span>
        </div>
        <div className="trk" id="trk">
          {PRODUCTS.map((p, i) => (
            <div
              key={p.n}
              className={`fc${i === 0 ? " on" : ""}`}
              data-card={i}
              onClick={(e) => handleCardClick(i, e)}
            >
              <div className="fl2" inert={i !== 0}>
                <div className="fl2-in">
                  <div className="n mono">
                    <span>
                      {p.n} / 03 · {p.tag}
                    </span>
                    <a
                      className="enq"
                      href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(`Distributor enquiry — ${p.name}`)}`}
                      data-i={p.name}
                    >
                      Enquire →
                    </a>
                  </div>
                  <div className="pm">
                    <img src={p.img} alt={p.name} />
                  </div>
                  <div>
                    <h3>{p.name}</h3>
                    {p.specs.map((s) => (
                      <div key={s.size} className="sp">
                        <span>{s.size}</span>
                        <b>{s.dimensions}</b>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="ph">
                <img src={p.card} alt={p.name} />
              </div>
            </div>
          ))}
          <div className="fc cta">
            <span className="mono">04 · Next step</span>
            <h3>Stock the shelves with something better.</h3>
            <a className="btn" href="#footer">
              Become a distributor <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
