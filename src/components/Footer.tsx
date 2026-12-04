"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONTACT_INFO, PRODUCTS } from "@/data/site";

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="ft" id="footer">
      <div className="wrap">
        <div className="ft-top">
          <div className="ft-brand">
            <a className="ft-logo" href="/#home">
              <img
                id="ft-logo"
                src="/images/nirvaeco-transparent.png"
                width={96}
                height={64}
                alt="NIRVAECO"
              />
            </a>
            <p className="ft-tag">
              Sustainable by <em>nature,</em> smart by design.
            </p>
            <a
              className="btn"
              href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent("Distributor enquiry")}`}
            >
              Become a distributor <span>→</span>
            </a>
          </div>
          <div>
            <p className="mono ft-hd">Explore</p>
            <ul className="ft-list" role="list">
              <li>
                <a href="/#home">Home</a>
              </li>
              <li>
                <a href="/#story">About</a>
              </li>
              <li>
                <a href="/#hs">Products</a>
              </li>
              <li>
                <a href="/#benefits">Benefits</a>
              </li>
              <li>
                <a href="/#why">Quality</a>
              </li>
              <li>
                <a href="/#testimonials">Testimonials</a>
              </li>
              <li>
                <a href="/#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mono ft-hd">Products</p>
            <ul className="ft-list" role="list">
              {PRODUCTS.map((p) => (
                <li key={p.n}>
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(`Distributor enquiry — ${p.name}`)}`}
                    data-i={p.name}
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono ft-hd">Get in touch</p>
            <ul className="ft-list" role="list">
              <li>
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </li>
              <li>
                <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
              </li>
              <li className="ft-loc">
                GIDC, Ankleshwar,
                <br />
                Gujarat, India
              </li>
            </ul>
          </div>
        </div>
        <div className="ft-bot mono">
          <span>
            © 2024–<span id="yr" suppressHydrationWarning>{year}</span> NIRVAECO · Est. 2024
          </span>
          <span>Plastic-free · Plant-based · Compostable</span>
          <div className="ft-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
