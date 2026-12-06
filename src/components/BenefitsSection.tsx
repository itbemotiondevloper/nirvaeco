"use client";

import { useState, type CSSProperties } from "react";
import { BENEFITS } from "@/data/site";

const HOTSPOTS = [
  {
    benefit: BENEFITS[2], // Strong & durable
    metric: "HIGH-DENSITY WALL",
    detail: "Rigid molded rim and ribs hold heavy meals without bending or buckling.",
    side: "left",
    pos: { top: "17%", left: "4%" } as CSSProperties,
  },
  {
    benefit: BENEFITS[3], // Oil & water resistant
    metric: "ZERO SOAK-THROUGH",
    detail: "Naturally blocks hot gravies, curries, and cooking oils without plastic liners.",
    side: "left",
    pos: { top: "43%", left: "6%" } as CSSProperties,
  },
  {
    benefit: BENEFITS[4], // Hot & cold foods
    metric: "-20°C TO 220°C",
    detail: "Carries piping-hot mains and chilled salads with zero softening.",
    side: "left",
    pos: { top: "68%", left: "4%" } as CSSProperties,
  },
  {
    benefit: BENEFITS[7], // Takeaway ready
    metric: "DUAL-TAB LOCK",
    detail: "Positive snap-fit hinge locks stay shut from kitchen counter to doorstep.",
    side: "right",
    pos: { top: "17%", right: "4%" } as CSSProperties,
  },
  {
    benefit: BENEFITS[5], // Microwave & freezer
    metric: "OVEN & FREEZER SAFE",
    detail: "Reheat directly in microwaves or store cold with zero warping.",
    side: "right",
    pos: { top: "43%", right: "6%" } as CSSProperties,
  },
  {
    benefit: BENEFITS[6], // Food-grade
    metric: "BRC · ISO · FDA",
    detail: "Thermoformed in Ankleshwar under certified hygienic food-contact controls.",
    side: "right",
    pos: { top: "68%", right: "4%" } as CSSProperties,
  },
];

export function BenefitsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HOTSPOTS[activeIndex];

  return (
    <section className="s ben" id="benefits" data-l="Benefits">
      <div className="wrap">
        <div className="ben-top">
          <h2>
            <span className="ln">
              <span style={{ "--d": ".04s" } as CSSProperties}>
                Strength you can <em>trust.</em>
              </span>
            </span>
          </h2>
          <p className="ben-sub rv" style={{ "--d": ".1s" } as CSSProperties}>
            Built for commercial kitchens and food brands that need rigid, leak-resistant
            tableware without a drop of plastic—from microwave heat to cold delivery.
          </p>
        </div>

        <div className="ben-blueprint clip" style={{ "--d": ".08s" } as CSSProperties}>
          <i className="cn a" />
          <i className="cn b" />
          <i className="cn c" />
          <i className="cn d" />

          <span className="lab ben-spec-tag">
            <i />
            Spec // Bagasse-3C
          </span>

          <div className="ben-center">
            <div className="tilt">
              <img
                className="fl ben-cutout"
                src="/images/prod-3comp-cutout.webp"
                alt="NIRVAECO 3-compartment sugarcane bagasse clamshell"
              />
            </div>
          </div>

          <div className="ben-pins" role="tablist" aria-label="Material engineering callouts">
            {HOTSPOTS.map((item, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={item.benefit.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ben-pin ${item.side}${isActive ? " on" : ""}`}
                  style={item.pos}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                >
                  <span className="ben-pin-ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d={item.benefit.path} />
                    </svg>
                  </span>
                  <span className="ben-pin-copy">
                    <strong>{item.benefit.title}</strong>
                    <span className="mono">{item.metric}</span>
                  </span>
                  <i className="ben-pin-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div key={current.benefit.title} className="ben-readout">
            <span className="ben-readout-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d={current.benefit.path} />
              </svg>
            </span>
            <div className="ben-readout-text">
              <span className="mono">{current.metric}</span>
              <b>{current.benefit.title} — </b>
              <span>{current.detail}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
