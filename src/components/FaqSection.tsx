"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import { FAQS } from "@/data/site";

export function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (index: number, e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setActiveIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="s faq" id="faq" aria-labelledby="faq-heading">
      <div className="wrap">
        <div className="faq-left">
          <h2 id="faq-heading">
            <span className="ln">
              <span style={{ "--d": ".04s" } as CSSProperties}>Questions,</span>
            </span>
            <span className="ln">
              <span style={{ "--d": ".09s" } as CSSProperties}>
                <em>answered.</em>
              </span>
            </span>
          </h2>
          <p className="rv" style={{ "--d": ".14s" } as CSSProperties}>
            Everything buyers and distributors ask before replacing plastic packaging with sugarcane bagasse.
          </p>
          <div className="rv" style={{ "--d": ".2s" } as CSSProperties}>
            <a className="btn o" href="#footer">
              Ask our team <span>→</span>
            </a>
          </div>
        </div>
        <div className="faq-list">
          {FAQS.map((item, i) => (
            <details
              key={item.question}
              className="faq-item rv"
              style={{ "--d": `${0.06 + i * 0.04}s` } as CSSProperties}
              open={i === activeIndex}
            >
              <summary onClick={(e) => handleToggle(i, e)}>
                <span className="faq-num mono">0{i + 1}</span>
                <span className="faq-q">{item.question}</span>
              </summary>
              <div className="faq-ans">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
