"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { QUALITY_PROOFS } from "@/data/site";
import { smoothScrollTo } from "@/lib/smoothScroll";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function WhySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const sideRef = useRef<HTMLDivElement | null>(null);
  const current = QUALITY_PROOFS[activeIndex];

  useEffect(() => {
    const syncScroll = () => {
      const el = pinRef.current;
      if (!el || window.innerWidth <= 900) return;
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const q = clamp(-el.getBoundingClientRect().top / total);
      const next = q < 0.33 ? 0 : q < 0.67 ? 1 : 2;
      setActiveIndex((prev) => (prev === next ? prev : next));
      if (sideRef.current) {
        sideRef.current.style.setProperty("--wp", q.toFixed(4));
      }
    };

    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll);
    syncScroll();
    return () => {
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", syncScroll);
    };
  }, []);

  const handleSelect = (index: number) => {
    if (window.innerWidth <= 900 || !pinRef.current) {
      setActiveIndex(index);
      return;
    }
    const el = pinRef.current;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const stops = [0.04, 0.5, 0.92];
    smoothScrollTo(top + stops[index] * total);
  };

  return (
    <div ref={pinRef} className="pinw why-pin" id="why" style={{ height: "250vh" }}>
      <div className="pin">
        <section className="s why" data-l="Why">
          <div className="wrap">
            <div className="why-stage clip">
              <i className="cn a" />
              <i className="cn b" />
              <i className="cn c" />
              <i className="cn d" />
              <span className="lab why-badge">
                <i />
                {current.badge}
              </span>
              <div className="tilt">
                <img
                  key={current.img}
                  className="fl why-cutout"
                  src={current.img}
                  alt={current.tab}
                />
              </div>
              <div key={current.card} className="why-card-preview">
                <img src={current.card} alt="" />
              </div>
              <div key={current.num} className="why-specs">
                {current.metrics.map((m) => (
                  <div key={m.label} className="why-spec">
                    <span className="mono">{m.label}</span>
                    <b>{m.value}</b>
                  </div>
                ))}
              </div>
            </div>

            <div ref={sideRef} className="why-side">
              <div className="why-head">
                <h2>
                  <span className="ln">
                    <span style={{ "--d": ".04s" } as CSSProperties}>Engineered for</span>
                  </span>
                  <span className="ln">
                    <span style={{ "--d": ".09s" } as CSSProperties}>
                      real <em>food service.</em>
                    </span>
                  </span>
                </h2>
                <div className="why-meta mono">
                  <span>0{activeIndex + 1} / 0{QUALITY_PROOFS.length} · Scroll</span>
                  <i className="why-bar" aria-hidden="true">
                    <b />
                  </i>
                </div>
              </div>
              <div className="why-tabs" role="tablist" aria-label="Product quality standards">
                {QUALITY_PROOFS.map((item, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`why-tab rv${isActive ? " on" : ""}`}
                      style={{ "--d": `${0.08 + i * 0.05}s` } as CSSProperties}
                      onClick={() => handleSelect(i)}
                    >
                      <div className="why-tab-head">
                        <span className="mono">{item.num} · {item.tab}</span>
                        <span className="why-arrow" aria-hidden="true">→</span>
                      </div>
                      <h3>
                        {item.lead} <em>{item.em}</em>
                      </h3>
                      <p>{item.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
