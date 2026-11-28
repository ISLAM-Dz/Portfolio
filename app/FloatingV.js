"use client";
import { useEffect, useRef } from "react";
import { bus } from "./motionBus";

// Section anchors for VALERIANO's 3D V scroll choreography.
// Alternates strictly: 01 (RIGHT) -> 02 (LEFT) -> 03 (RIGHT) -> 04 (LEFT) -> 05 (RIGHT)
const ANCHORS = [
  { sel: ".hero-art", side: "HERO", y: 0, s: 1.22, e: 1.0 },
  { sel: "#work .section-heading", side: "RIGHT", y: 0.12, s: 0.24, e: 1.15 },
  { sel: "#services .section-heading", side: "LEFT", y: 0.12, s: 0.22, e: 1.05 },
  { sel: ".skills-section .section-heading", side: "RIGHT", y: 0.10, s: 0.23, e: 1.10 },
  { sel: "#about .section-heading", side: "LEFT", y: 0.10, s: 0.23, e: 1.10 },
  { sel: "#contact .contact-inner", side: "RIGHT", y: 0.12, s: 0.25, e: 1.20 },
  { sel: ".footer", side: "RIGHT", y: -0.35, s: 0.16, e: 0.80 },
];

export default function FloatingV() {
  const ref = useRef(null);

  useEffect(() => {
    let dead = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (dead) return;

      const cv = ref.current;
      if (!cv) return;

      let gl;
      try {
        gl = new THREE.WebGLRenderer({
          canvas: cv,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance"
        });
      } catch {
        return;
      }

      const root = document.documentElement;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

      gl.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 900 ? 1.5 : 2));
      gl.toneMapping = THREE.ACESFilmicToneMapping;

      const sc = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
      cam.position.z = 9;

      // Studio environment with warm reflector panels for metallic highlights
      const env = new THREE.Scene();
      env.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(10, 32, 16),
          new THREE.MeshBasicMaterial({ color: 0x120d08, side: THREE.BackSide })
        )
      );

      [
        [0, 6, 3, 6, 1.2, 0xffe2b0, 1.25],
        [-6, 0, 2, 1.2, 6, 0xffd093, 1.1],
        [6, -1, 3, 1.2, 5, 0xffeccc, 0.9]
      ].forEach(([x, y, z, w, h, c, k]) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(c).multiplyScalar(k),
            side: THREE.DoubleSide
          })
        );
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        env.add(m);
      });

      const pm = new THREE.PMREMGenerator(gl);
      const envTex = pm.fromScene(env).texture;
      sc.environment = envTex;

      // 3D V Monogram shape & extruded geometry
      const sh = new THREE.Shape();
      [
        [-1, 1.2],
        [-0.42, 1.2],
        [0, 0.15],
        [0.42, 1.2],
        [1, 1.2],
        [0.28, -1.2],
        [-0.28, -1.2]
      ].forEach((p, i) => (i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1])));

      const geo = new THREE.ExtrudeGeometry(sh, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 4
      });
      geo.center();

      const mat = new THREE.MeshStandardMaterial({
        color: 0xc9a66b,
        metalness: 1,
        roughness: 0.3
      });
      const v = new THREE.Mesh(geo, mat);
      sc.add(v);

      const key = new THREE.PointLight(0xe0bc80, 14, 25);
      key.position.set(3, 3, 5);
      sc.add(key);

      // Light/dark theme reactivity
      let light = 0;
      const setLook = () => {
        light = root.dataset.theme === "light" ? 1 : 0;
        mat.color.set(light ? 0xa37b45 : 0xc9a66b);
        mat.roughness = light ? 0.3 : 0.26;
        gl.toneMappingExposure = light ? 0.9 : 0.95;
      };
      setLook();
      const mo = new MutationObserver(setLook);
      mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

      // Elements tracking & measurement
      let els = [];
      let tops = [];
      let heroX = 0.4;
      let heroY = 0;

      const refreshElements = () => {
        els = ANCHORS.map((a) => ({ a, el: document.querySelector(a.sel) })).filter((x) => x.el);
      };

      const measure = () => {
        refreshElements();
        tops = els.map(({ a, el }) => {
          const r = el.getBoundingClientRect();
          const cy = r.top + window.scrollY + r.height / 2;
          if (a.side === "HERO") {
            const pageX = r.left + window.scrollX + r.width / 2;
            heroX = (pageX / innerWidth) * 2 - 1;
            heroY = 1 - 2 * (cy / innerHeight);
          }
          return cy;
        });
      };

      const size = () => {
        gl.setSize(innerWidth, innerHeight, false);
        cam.aspect = innerWidth / innerHeight;
        cam.updateProjectionMatrix();
        measure();
      };

      size();
      const ro = new ResizeObserver(measure);
      ro.observe(document.body);
      addEventListener("resize", size);

      const lateTimers = [setTimeout(measure, 1200), setTimeout(measure, 3500)];
      if (document.fonts) document.fonts.ready.then(measure);

      let vis = true;
      let mx = 0;
      let my = 0;
      let raf = 0;

      const onVis = () => (vis = !document.hidden);
      const onMove = (e) => {
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      };

      document.addEventListener("visibilitychange", onVis);
      addEventListener("pointermove", onMove, { passive: true });

      // Calculate anchor resting state based on side (HERO, RIGHT, LEFT) and viewport tier
      const getAnchorState = (anchor, hH) => {
        const { side, y, s, e } = anchor;
        const aspect = cam.aspect;
        const innerW = innerWidth;

        if (side === "HERO") {
          const isMobile = innerW < 768;
          return {
            x: heroX,
            y: heroY,
            z: 0,
            scale: isMobile ? 0.95 : s,
            rotY: 0.12,
            exposure: e,
            opacity: 1,
            side: "HERO"
          };
        }

        const isDesktop = innerW >= 1024;
        const isTablet = innerW >= 768 && innerW < 1024;

        let xRight, xLeft, scaleVal, targetY, rotYVal, opacityVal;

        if (isDesktop) {
          const container = Math.min(1160, innerW - 64);
          const margin = (innerW - container) / 2;
          const marginRatio = margin / innerW;
          xRight = Math.min(0.93, 1 - marginRatio);
          xLeft = Math.max(-0.93, -1 + marginRatio);
          // fit inside the gutter so the V never covers titles, cards or CTAs
          const smax = (0.7 * margin * hH * aspect) / innerW;
          scaleVal = Math.max(0.14, Math.min(s, smax));
          targetY = y;
          // Inward-facing angle: right side angles slightly left, left side angles slightly right
          rotYVal = side === "RIGHT" ? -0.28 : 0.28;
          opacityVal = 1.0;
        } else if (isTablet) {
          xRight = 0.68;
          xLeft = -0.68;
          scaleVal = s * 0.78;
          targetY = y + 0.04;
          rotYVal = side === "RIGHT" ? -0.22 : 0.22;
          opacityVal = 0.95;
        } else {
          // Mobile: graceful, non-intrusive upper-third placement
          xRight = 0.50;
          xLeft = -0.50;
          scaleVal = Math.min(s * 0.55, 0.135);
          targetY = 0.26;
          rotYVal = side === "RIGHT" ? -0.15 : 0.15;
          opacityVal = 0.4;
        }

        return {
          x: side === "RIGHT" ? xRight : xLeft,
          y: targetY,
          z: 0,
          scale: scaleVal,
          rotY: rotYVal,
          exposure: e,
          opacity: opacityVal,
          side
        };
      };

      // Compute scroll-synchronized target state with smootherstep interpolation
      const getTargetState = (pos, hH) => {
        if (!tops.length || !els.length) return null;
        if (pos <= tops[0]) {
          return getAnchorState(els[0].a, hH);
        }
        const lastIdx = tops.length - 1;
        if (pos >= tops[lastIdx]) {
          return getAnchorState(els[lastIdx].a, hH);
        }

        let i = 0;
        while (i < lastIdx && pos >= tops[i + 1]) i++;

        const anchorA = els[i].a;
        const anchorB = els[i + 1].a;
        const stateA = getAnchorState(anchorA, hH);
        const stateB = getAnchorState(anchorB, hH);

        const rawP = (pos - tops[i]) / (tops[i + 1] - tops[i]);
        const p = Math.max(0, Math.min(1, rawP));

        let ease;
        if (i === 0) {
          // Smooth departure from Hero into Section 01
          const u = Math.max(0, Math.min(1, (p - 0.05) / 0.75));
          ease = u * u * (3 - 2 * u);
        } else {
          // Smooth, physics-like quintic transit between sections (active window: 15% to 85%)
          const u = Math.max(0, Math.min(1, (p - 0.15) / 0.70));
          ease = u * u * u * (u * (u * 6 - 15) + 10);
        }

        let x = stateA.x + (stateB.x - stateA.x) * ease;
        let y = stateA.y + (stateB.y - stateA.y) * ease;
        let scale = stateA.scale + (stateB.scale - stateA.scale) * ease;
        let rotY = stateA.rotY + (stateB.rotY - stateA.rotY) * ease;
        let exposure = stateA.exposure + (stateB.exposure - stateA.exposure) * ease;
        let opacity = stateA.opacity + (stateB.opacity - stateA.opacity) * ease;
        let z = 0;

        // Cinematic 3D travel depth: when crossing between sides (RIGHT <-> LEFT),
        // the V arches slightly and dips in Z depth with a subtle perspective scale drop
        if (stateA.side !== stateB.side && stateA.side !== "HERO" && stateB.side !== "HERO") {
          const transitProgress = Math.sin(ease * Math.PI);
          z = -transitProgress * 0.75;
          scale *= 1.0 - transitProgress * 0.09;
          y += Math.sin(ease * Math.PI) * 0.035;
          // ghost the V while it crosses content so it never reads as covering anything
          opacity *= 1 - 0.7 * transitProgress;
        }

        return { x, y, z, scale, rotY, exposure, opacity };
      };

      let cur = null;
      let prevX = 0;
      let smoothedVx = 0;
      let lastT = 0;

      const frame = (t) => {
        raf = requestAnimationFrame(frame);
        if (!vis || !tops.length) return;

        const hH = Math.tan((cam.fov * Math.PI) / 360) * cam.position.z;
        const hW = hH * cam.aspect;
        const pos = scrollY + innerHeight * 0.5;

        const target = getTargetState(pos, hH);
        if (!target) return;

        if (!cur) {
          cur = { ...target };
          prevX = cur.x;
        }

        // Fluid, natural damping
        const dt = Math.min(100, lastT ? t - lastT : 16.7);
        lastT = t;
        const lerpFactor = reduce ? 1.0 : 1 - Math.exp(-dt / 170);
        cur.x += (target.x - cur.x) * lerpFactor;
        cur.y += (target.y - cur.y) * lerpFactor;
        cur.z += (target.z - cur.z) * lerpFactor;
        cur.scale += (target.scale - cur.scale) * lerpFactor;
        cur.rotY += (target.rotY - cur.rotY) * lerpFactor;
        cur.exposure += (target.exposure - cur.exposure) * lerpFactor;
        cur.opacity += (target.opacity - cur.opacity) * lerpFactor;

        // Velocity tracking for natural banking/rolling into turns
        const vx = cur.x - prevX;
        prevX = cur.x;
        smoothedVx += (vx - smoothedVx) * 0.18;

        const bankZ = reduce ? 0 : THREE.MathUtils.clamp(-smoothedVx * 16.0, -0.28, 0.28);
        const yawTravel = reduce ? 0 : THREE.MathUtils.clamp(smoothedVx * 8.0, -0.22, 0.22);

        // Organic idle oscillation & hover breath when stationary
        const idleY = reduce ? 0 : Math.sin(t / 1600) * 0.04;
        const idleRotX = reduce ? 0 : Math.sin(t / 2200) * 0.035;
        const idleRotY = reduce ? 0 : Math.cos(t / 2600) * 0.035;

        // Subtle interactive mouse parallax
        const mouseTiltX = reduce ? 0 : my * 0.14;
        const mouseTiltY = reduce ? 0 : mx * 0.20;

        // hero introduction (driven by GSAP through the shared bus)
        const ib = bus.intro;
        const introK = 1 - ib;
        v.position.set(cur.x * hW, cur.y * hH + idleY - introK * 0.5, cur.z - introK * 1.6);
        v.scale.setScalar(cur.scale * (0.6 + 0.4 * ib));
        v.rotation.x = 0.04 + idleRotX - mouseTiltX;
        v.rotation.y = cur.rotY + idleRotY + mouseTiltY + yawTravel - introK * 2.1;
        v.rotation.z = bankZ;

        // Position key light relative to the V so golden reflections dance on bevels
        key.position.set(v.position.x + (cur.x >= 0 ? 2.5 : -2.5), v.position.y + 2.0, 5.0);
        key.intensity = 8 * cur.exposure;
        mat.envMapIntensity = cur.exposure * (light ? 0.85 : 1.0);
        cv.style.opacity = cur.opacity * Math.min(1, ib * 1.6);

        gl.render(sc, cam);
      };

      raf = requestAnimationFrame(frame);
      root.classList.add("has-3d");

      cleanup = () => {
        cancelAnimationFrame(raf);
        lateTimers.forEach(clearTimeout);
        ro.disconnect();
        mo.disconnect();
        removeEventListener("resize", size);
        removeEventListener("pointermove", onMove);
        document.removeEventListener("visibilitychange", onVis);
        geo.dispose();
        mat.dispose();
        envTex.dispose();
        pm.dispose();
        env.traverse((o) => {
          o.geometry?.dispose();
          o.material?.dispose();
        });
        gl.dispose();
        root.classList.remove("has-3d");
      };
    })();

    return () => {
      dead = true;
      cleanup();
    };
  }, []);

  return <canvas ref={ref} id="v3d" aria-hidden="true" />;
}
