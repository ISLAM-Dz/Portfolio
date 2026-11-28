"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { bus } from "./motionBus";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * The single DOM-animation engine for VALERIANO.
 *  - GSAP + ScrollTrigger + SplitText: reveals, scrubbed depth, section state
 *  - three.js (FloatingV) keeps its own render loop and reads `bus.intro`
 *  - CSS handles hover/theme states; BackgroundStage handles backgrounds
 * Everything lives in one gsap.context / matchMedia so it reverts cleanly.
 */
const SECTIONS = [
  { id: "home", n: "00", label: "VALERIANO" },
  { id: "work", n: "01", label: "SELECTED WORK" },
  { id: "services", n: "02", label: "WHAT I CAN DO" },
  { id: "toolkit", n: "03", label: "THE TOOLKIT" },
  { id: "about", n: "04", label: "A LITTLE ABOUT ME" },
  { id: "contact", n: "05", label: "HAVE A PROJECT IN MIND?" }
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const noMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups = [];
    let alive = true;

    const reveal = () => root.classList.remove("m-pre", "m-intro");
    const failsafe = setTimeout(reveal, 4500);
    cleanups.push(() => clearTimeout(failsafe));

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      /* ---------- always on: progress, rail, active navigation ---------- */
      const bar = $(".scroll-progress i");
      const railN = $(".rail-n");
      const railL = $(".rail-l");
      const railB = $(".rail-bar b");
      const navLinks = $$(".site-header nav a");

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (s) => bar && gsap.set(bar, { scaleX: s.progress })
      });

      const setActive = (i) => {
        const s = SECTIONS[i];
        if (railN) railN.textContent = s.n;
        if (railL) railL.textContent = s.label;
        if (railB) gsap.to(railB, { scaleX: i / (SECTIONS.length - 1) || 0.02, duration: 0.8, ease: "expo.out", overwrite: true });
        navLinks.forEach((a) => {
          const on = a.getAttribute("href") === `#${s.id}`;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      };
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: i === SECTIONS.length - 1 ? "max" : "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i)
        });
      });
      setActive(0);

      // toolkit connector line (scroll-drawn) – harmless without motion
      const grid = $(".skills-grid");
      if (grid) {
        ScrollTrigger.create({
          trigger: grid,
          start: "top 72%",
          end: "bottom 62%",
          onUpdate: (s) => grid.style.setProperty("--draw", s.progress.toFixed(3))
        });
        $$(".skill-group").forEach((g) =>
          ScrollTrigger.create({
            trigger: g,
            start: "top 70%",
            onEnter: () => g.classList.add("on"),
            onLeaveBack: () => g.classList.remove("on")
          })
        );
      }

      // layout changes (cards opening, fonts, resize) keep triggers honest
      const main = $("main");
      let t = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(t);
        t = setTimeout(() => ScrollTrigger.refresh(), 250);
      });
      main && ro.observe(main);
      cleanups.push(() => { clearTimeout(t); ro.disconnect(); });

      /* ---------- motion layer ---------- */
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        bus.intro = 1;
        reveal();
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ease = "expo.out";
        bus.intro = 0;

        // masked line reveal (autoSplit re-splits on resize and keeps progress)
        const lines = (el, vars = {}, st) =>
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            maskClass: "ln-mask",
            linesClass: "ln",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 115,
                rotationX: -32,
                transformOrigin: "0% 100%",
                duration: 1.25,
                ease,
                stagger: 0.1,
                ...vars,
                ...(st ? { scrollTrigger: { trigger: el, start: "top 86%", once: true } } : { paused: true })
              })
          });

        const up = (targets, trigger, o = {}) => {
          const els = gsap.utils.toArray(targets);
          if (!els.length) return;
          gsap.from(els, {
            y: o.y ?? 34,
            opacity: 0,
            filter: `blur(${o.blur ?? 9}px)`,
            duration: o.d ?? 1.1,
            ease,
            stagger: o.stagger ?? 0.1,
            clearProps: "transform,opacity,filter",
            scrollTrigger: { trigger: trigger || els[0], start: o.start ?? "top 88%", once: true }
          });
        };

        /* hero timeline */
        const h1 = $(".hero h1");
        let h1Tween;
        if (h1) {
          SplitText.create(h1, {
            type: "lines",
            mask: "lines",
            maskClass: "ln-mask",
            linesClass: "ln",
            autoSplit: true,
            onSplit: (self) => {
              h1Tween = gsap.from(self.lines, {
                yPercent: 115,
                rotationX: -32,
                transformOrigin: "0% 100%",
                duration: 1.4,
                ease,
                stagger: 0.14,
                paused: true
              });
              return h1Tween;
            }
          });
        }
        const intro = $(".intro");
        const tl = gsap.timeline({ paused: true, defaults: { ease } });
        tl.set(".hero-kicker,.hero-lede,.hero-actions>*,.hero-meta,.hero-art-caption,.site-header,.announcement", { opacity: 0 })
          .call(reveal)
          .to(intro, { opacity: 0, duration: 0.9, ease: "power2.inOut", onComplete: () => intro && (intro.style.display = "none") }, 0.05)
          .to(bus, { intro: 1, duration: 2.6, ease: "expo.out" }, 0.1)
          .to(".announcement", { opacity: 1, duration: 1 }, 0.25)
          .fromTo(".site-header", { y: -22 }, { y: 0, opacity: 1, duration: 1.1 }, 0.3)
          .fromTo(".hero-kicker", { x: -18 }, { x: 0, opacity: 1, duration: 1 }, 0.45)
          .add(() => h1Tween && h1Tween.play(), 0.55)
          .fromTo(".hero-lede", { y: 26, filter: "blur(9px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, clearProps: "filter,transform" }, 1.0)
          .fromTo(".hero-actions>*", { y: 22 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1, clearProps: "transform" }, 1.15)
          .to(".hero-meta,.hero-art-caption", { opacity: 1, duration: 1.2 }, 1.45);

        // pre-hide in-view reveal targets, then show <main> at that initial state
        const prime = () => {
          const minWait = new Promise((r) => setTimeout(r, root.classList.contains("m-intro") ? 950 : 80));
          const fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1600))]) : Promise.resolve();
          Promise.all([minWait, fonts]).then(() => {
            if (!alive) return;
            ScrollTrigger.refresh();
            tl.play(0);
          });
        };

        /* hero scroll-out (cinematic depth) */
        gsap.to(".hero-copy", {
          yPercent: -10,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: "#home", start: "top top", end: "bottom 15%", scrub: true }
        });

        /* section headings + copy */
        $$(".section-heading").forEach((sh) => {
          up($(".eyebrow", sh), sh, { y: 0, blur: 0, d: 0.9 });
          const h2 = $("h2", sh);
          h2 && lines(h2, {}, true);
          up($(":scope > p", sh), sh, { start: "top 80%" });
        });

        /* 01 work */
        up($$(".filter-row .filter"), ".filter-row", { y: 16, blur: 4, stagger: 0.06, d: 0.9 });
        ScrollTrigger.batch(".showcase", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(els, { y: 70, opacity: 0, filter: "blur(10px)", rotationX: 8, transformPerspective: 1100 },
              { y: 0, opacity: 1, filter: "blur(0px)", rotationX: 0, duration: 1.3, ease, stagger: 0.12, clearProps: "transform,opacity,filter" })
        });
        gsap.set(".showcase", { opacity: 0 });

        /* 02 services */
        ScrollTrigger.batch(".service-card", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(els, { y: 56, opacity: 0, rotationX: 14, transformPerspective: 900 },
              { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease, stagger: 0.13, clearProps: "transform,opacity" })
        });
        gsap.set(".service-card", { opacity: 0 });

        /* 03 toolkit */
        $$(".skill-group").forEach((g) => up($$("b", g), g, { y: 16, blur: 6, stagger: 0.045, d: 0.9, start: "top 86%" }));
        up($(".skills-footnote"), ".skills-footnote", { y: 14, blur: 0 });

        /* 04 about */
        const mark = $(".about-mark");
        if (mark) {
          gsap.from(mark, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: mark, start: "top 86%", once: true } });
          gsap.fromTo(".about-craft-img", { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom top", scrub: true } });
        }
        const lede = $(".about-lede");
        lede && lines(lede, { stagger: 0.08, duration: 1.1 }, true);
        up($(".about-copy"), ".about-copy", { start: "top 86%" });
        up($$(".about-facts>div"), ".about-facts", { y: 24, stagger: 0.14 });

        /* 05 contact */
        const cInner = $(".contact-inner");
        if (cInner) {
          gsap.fromTo(cInner, { "--line": 0 }, { "--line": 1, duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: cInner, start: "top 80%", once: true } });
          up($(".eyebrow", cInner), cInner, { y: 0, blur: 0, d: 0.9, start: "top 80%" });
          const h2 = $("h2", cInner);
          h2 && lines(h2, { duration: 1.5, stagger: 0.14 }, true);
          up($(":scope > p", cInner), cInner, { start: "top 70%" });
          up($$(".contact-actions>*"), cInner, { stagger: 0.14, start: "top 66%" });
          up($(".contact-line"), cInner, { y: 12, blur: 0, start: "top 60%" });
        }

        /* footer */
        up($$(".footer-tagline, .footer > *"), ".footer-wrap", { y: 22, blur: 4, stagger: 0.1, start: "top 96%" });

        prime();

        /* ---------- pointer-driven interactions (fine pointers only) ---------- */
        if (fine) {
          // magnetic buttons
          $$(".button-gold, .nav-contact, .copy-button, #theme").forEach((b) => {
            const xTo = gsap.quickTo(b, "x", { duration: 0.6, ease: "power3" });
            const yTo = gsap.quickTo(b, "y", { duration: 0.6, ease: "power3" });
            const move = (e) => {
              const r = b.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.34);
            };
            const leave = () => { xTo(0); yTo(0); };
            b.addEventListener("pointermove", move);
            b.addEventListener("pointerleave", leave);
            cleanups.push(() => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerleave", leave); gsap.set(b, { clearProps: "x,y" }); });
          });

          // tilt + light for cards (CSS variables, transform lives in CSS)
          const track = (sel, tilt) => {
            const host = $(sel);
            if (!host) return;
            let raf = 0, last = null;
            const apply = () => {
              raf = 0;
              const { card, e } = last;
              const r = card.getBoundingClientRect();
              const mx = (e.clientX - r.left) / r.width - 0.5;
              const my = (e.clientY - r.top) / r.height - 0.5;
              card.style.setProperty("--mx", mx.toFixed(3));
              card.style.setProperty("--my", my.toFixed(3));
              card.style.setProperty("--gx", `${((mx + 0.5) * 100).toFixed(1)}%`);
              card.style.setProperty("--gy", `${((my + 0.5) * 100).toFixed(1)}%`);
              if (tilt) {
                card.style.setProperty("--rx", `${(-my * 6).toFixed(2)}deg`);
                card.style.setProperty("--ry", `${(mx * 8).toFixed(2)}deg`);
              }
            };
            const move = (e) => {
              const card = e.target.closest?.(sel === ".project-grid" ? ".showcase" : ".service-card");
              if (!card) return;
              last = { card, e };
              if (!raf) raf = requestAnimationFrame(apply);
            };
            const out = (e) => {
              const card = e.target.closest?.(sel === ".project-grid" ? ".showcase" : ".service-card");
              if (!card || card.contains(e.relatedTarget)) return;
              ["--mx", "--my", "--rx", "--ry"].forEach((p) => card.style.setProperty(p, "0"));
              card.style.setProperty("--rx", "0deg");
              card.style.setProperty("--ry", "0deg");
            };
            host.addEventListener("pointermove", move);
            host.addEventListener("pointerout", out);
            cleanups.push(() => { cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); host.removeEventListener("pointerout", out); });
          };
          track(".project-grid", false);
          track(".services-grid", true);

          // contact spotlight
          const cs = $(".contact-section");
          if (cs) {
            const mv = (e) => {
              const r = cs.getBoundingClientRect();
              cs.style.setProperty("--cx", `${((e.clientX - r.left) / r.width) * 100}%`);
              cs.style.setProperty("--cy", `${((e.clientY - r.top) / r.height) * 100}%`);
            };
            cs.addEventListener("pointermove", mv);
            cleanups.push(() => cs.removeEventListener("pointermove", mv));
          }

          // refined cursor ring
          const cur = $(".cursor");
          if (cur) {
            const cx = gsap.quickTo(cur, "x", { duration: 0.5, ease: "power3" });
            const cy = gsap.quickTo(cur, "y", { duration: 0.5, ease: "power3" });
            const move = (e) => {
              cx(e.clientX); cy(e.clientY);
              cur.classList.add("is-on");
              const link = e.target.closest?.("a,button,[role=button],.sc-trigger,.filter");
              cur.classList.toggle("is-link", !!link);
              cur.classList.toggle("is-view", !!e.target.closest?.(".sc-trigger"));
            };
            const leave = () => cur.classList.remove("is-on");
            addEventListener("pointermove", move, { passive: true });
            document.documentElement.addEventListener("pointerleave", leave);
            cleanups.push(() => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); });
          }
        }
      });
    });

    return () => {
      alive = false;
      cleanups.forEach((fn) => fn());
      ctx.revert();
      root.classList.remove("m-pre", "m-intro");
    };
  }, []);

  return (
    <>
      <div className="intro" aria-hidden="true">
        <span className="intro-mark">VALERIANO</span>
        <span className="intro-tag">Crafting Digital Excellence.</span>
        <i className="intro-bar" />
      </div>
      <div className="scroll-progress" aria-hidden="true"><i /></div>
      <div className="rail" aria-hidden="true">
        <span className="rail-n">00</span>
        <span className="rail-l">VALERIANO</span>
        <i className="rail-bar"><b /></i>
      </div>
      <div className="cursor" aria-hidden="true"><i /></div>
    </>
  );
}
