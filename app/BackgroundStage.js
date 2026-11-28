"use client";
import { useEffect, useRef } from "react";

/**
 * One persistent, fixed background stage shared by the whole page.
 *
 * - The active section (found with an IntersectionObserver on [data-bg])
 *   decides which image is shown.
 * - Images crossfade through a small rotating pool of layers, so a new image
 *   never replaces one that is still visible.
 * - Theme switches re-resolve the image for the current section. Paired
 *   sections (hero, work) have real dark and light assets; the rest have one
 *   image and are treated with theme-aware veils in CSS.
 * - Parallax is a single CSS variable written from one rAF-throttled listener.
 */

// section key -> image base name + whether it has a dark/light pair
export const BACKGROUNDS = {
  hero: { file: "hero", paired: true },
  work: { file: "work", paired: true },
  services: { file: "services", paired: false },
  toolkit: { file: "toolkit", paired: false },
  about: { file: "about", paired: false },
  contact: { file: "contact", paired: false }
};

const DIR = "/images/bg/";
const LAYERS = 3;
const SETTLE_MS = 110; // ignore sections that are only scrolled past
const small = () => matchMedia("(max-width: 820px)").matches;

function resolve(key, theme) {
  const def = BACKGROUNDS[key] || BACKGROUNDS.hero;
  const name = def.paired ? `${def.file}-${theme === "light" ? "light" : "dark"}` : def.file;
  return `${DIR}${name}${small() ? "-sm" : ""}.webp`;
}

export default function BackgroundStage() {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const root = document.documentElement;
    const layers = Array.from(stage.querySelectorAll(".bg-layer"));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Lighter effects on weaker devices
    const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
    if (weak || small()) stage.dataset.lite = "1";

    const theme = () => (root.dataset.theme === "light" ? "light" : "dark");
    const ready = new Set(); // urls that are decoded and safe to show instantly
    const pending = new Map(); // url -> promise

    const load = (src) => {
      if (ready.has(src)) return Promise.resolve(true);
      if (pending.has(src)) return pending.get(src);
      const p = new Promise((res) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(() => {
            ready.add(src);
            res(true);
          });
        };
        img.onerror = () => res(false); // missing image: keep what is on screen
        img.src = src;
      }).finally(() => pending.delete(src));
      pending.set(src, p);
      return p;
    };

    let section = "hero";
    let shownSrc = null;
    let front = 0; // index of the layer currently on
    let token = 0;
    let settle = 0;

    const apply = (key, instant) => {
      const src = resolve(key, theme());
      stage.dataset.section = key;
      if (src === shownSrc) return;
      const my = ++token;
      const swap = () => {
        if (my !== token) return; // a newer request superseded this one
        const next = (front + 1) % LAYERS;
        const inc = layers[next];
        const out = layers[front];
        if (instant) stage.classList.add("no-anim");
        inc.style.backgroundImage = `url("${src}")`;
        inc.dataset.key = key;
        inc.dataset.kind = BACKGROUNDS[key].paired ? "paired" : "single";
        inc.classList.add("is-on");
        out.classList.remove("is-on");
        front = next;
        shownSrc = src;
        if (instant) {
          void stage.offsetWidth; // commit the end state without animating
          requestAnimationFrame(() => stage.classList.remove("no-anim"));
        }
        // warm the opposite theme so a theme switch never waits on the network
        if (BACKGROUNDS[key].paired) {
          const other = theme() === "light" ? "dark" : "light";
          (window.requestIdleCallback || setTimeout)(() => load(resolve(key, other)));
        }
      };
      if (ready.has(src)) swap();
      else load(src).then((ok) => ok && swap());
    };

    // First paint: the SSR layer already shows the hero via CSS. Pin it inline
    // so a later theme change can't repaint a layer that is fading out.
    const firstSrc = resolve("hero", theme());
    layers[0].style.backgroundImage = `url("${firstSrc}")`;
    layers[0].classList.remove("init");
    layers[0].dataset.key = "hero";
    layers[0].dataset.kind = "paired";
    shownSrc = firstSrc;
    ready.add(firstSrc);
    load(firstSrc);
    load(resolve("hero", theme() === "light" ? "dark" : "light"));

    // Active section = the one under the middle of the viewport
    const targets = Array.from(document.querySelectorAll("[data-bg]"));
    const visible = new Map();
    const pick = () => {
      let best = null;
      let bestRatio = 0;
      visible.forEach((ratio, el) => {
        if (ratio > bestRatio) {
          best = el;
          bestRatio = ratio;
        }
      });
      if (!best) return;
      const key = best.dataset.bg;
      if (key === section) return;
      section = key;
      clearTimeout(settle);
      settle = setTimeout(() => apply(section, false), reduce ? 0 : SETTLE_MS);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
        pick();
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: [0, 1] }
    );
    targets.forEach((t) => io.observe(t));

    // Theme switch: swap to the matching image for the section on screen.
    // During the circular view-transition the swap must be synchronous.
    const mo = new MutationObserver(() => {
      clearTimeout(settle);
      const vt = root.dataset.vt === "1";
      apply(section, vt);
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    // Very slow parallax (one listener, one CSS variable)
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        // bounded drift: never exceeds the layer overscan (4% of viewport height)
        stage.style.setProperty("--py", `${(-0.04 * innerHeight * Math.tanh(window.scrollY / 2500)).toFixed(1)}px`);
      });
    };
    if (!reduce) addEventListener("scroll", onScroll, { passive: true });

    // Viewport crossing the mobile breakpoint needs the other file size
    const mq = matchMedia("(max-width: 820px)");
    const onBp = () => {
      shownSrc = null;
      apply(section, true);
    };
    mq.addEventListener("change", onBp);

    return () => {
      clearTimeout(settle);
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      mq.removeEventListener("change", onBp);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="bg-stage" ref={stageRef} data-section="hero" aria-hidden="true">
      <div className="bg-layer is-on init" data-key="hero" data-kind="paired" />
      <div className="bg-layer" />
      <div className="bg-layer" />
      <div className="bg-veil" />
    </div>
  );
}
