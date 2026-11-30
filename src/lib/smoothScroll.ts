import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function smoothScrollTo(top: number, duration = 0.95) {
  if (activeLenis) {
    activeLenis.scrollTo(top, { duration });
    return;
  }
  window.scrollTo({ top, behavior: "smooth" });
}
