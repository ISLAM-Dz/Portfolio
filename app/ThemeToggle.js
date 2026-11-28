"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);
  useEffect(() => { setTheme(document.documentElement.dataset.theme); }, []);
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: light)");
    const onChange = (e) => {
      let saved = null;
      try { saved = localStorage.getItem("vtheme"); } catch {}
      if (!saved) { document.documentElement.dataset.theme = e.matches ? "light" : "dark"; setTheme(e.matches ? "light" : "dark"); }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function apply(next) {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("vtheme", next); } catch {}
    setTheme(next);
  }
  function toggle(e) {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    const r = e.currentTarget.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    if (document.startViewTransition && !reduce) {
      const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      // data-vt tells the background stage to swap images synchronously, so the
      // circular reveal wipes in the matching dark/light background.
      root.dataset.vt = "1";
      const vt = document.startViewTransition(() => apply(next));
      vt.finished.catch(() => {}).finally(() => { delete root.dataset.vt; });
      vt.ready
        .then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
          { duration: 750, easing: "cubic-bezier(.6,.1,.2,1)", pseudoElement: "::view-transition-new(root)" }))
        .catch(() => {});
    } else {
      root.classList.add("tt"); apply(next); setTimeout(() => root.classList.remove("tt"), 550);
    }
  }
  const label = theme === "light" ? "Switch to dark mode" : theme === "dark" ? "Switch to light mode" : "Toggle colour theme";
  return (
    <button id="theme" type="button" onClick={toggle} aria-label={label} title={label}>
      <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" /></svg>
    </button>
  );
}
