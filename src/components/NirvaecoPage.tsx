"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenisInstance } from "@/lib/smoothScroll";
import { BenefitsSection } from "./BenefitsSection";
import { BeyondSection } from "./BeyondSection";
import { CycleSection } from "./CycleSection";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { KitchenSection } from "./KitchenSection";
import { Navbar } from "./Navbar";
import { RangeSection } from "./RangeSection";
import { StorySection } from "./StorySection";
import { TestimonialsSection } from "./TestimonialsSection";
import { WhySection } from "./WhySection";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

export function NirvaecoPage() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      lerp: reducedMotion ? 1 : 0.095,
      smoothWheel: !reducedMotion,
      wheelMultiplier: 1,
      anchors: false,
      autoRaf: false,
    });
    setLenisInstance(lenis);

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        lenis.scrollTo(target, { immediate: true });
      }
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }

    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      if (!anchor) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;
      const hash = rawHref.startsWith("/#") ? rawHref.slice(1) : rawHref;
      if (!hash || hash === "#") return;
      const el = document.getElementById(hash.slice(1));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(hash === "#home" ? 0 : el, { duration: reducedMotion ? 0 : 0.95 });
    };
    document.addEventListener("click", onAnchorClick);

    const secs = [...document.querySelectorAll<HTMLElement>(".s:not(.prod)")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.intersectionRatio > 0.12) e.target.classList.add("in");
          else if (e.intersectionRatio < 0.02) e.target.classList.remove("in");
        });
      },
      { threshold: [0, 0.02, 0.12, 0.25] },
    );
    secs.forEach((s) => io.observe(s));

    const tiltCleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>(".tilt").forEach((t) => {
      const st = t.closest<HTMLElement>(".plate,.stage,.why-stage,.ben-blueprint");
      if (!st) return;
      const onMove = (e: MouseEvent) => {
        const r = st.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = `translate(${x * -26}px,${y * -22}px) rotate(${x * 6}deg)`;
      };
      const onLeave = () => {
        t.style.transform = "";
      };
      st.addEventListener("mousemove", onMove);
      st.addEventListener("mouseleave", onLeave);
      tiltCleanups.push(() => {
        st.removeEventListener("mousemove", onMove);
        st.removeEventListener("mouseleave", onLeave);
      });
    });

    const bar = document.getElementById("bar");
    const nav = document.getElementById("nav");
    const hs = document.getElementById("hs");
    const trk = document.getElementById("trk");
    const hc = document.getElementById("hc");
    const pan = [...document.querySelectorAll<HTMLElement>(".prod")];
    const fcs = [...document.querySelectorAll<HTMLElement>("#trk .fc:not(.cta)")];
    const fl2s = fcs.map((fc) => fc.querySelector<HTMLElement>(".fl2"));
    const ctaCard = document.querySelector<HTMLElement>("#trk .fc.cta");
    const cw = document.getElementById("cw");
    const stp = [...document.querySelectorAll<HTMLElement>(".st")];
    const stw = document.getElementById("steps");
    const hw = document.querySelector<HTMLElement>(".hero .wrap");
    const story = document.getElementById("story");
    const stmS = [...document.querySelectorAll<HTMLElement>("#stm span")];
    const pxEls = [...document.querySelectorAll<HTMLElement>("[data-px]")];

    let flW = 376;
    let maxTrkX = 0;
    let lastHcStep = -1;
    let lastScrollY = -1;
    let needsUpdate = true;

    const measure = () => {
      const W = window.innerWidth;
      if (hs && trk && W > 900) {
        const cardW = fcs[0]?.offsetWidth || Math.round(Math.min(780, Math.max(560, W * 0.56)));
        flW = fl2s[0]?.offsetWidth || Math.round((cardW - 28) * 0.5);
        const ctaW = ctaCard?.offsetWidth || 520;
        const totalVisualTrackW = 36 + cardW + 2 * (cardW - flW) + ctaW + 22 * 3 + 36;
        maxTrkX = Math.max(0, totalVisualTrackW - W);
      } else {
        maxTrkX = 0;
      }
      needsUpdate = true;
    };

    const tick = (currentY: number) => {
      const H = window.innerHeight;
      const W = window.innerWidth;
      const d = W > 900;

      // Batch all DOM reads first
      const maxDocScroll = Math.max(1, document.documentElement.scrollHeight - H);
      const storyTop = story ? story.getBoundingClientRect().top : 0;
      const hsTop = hs ? hs.getBoundingClientRect().top : 0;
      const hsHeight = hs ? hs.offsetHeight : 0;
      const cwTop = cw ? cw.getBoundingClientRect().top : 0;
      const cwHeight = cw ? cw.offsetHeight : 0;
      const pxBounds = pxEls.map((el) => {
        const parent = el.parentElement;
        return parent ? parent.getBoundingClientRect() : null;
      });

      // Batch all DOM writes afterward
      if (bar) {
        bar.style.width = `${clamp(currentY / maxDocScroll) * 100}%`;
      }
      if (nav) nav.classList.toggle("sc", currentY > 20);

      pxEls.forEach((im, idx) => {
        const b = pxBounds[idx];
        if (!b) return;
        const py = -(b.top + b.height / 2 - H / 2) * 0.07 - 8;
        im.style.transform = `translate3d(0, ${py.toFixed(2)}px, 0)`;
      });

      const hp = clamp(currentY / H);
      if (hw) {
        hw.style.transform = `translate3d(0, ${(-hp * 60).toFixed(2)}px, 0)`;
        hw.style.opacity = String(1 - hp * 1.15);
      }

      if (story) {
        const sp = clamp((H * 0.9 - storyTop) / (H * 0.38));
        stmS.forEach((w, i) => w.classList.toggle("on", i / stmS.length < sp * 1.1));
      }

      if (d) {
        if (hs && trk && hc && hsHeight > H) {
          const q = clamp(-hsTop / (hsHeight - H));
          const t01 = smoothstep(0.1, 0.34, q);
          const t12 = smoothstep(0.46, 0.7, q);
          const u = [1 - t01, t01 - t12, t12];

          let accClip = 0;
          fcs.forEach((fc, i) => {
            const val = u[i] ?? 0;
            const clipLeft = (1 - val) * flW;
            accClip += clipLeft;

            fc.style.clipPath =
              clipLeft < 0.5 ? "" : `inset(0 0 0 ${clipLeft.toFixed(2)}px round 32px)`;
            fc.style.transform = `translate3d(${(-accClip).toFixed(2)}px, 0, 0)`;

            const fl2 = fl2s[i];
            if (fl2) {
              fl2.style.opacity = clamp((val - 0.14) * 1.4).toFixed(3);
              fl2.style.transform = `translate3d(${((1 - val) * 24).toFixed(2)}px, 0, 0)`;
              fl2.style.pointerEvents = val >= 0.35 ? "auto" : "none";
            }

            const on = val >= 0.5;
            if (fc.classList.contains("on") !== on) {
              fc.classList.toggle("on", on);
              if (fl2) fl2.inert = !on;
            }
          });

          if (ctaCard) {
            ctaCard.style.transform = `translate3d(${(-accClip).toFixed(2)}px, 0, 0)`;
          }

          trk.style.transform = `translate3d(${(-q * maxTrkX).toFixed(2)}px, 0, 0)`;

          const k = q < 0.25 ? 0 : q < 0.58 ? 1 : q < 0.84 ? 2 : 3;
          if (k !== lastHcStep) {
            lastHcStep = k;
            hc.textContent = `0${k + 1} / 04 · Scroll to explore`;
          }
        }

        if (cw && stw && cwHeight > H) {
          const cq = clamp(-cwTop / (cwHeight - H) / 0.7);
          stw.style.setProperty("--p", cq.toFixed(4));
          stp.forEach((s, i) => s.classList.toggle("on", cq >= i / 4 - 0.001));
        }
      } else {
        fcs.forEach((fc, i) => {
          fc.style.clipPath = "";
          fc.style.transform = "";
          fc.classList.add("on");
          const fl2 = fl2s[i];
          if (fl2) {
            fl2.style.opacity = "";
            fl2.style.transform = "";
            fl2.style.pointerEvents = "";
            fl2.inert = false;
          }
        });
        if (ctaCard) ctaCard.style.transform = "";
        if (trk) trk.style.transform = "";
        pan.forEach((p) => p.classList.add("in"));
        stp.forEach((s) => s.classList.add("on"));
        if (stw) stw.style.setProperty("--p", "1");
      }
    };

    const onNativeScroll = () => {
      needsUpdate = true;
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      const y = window.scrollY;
      if (needsUpdate || Math.abs(y - lastScrollY) > 0.05) {
        lastScrollY = y;
        needsUpdate = false;
        tick(y);
      }
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      setLenisInstance(null);
      lenis.destroy();
      io.disconnect();
      tiltCleanups.forEach((fn) => fn());
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onNativeScroll);
    };
  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      <StorySection />
      <RangeSection />
      <BeyondSection />
      <BenefitsSection />
      <CycleSection />
      <WhySection />
      <TestimonialsSection />
      <FaqSection />
      <KitchenSection />
      <Footer />
    </>
  );
}
