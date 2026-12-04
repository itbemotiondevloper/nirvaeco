import { Fragment, type CSSProperties } from "react";
import { CERTIFICATIONS, HERO_LABELS, MARQUEE_ITEMS } from "@/data/site";

export function HeroSection() {
  return (
    <section className="s hero" id="home" data-l="Home">
      <div className="wrap">
        <div className="hero-copy">
          <h1>
            <span className="ln">
              <span style={{ "--d": ".04s" } as CSSProperties}>Sustainable</span>
            </span>
            <span className="ln">
              <span style={{ "--d": ".09s" } as CSSProperties}>
                by <em>nature,</em>
              </span>
            </span>
            <span className="ln">
              <span style={{ "--d": ".14s" } as CSSProperties}>smart by design.</span>
            </span>
          </h1>
          <p className="rv" style={{ "--d": ".18s" } as CSSProperties}>
            Plastic-free food packaging pressed from sugarcane bagasse, engineered to handle hot gravies, microwaves, and freezers before returning cleanly to the earth.
          </p>
          <div
            className="rv"
            style={{ "--d": ".24s", display: "flex", gap: 12, flexWrap: "wrap" } as CSSProperties}
          >
            <a className="btn" href="#hs">
              Explore the range <span>→</span>
            </a>
            <a className="btn o" href="#footer">
              Become a distributor
            </a>
          </div>
          <div className="trust rv" style={{ "--d": ".3s" } as CSSProperties}>
            {CERTIFICATIONS.map((cert) => (
              <img key={cert.alt} src={cert.src} alt={cert.alt} />
            ))}
          </div>
        </div>
        <div
          className="plate rv clip"
          style={{ "--d": ".08s" } as CSSProperties}
          id="plate"
        >
          <i className="cn a" />
          <i className="cn b" />
          <i className="cn c" />
          <i className="cn d" />
          <div className="tilt">
            <img
              className="fl"
              src="/images/hero-clamshell.webp"
              alt="Bagasse clamshell"
            />
          </div>
          {HERO_LABELS.map((label) => (
            <span key={label.text} className="lab" style={label.style}>
              {label.dot ? <i /> : null}
              {label.text}
            </span>
          ))}
        </div>
      </div>
      <div className="tick mono">
        <div id="tk">
          {[0, 1].map((dup) =>
            MARQUEE_ITEMS.map((item) => (
              <Fragment key={`${dup}-${item}`}>
                <span>{item}</span>
                <span>✦</span>
              </Fragment>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
