(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/BackgroundStage.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BACKGROUNDS",
    ()=>BACKGROUNDS,
    "default",
    ()=>BackgroundStage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const BACKGROUNDS = {
    hero: {
        file: "hero",
        paired: true
    },
    work: {
        file: "work",
        paired: true
    },
    services: {
        file: "services",
        paired: false
    },
    toolkit: {
        file: "toolkit",
        paired: false
    },
    about: {
        file: "about",
        paired: false
    },
    contact: {
        file: "contact",
        paired: false
    }
};
const DIR = "/images/bg/";
const LAYERS = 3;
const SETTLE_MS = 110; // ignore sections that are only scrolled past
const small = ()=>matchMedia("(max-width: 820px)").matches;
function resolve(key, theme) {
    const def = BACKGROUNDS[key] || BACKGROUNDS.hero;
    const name = def.paired ? `${def.file}-${theme === "light" ? "light" : "dark"}` : def.file;
    return `${DIR}${name}${small() ? "-sm" : ""}.webp`;
}
function BackgroundStage() {
    _s();
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BackgroundStage.useEffect": ()=>{
            const stage = stageRef.current;
            if (!stage) return;
            const root = document.documentElement;
            const layers = Array.from(stage.querySelectorAll(".bg-layer"));
            const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
            // Lighter effects on weaker devices
            const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
            if (weak || small()) stage.dataset.lite = "1";
            const theme = {
                "BackgroundStage.useEffect.theme": ()=>root.dataset.theme === "light" ? "light" : "dark"
            }["BackgroundStage.useEffect.theme"];
            const ready = new Set(); // urls that are decoded and safe to show instantly
            const pending = new Map(); // url -> promise
            const load = {
                "BackgroundStage.useEffect.load": (src)=>{
                    if (ready.has(src)) return Promise.resolve(true);
                    if (pending.has(src)) return pending.get(src);
                    const p = new Promise({
                        "BackgroundStage.useEffect.load.p": (res)=>{
                            const img = new Image();
                            img.decoding = "async";
                            img.onload = ({
                                "BackgroundStage.useEffect.load.p": ()=>{
                                    (img.decode ? img.decode() : Promise.resolve()).catch({
                                        "BackgroundStage.useEffect.load.p": ()=>{}
                                    }["BackgroundStage.useEffect.load.p"]).then({
                                        "BackgroundStage.useEffect.load.p": ()=>{
                                            ready.add(src);
                                            res(true);
                                        }
                                    }["BackgroundStage.useEffect.load.p"]);
                                }
                            })["BackgroundStage.useEffect.load.p"];
                            img.onerror = ({
                                "BackgroundStage.useEffect.load.p": ()=>res(false)
                            })["BackgroundStage.useEffect.load.p"]; // missing image: keep what is on screen
                            img.src = src;
                        }
                    }["BackgroundStage.useEffect.load.p"]).finally({
                        "BackgroundStage.useEffect.load.p": ()=>pending.delete(src)
                    }["BackgroundStage.useEffect.load.p"]);
                    pending.set(src, p);
                    return p;
                }
            }["BackgroundStage.useEffect.load"];
            let section = "hero";
            let shownSrc = null;
            let front = 0; // index of the layer currently on
            let token = 0;
            let settle = 0;
            const apply = {
                "BackgroundStage.useEffect.apply": (key, instant)=>{
                    const src = resolve(key, theme());
                    stage.dataset.section = key;
                    if (src === shownSrc) return;
                    const my = ++token;
                    const swap = {
                        "BackgroundStage.useEffect.apply.swap": ()=>{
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
                                requestAnimationFrame({
                                    "BackgroundStage.useEffect.apply.swap": ()=>stage.classList.remove("no-anim")
                                }["BackgroundStage.useEffect.apply.swap"]);
                            }
                            // warm the opposite theme so a theme switch never waits on the network
                            if (BACKGROUNDS[key].paired) {
                                const other = theme() === "light" ? "dark" : "light";
                                (window.requestIdleCallback || setTimeout)({
                                    "BackgroundStage.useEffect.apply.swap": ()=>load(resolve(key, other))
                                }["BackgroundStage.useEffect.apply.swap"]);
                            }
                        }
                    }["BackgroundStage.useEffect.apply.swap"];
                    if (ready.has(src)) swap();
                    else load(src).then({
                        "BackgroundStage.useEffect.apply": (ok)=>ok && swap()
                    }["BackgroundStage.useEffect.apply"]);
                }
            }["BackgroundStage.useEffect.apply"];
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
            const pick = {
                "BackgroundStage.useEffect.pick": ()=>{
                    let best = null;
                    let bestRatio = 0;
                    visible.forEach({
                        "BackgroundStage.useEffect.pick": (ratio, el)=>{
                            if (ratio > bestRatio) {
                                best = el;
                                bestRatio = ratio;
                            }
                        }
                    }["BackgroundStage.useEffect.pick"]);
                    if (!best) return;
                    const key = best.dataset.bg;
                    if (key === section) return;
                    section = key;
                    clearTimeout(settle);
                    settle = setTimeout({
                        "BackgroundStage.useEffect.pick": ()=>apply(section, false)
                    }["BackgroundStage.useEffect.pick"], reduce ? 0 : SETTLE_MS);
                }
            }["BackgroundStage.useEffect.pick"];
            const io = new IntersectionObserver({
                "BackgroundStage.useEffect": (entries)=>{
                    entries.forEach({
                        "BackgroundStage.useEffect": (e)=>visible.set(e.target, e.isIntersecting ? e.intersectionRatio : 0)
                    }["BackgroundStage.useEffect"]);
                    pick();
                }
            }["BackgroundStage.useEffect"], {
                rootMargin: "-48% 0px -48% 0px",
                threshold: [
                    0,
                    1
                ]
            });
            targets.forEach({
                "BackgroundStage.useEffect": (t)=>io.observe(t)
            }["BackgroundStage.useEffect"]);
            // Theme switch: swap to the matching image for the section on screen.
            // During the circular view-transition the swap must be synchronous.
            const mo = new MutationObserver({
                "BackgroundStage.useEffect": ()=>{
                    clearTimeout(settle);
                    const vt = root.dataset.vt === "1";
                    apply(section, vt);
                }
            }["BackgroundStage.useEffect"]);
            mo.observe(root, {
                attributes: true,
                attributeFilter: [
                    "data-theme"
                ]
            });
            // Very slow parallax (one listener, one CSS variable)
            let raf = 0;
            const onScroll = {
                "BackgroundStage.useEffect.onScroll": ()=>{
                    if (raf) return;
                    raf = requestAnimationFrame({
                        "BackgroundStage.useEffect.onScroll": ()=>{
                            raf = 0;
                            // bounded drift: never exceeds the layer overscan (4% of viewport height)
                            stage.style.setProperty("--py", `${(-0.04 * innerHeight * Math.tanh(window.scrollY / 2500)).toFixed(1)}px`);
                        }
                    }["BackgroundStage.useEffect.onScroll"]);
                }
            }["BackgroundStage.useEffect.onScroll"];
            if (!reduce) addEventListener("scroll", onScroll, {
                passive: true
            });
            // Viewport crossing the mobile breakpoint needs the other file size
            const mq = matchMedia("(max-width: 820px)");
            const onBp = {
                "BackgroundStage.useEffect.onBp": ()=>{
                    shownSrc = null;
                    apply(section, true);
                }
            }["BackgroundStage.useEffect.onBp"];
            mq.addEventListener("change", onBp);
            return ({
                "BackgroundStage.useEffect": ()=>{
                    clearTimeout(settle);
                    cancelAnimationFrame(raf);
                    io.disconnect();
                    mo.disconnect();
                    mq.removeEventListener("change", onBp);
                    removeEventListener("scroll", onScroll);
                }
            })["BackgroundStage.useEffect"];
        }
    }["BackgroundStage.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-stage",
        ref: stageRef,
        "data-section": "hero",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-layer is-on init",
                "data-key": "hero",
                "data-kind": "paired"
            }, void 0, false, {
                fileName: "[project]/app/BackgroundStage.js",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-layer"
            }, void 0, false, {
                fileName: "[project]/app/BackgroundStage.js",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-layer"
            }, void 0, false, {
                fileName: "[project]/app/BackgroundStage.js",
                lineNumber: 196,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-veil"
            }, void 0, false, {
                fileName: "[project]/app/BackgroundStage.js",
                lineNumber: 197,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/BackgroundStage.js",
        lineNumber: 193,
        columnNumber: 5
    }, this);
}
_s(BackgroundStage, "24PLs7IFk61HOxxhIINCeaOVyPA=");
_c = BackgroundStage;
var _c;
__turbopack_context__.k.register(_c, "BackgroundStage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/FloatingV.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FloatingV
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$motionBus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/motionBus.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// Section anchors for VALERIANO's 3D V scroll choreography.
// Alternates strictly: 01 (RIGHT) -> 02 (LEFT) -> 03 (RIGHT) -> 04 (LEFT) -> 05 (RIGHT)
const ANCHORS = [
    {
        sel: ".hero-art",
        side: "HERO",
        y: 0,
        s: 1.22,
        e: 1.0
    },
    {
        sel: "#work .section-heading",
        side: "RIGHT",
        y: 0.12,
        s: 0.24,
        e: 1.15
    },
    {
        sel: "#services .section-heading",
        side: "LEFT",
        y: 0.12,
        s: 0.22,
        e: 1.05
    },
    {
        sel: ".skills-section .section-heading",
        side: "RIGHT",
        y: 0.10,
        s: 0.23,
        e: 1.10
    },
    {
        sel: "#about .section-heading",
        side: "LEFT",
        y: 0.10,
        s: 0.23,
        e: 1.10
    },
    {
        sel: "#contact .contact-inner",
        side: "RIGHT",
        y: 0.12,
        s: 0.25,
        e: 1.20
    },
    {
        sel: ".footer",
        side: "RIGHT",
        y: -0.35,
        s: 0.16,
        e: 0.80
    }
];
function FloatingV() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingV.useEffect": ()=>{
            let dead = false;
            let cleanup = {
                "FloatingV.useEffect.cleanup": ()=>{}
            }["FloatingV.useEffect.cleanup"];
            ({
                "FloatingV.useEffect": async ()=>{
                    const THREE = await __turbopack_context__.A("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript, async loader)");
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
                    } catch  {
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
                    env.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({
                        color: 0x120d08,
                        side: THREE.BackSide
                    })));
                    [
                        [
                            0,
                            6,
                            3,
                            6,
                            1.2,
                            0xffe2b0,
                            1.25
                        ],
                        [
                            -6,
                            0,
                            2,
                            1.2,
                            6,
                            0xffd093,
                            1.1
                        ],
                        [
                            6,
                            -1,
                            3,
                            1.2,
                            5,
                            0xffeccc,
                            0.9
                        ]
                    ].forEach({
                        "FloatingV.useEffect": ([x, y, z, w, h, c, k])=>{
                            const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
                                color: new THREE.Color(c).multiplyScalar(k),
                                side: THREE.DoubleSide
                            }));
                            m.position.set(x, y, z);
                            m.lookAt(0, 0, 0);
                            env.add(m);
                        }
                    }["FloatingV.useEffect"]);
                    const pm = new THREE.PMREMGenerator(gl);
                    const envTex = pm.fromScene(env).texture;
                    sc.environment = envTex;
                    // 3D V Monogram shape & extruded geometry
                    const sh = new THREE.Shape();
                    [
                        [
                            -1,
                            1.2
                        ],
                        [
                            -0.42,
                            1.2
                        ],
                        [
                            0,
                            0.15
                        ],
                        [
                            0.42,
                            1.2
                        ],
                        [
                            1,
                            1.2
                        ],
                        [
                            0.28,
                            -1.2
                        ],
                        [
                            -0.28,
                            -1.2
                        ]
                    ].forEach({
                        "FloatingV.useEffect": (p, i)=>i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1])
                    }["FloatingV.useEffect"]);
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
                    const setLook = {
                        "FloatingV.useEffect.setLook": ()=>{
                            light = root.dataset.theme === "light" ? 1 : 0;
                            mat.color.set(light ? 0xa37b45 : 0xc9a66b);
                            mat.roughness = light ? 0.3 : 0.26;
                            gl.toneMappingExposure = light ? 0.9 : 0.95;
                        }
                    }["FloatingV.useEffect.setLook"];
                    setLook();
                    const mo = new MutationObserver(setLook);
                    mo.observe(root, {
                        attributes: true,
                        attributeFilter: [
                            "data-theme"
                        ]
                    });
                    // Elements tracking & measurement
                    let els = [];
                    let tops = [];
                    let heroX = 0.4;
                    let heroY = 0;
                    const refreshElements = {
                        "FloatingV.useEffect.refreshElements": ()=>{
                            els = ANCHORS.map({
                                "FloatingV.useEffect.refreshElements": (a)=>({
                                        a,
                                        el: document.querySelector(a.sel)
                                    })
                            }["FloatingV.useEffect.refreshElements"]).filter({
                                "FloatingV.useEffect.refreshElements": (x)=>x.el
                            }["FloatingV.useEffect.refreshElements"]);
                        }
                    }["FloatingV.useEffect.refreshElements"];
                    const measure = {
                        "FloatingV.useEffect.measure": ()=>{
                            refreshElements();
                            tops = els.map({
                                "FloatingV.useEffect.measure": ({ a, el })=>{
                                    const r = el.getBoundingClientRect();
                                    const cy = r.top + window.scrollY + r.height / 2;
                                    if (a.side === "HERO") {
                                        const pageX = r.left + window.scrollX + r.width / 2;
                                        heroX = pageX / innerWidth * 2 - 1;
                                        heroY = 1 - 2 * (cy / innerHeight);
                                    }
                                    return cy;
                                }
                            }["FloatingV.useEffect.measure"]);
                        }
                    }["FloatingV.useEffect.measure"];
                    const size = {
                        "FloatingV.useEffect.size": ()=>{
                            gl.setSize(innerWidth, innerHeight, false);
                            cam.aspect = innerWidth / innerHeight;
                            cam.updateProjectionMatrix();
                            measure();
                        }
                    }["FloatingV.useEffect.size"];
                    size();
                    const ro = new ResizeObserver(measure);
                    ro.observe(document.body);
                    addEventListener("resize", size);
                    const lateTimers = [
                        setTimeout(measure, 1200),
                        setTimeout(measure, 3500)
                    ];
                    if (document.fonts) document.fonts.ready.then(measure);
                    let vis = true;
                    let mx = 0;
                    let my = 0;
                    let raf = 0;
                    const onVis = {
                        "FloatingV.useEffect.onVis": ()=>vis = !document.hidden
                    }["FloatingV.useEffect.onVis"];
                    const onMove = {
                        "FloatingV.useEffect.onMove": (e)=>{
                            mx = e.clientX / innerWidth - 0.5;
                            my = e.clientY / innerHeight - 0.5;
                        }
                    }["FloatingV.useEffect.onMove"];
                    document.addEventListener("visibilitychange", onVis);
                    addEventListener("pointermove", onMove, {
                        passive: true
                    });
                    // Calculate anchor resting state based on side (HERO, RIGHT, LEFT) and viewport tier
                    const getAnchorState = {
                        "FloatingV.useEffect.getAnchorState": (anchor, hH)=>{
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
                                const smax = 0.7 * margin * hH * aspect / innerW;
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
                        }
                    }["FloatingV.useEffect.getAnchorState"];
                    // Compute scroll-synchronized target state with smootherstep interpolation
                    const getTargetState = {
                        "FloatingV.useEffect.getTargetState": (pos, hH)=>{
                            if (!tops.length || !els.length) return null;
                            if (pos <= tops[0]) {
                                return getAnchorState(els[0].a, hH);
                            }
                            const lastIdx = tops.length - 1;
                            if (pos >= tops[lastIdx]) {
                                return getAnchorState(els[lastIdx].a, hH);
                            }
                            let i = 0;
                            while(i < lastIdx && pos >= tops[i + 1])i++;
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
                            return {
                                x,
                                y,
                                z,
                                scale,
                                rotY,
                                exposure,
                                opacity
                            };
                        }
                    }["FloatingV.useEffect.getTargetState"];
                    let cur = null;
                    let prevX = 0;
                    let smoothedVx = 0;
                    let lastT = 0;
                    const frame = {
                        "FloatingV.useEffect.frame": (t)=>{
                            raf = requestAnimationFrame(frame);
                            if (!vis || !tops.length) return;
                            const hH = Math.tan(cam.fov * Math.PI / 360) * cam.position.z;
                            const hW = hH * cam.aspect;
                            const pos = scrollY + innerHeight * 0.5;
                            const target = getTargetState(pos, hH);
                            if (!target) return;
                            if (!cur) {
                                cur = {
                                    ...target
                                };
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
                            const ib = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$motionBus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bus"].intro;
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
                        }
                    }["FloatingV.useEffect.frame"];
                    raf = requestAnimationFrame(frame);
                    root.classList.add("has-3d");
                    cleanup = ({
                        "FloatingV.useEffect": ()=>{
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
                            env.traverse({
                                "FloatingV.useEffect": (o)=>{
                                    o.geometry?.dispose();
                                    o.material?.dispose();
                                }
                            }["FloatingV.useEffect"]);
                            gl.dispose();
                            root.classList.remove("has-3d");
                        }
                    })["FloatingV.useEffect"];
                }
            })["FloatingV.useEffect"]();
            return ({
                "FloatingV.useEffect": ()=>{
                    dead = true;
                    cleanup();
                }
            })["FloatingV.useEffect"];
        }
    }["FloatingV.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        id: "v3d",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/app/FloatingV.js",
        lineNumber: 401,
        columnNumber: 10
    }, this);
}
_s(FloatingV, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = FloatingV;
var _c;
__turbopack_context__.k.register(_c, "FloatingV");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/Motion.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Motion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/SplitText.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$motionBus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/motionBus.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SplitText"]);
/**
 * The single DOM-animation engine for VALERIANO.
 *  - GSAP + ScrollTrigger + SplitText: reveals, scrubbed depth, section state
 *  - three.js (FloatingV) keeps its own render loop and reads `bus.intro`
 *  - CSS handles hover/theme states; BackgroundStage handles backgrounds
 * Everything lives in one gsap.context / matchMedia so it reverts cleanly.
 */ const SECTIONS = [
    {
        id: "home",
        n: "00",
        label: "VALERIANO"
    },
    {
        id: "work",
        n: "01",
        label: "SELECTED WORK"
    },
    {
        id: "services",
        n: "02",
        label: "WHAT I CAN DO"
    },
    {
        id: "toolkit",
        n: "03",
        label: "THE TOOLKIT"
    },
    {
        id: "about",
        n: "04",
        label: "A LITTLE ABOUT ME"
    },
    {
        id: "contact",
        n: "05",
        label: "HAVE A PROJECT IN MIND?"
    }
];
const $ = (s, r = document)=>r.querySelector(s);
const $$ = (s, r = document)=>Array.from(r.querySelectorAll(s));
function Motion() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Motion.useEffect": ()=>{
            const root = document.documentElement;
            const noMotion = matchMedia("(prefers-reduced-motion: reduce)");
            const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
            const cleanups = [];
            let alive = true;
            const reveal = {
                "Motion.useEffect.reveal": ()=>root.classList.remove("m-pre", "m-intro")
            }["Motion.useEffect.reveal"];
            const failsafe = setTimeout(reveal, 4500);
            cleanups.push({
                "Motion.useEffect": ()=>clearTimeout(failsafe)
            }["Motion.useEffect"]);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].config({
                ignoreMobileResize: true
            });
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "Motion.useEffect.ctx": ()=>{
                    /* ---------- always on: progress, rail, active navigation ---------- */ const bar = $(".scroll-progress i");
                    const railN = $(".rail-n");
                    const railL = $(".rail-l");
                    const railB = $(".rail-bar b");
                    const navLinks = $$(".site-header nav a");
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                        start: 0,
                        end: "max",
                        onUpdate: {
                            "Motion.useEffect.ctx": (s)=>bar && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(bar, {
                                    scaleX: s.progress
                                })
                        }["Motion.useEffect.ctx"]
                    });
                    const setActive = {
                        "Motion.useEffect.ctx.setActive": (i)=>{
                            const s = SECTIONS[i];
                            if (railN) railN.textContent = s.n;
                            if (railL) railL.textContent = s.label;
                            if (railB) __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(railB, {
                                scaleX: i / (SECTIONS.length - 1) || 0.02,
                                duration: 0.8,
                                ease: "expo.out",
                                overwrite: true
                            });
                            navLinks.forEach({
                                "Motion.useEffect.ctx.setActive": (a)=>{
                                    const on = a.getAttribute("href") === `#${s.id}`;
                                    a.classList.toggle("is-active", on);
                                    if (on) a.setAttribute("aria-current", "true");
                                    else a.removeAttribute("aria-current");
                                }
                            }["Motion.useEffect.ctx.setActive"]);
                        }
                    }["Motion.useEffect.ctx.setActive"];
                    SECTIONS.forEach({
                        "Motion.useEffect.ctx": (s, i)=>{
                            const el = document.getElementById(s.id);
                            if (!el) return;
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                                trigger: el,
                                start: "top 55%",
                                end: i === SECTIONS.length - 1 ? "max" : "bottom 55%",
                                onToggle: {
                                    "Motion.useEffect.ctx": (self)=>self.isActive && setActive(i)
                                }["Motion.useEffect.ctx"]
                            });
                        }
                    }["Motion.useEffect.ctx"]);
                    setActive(0);
                    // toolkit connector line (scroll-drawn) – harmless without motion
                    const grid = $(".skills-grid");
                    if (grid) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                            trigger: grid,
                            start: "top 72%",
                            end: "bottom 62%",
                            onUpdate: {
                                "Motion.useEffect.ctx": (s)=>grid.style.setProperty("--draw", s.progress.toFixed(3))
                            }["Motion.useEffect.ctx"]
                        });
                        $$(".skill-group").forEach({
                            "Motion.useEffect.ctx": (g)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                                    trigger: g,
                                    start: "top 70%",
                                    onEnter: {
                                        "Motion.useEffect.ctx": ()=>g.classList.add("on")
                                    }["Motion.useEffect.ctx"],
                                    onLeaveBack: {
                                        "Motion.useEffect.ctx": ()=>g.classList.remove("on")
                                    }["Motion.useEffect.ctx"]
                                })
                        }["Motion.useEffect.ctx"]);
                    }
                    // layout changes (cards opening, fonts, resize) keep triggers honest
                    const main = $("main");
                    let t = 0;
                    const ro = new ResizeObserver({
                        "Motion.useEffect.ctx": ()=>{
                            clearTimeout(t);
                            t = setTimeout({
                                "Motion.useEffect.ctx": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh()
                            }["Motion.useEffect.ctx"], 250);
                        }
                    }["Motion.useEffect.ctx"]);
                    main && ro.observe(main);
                    cleanups.push({
                        "Motion.useEffect.ctx": ()=>{
                            clearTimeout(t);
                            ro.disconnect();
                        }
                    }["Motion.useEffect.ctx"]);
                    /* ---------- motion layer ---------- */ const mm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia();
                    mm.add("(prefers-reduced-motion: reduce)", {
                        "Motion.useEffect.ctx": ()=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$motionBus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bus"].intro = 1;
                            reveal();
                        }
                    }["Motion.useEffect.ctx"]);
                    mm.add("(prefers-reduced-motion: no-preference)", {
                        "Motion.useEffect.ctx": ()=>{
                            const ease = "expo.out";
                            __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$motionBus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bus"].intro = 0;
                            // masked line reveal (autoSplit re-splits on resize and keeps progress)
                            const lines = {
                                "Motion.useEffect.ctx.lines": (el, vars = {}, st)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SplitText"].create(el, {
                                        type: "lines",
                                        mask: "lines",
                                        maskClass: "ln-mask",
                                        linesClass: "ln",
                                        autoSplit: true,
                                        onSplit: {
                                            "Motion.useEffect.ctx.lines": (self)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(self.lines, {
                                                    yPercent: 115,
                                                    rotationX: -32,
                                                    transformOrigin: "0% 100%",
                                                    duration: 1.25,
                                                    ease,
                                                    stagger: 0.1,
                                                    ...vars,
                                                    ...st ? {
                                                        scrollTrigger: {
                                                            trigger: el,
                                                            start: "top 86%",
                                                            once: true
                                                        }
                                                    } : {
                                                        paused: true
                                                    }
                                                })
                                        }["Motion.useEffect.ctx.lines"]
                                    })
                            }["Motion.useEffect.ctx.lines"];
                            const up = {
                                "Motion.useEffect.ctx.up": (targets, trigger, o = {})=>{
                                    const els = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(targets);
                                    if (!els.length) return;
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(els, {
                                        y: o.y ?? 34,
                                        opacity: 0,
                                        filter: `blur(${o.blur ?? 9}px)`,
                                        duration: o.d ?? 1.1,
                                        ease,
                                        stagger: o.stagger ?? 0.1,
                                        clearProps: "transform,opacity,filter",
                                        scrollTrigger: {
                                            trigger: trigger || els[0],
                                            start: o.start ?? "top 88%",
                                            once: true
                                        }
                                    });
                                }
                            }["Motion.useEffect.ctx.up"];
                            /* hero timeline */ const h1 = $(".hero h1");
                            let h1Tween;
                            if (h1) {
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$SplitText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SplitText"].create(h1, {
                                    type: "lines",
                                    mask: "lines",
                                    maskClass: "ln-mask",
                                    linesClass: "ln",
                                    autoSplit: true,
                                    onSplit: {
                                        "Motion.useEffect.ctx": (self)=>{
                                            h1Tween = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(self.lines, {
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
                                    }["Motion.useEffect.ctx"]
                                });
                            }
                            const intro = $(".intro");
                            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                                paused: true,
                                defaults: {
                                    ease
                                }
                            });
                            tl.set(".hero-kicker,.hero-lede,.hero-actions>*,.hero-meta,.hero-art-caption,.site-header,.announcement", {
                                opacity: 0
                            }).call(reveal).to(intro, {
                                opacity: 0,
                                duration: 0.9,
                                ease: "power2.inOut",
                                onComplete: {
                                    "Motion.useEffect.ctx": ()=>intro && (intro.style.display = "none")
                                }["Motion.useEffect.ctx"]
                            }, 0.05).to(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$motionBus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bus"], {
                                intro: 1,
                                duration: 2.6,
                                ease: "expo.out"
                            }, 0.1).to(".announcement", {
                                opacity: 1,
                                duration: 1
                            }, 0.25).fromTo(".site-header", {
                                y: -22
                            }, {
                                y: 0,
                                opacity: 1,
                                duration: 1.1
                            }, 0.3).fromTo(".hero-kicker", {
                                x: -18
                            }, {
                                x: 0,
                                opacity: 1,
                                duration: 1
                            }, 0.45).add({
                                "Motion.useEffect.ctx": ()=>h1Tween && h1Tween.play()
                            }["Motion.useEffect.ctx"], 0.55).fromTo(".hero-lede", {
                                y: 26,
                                filter: "blur(9px)"
                            }, {
                                y: 0,
                                opacity: 1,
                                filter: "blur(0px)",
                                duration: 1.2,
                                clearProps: "filter,transform"
                            }, 1.0).fromTo(".hero-actions>*", {
                                y: 22
                            }, {
                                y: 0,
                                opacity: 1,
                                stagger: 0.12,
                                duration: 1,
                                clearProps: "transform"
                            }, 1.15).to(".hero-meta,.hero-art-caption", {
                                opacity: 1,
                                duration: 1.2
                            }, 1.45);
                            // pre-hide in-view reveal targets, then show <main> at that initial state
                            const prime = {
                                "Motion.useEffect.ctx.prime": ()=>{
                                    const minWait = new Promise({
                                        "Motion.useEffect.ctx.prime": (r)=>setTimeout(r, root.classList.contains("m-intro") ? 950 : 80)
                                    }["Motion.useEffect.ctx.prime"]);
                                    const fonts = document.fonts ? Promise.race([
                                        document.fonts.ready,
                                        new Promise({
                                            "Motion.useEffect.ctx.prime": (r)=>setTimeout(r, 1600)
                                        }["Motion.useEffect.ctx.prime"])
                                    ]) : Promise.resolve();
                                    Promise.all([
                                        minWait,
                                        fonts
                                    ]).then({
                                        "Motion.useEffect.ctx.prime": ()=>{
                                            if (!alive) return;
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
                                            tl.play(0);
                                        }
                                    }["Motion.useEffect.ctx.prime"]);
                                }
                            }["Motion.useEffect.ctx.prime"];
                            /* hero scroll-out (cinematic depth) */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".hero-copy", {
                                yPercent: -10,
                                opacity: 0.2,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: "#home",
                                    start: "top top",
                                    end: "bottom 15%",
                                    scrub: true
                                }
                            });
                            /* section headings + copy */ $$(".section-heading").forEach({
                                "Motion.useEffect.ctx": (sh)=>{
                                    up($(".eyebrow", sh), sh, {
                                        y: 0,
                                        blur: 0,
                                        d: 0.9
                                    });
                                    const h2 = $("h2", sh);
                                    h2 && lines(h2, {}, true);
                                    up($(":scope > p", sh), sh, {
                                        start: "top 80%"
                                    });
                                }
                            }["Motion.useEffect.ctx"]);
                            /* 01 work */ up($$(".filter-row .filter"), ".filter-row", {
                                y: 16,
                                blur: 4,
                                stagger: 0.06,
                                d: 0.9
                            });
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].batch(".showcase", {
                                start: "top 90%",
                                once: true,
                                onEnter: {
                                    "Motion.useEffect.ctx": (els)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(els, {
                                            y: 70,
                                            opacity: 0,
                                            filter: "blur(10px)",
                                            rotationX: 8,
                                            transformPerspective: 1100
                                        }, {
                                            y: 0,
                                            opacity: 1,
                                            filter: "blur(0px)",
                                            rotationX: 0,
                                            duration: 1.3,
                                            ease,
                                            stagger: 0.12,
                                            clearProps: "transform,opacity,filter"
                                        })
                                }["Motion.useEffect.ctx"]
                            });
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".showcase", {
                                opacity: 0
                            });
                            /* 02 services */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].batch(".service-card", {
                                start: "top 90%",
                                once: true,
                                onEnter: {
                                    "Motion.useEffect.ctx": (els)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(els, {
                                            y: 56,
                                            opacity: 0,
                                            rotationX: 14,
                                            transformPerspective: 900
                                        }, {
                                            y: 0,
                                            opacity: 1,
                                            rotationX: 0,
                                            duration: 1.2,
                                            ease,
                                            stagger: 0.13,
                                            clearProps: "transform,opacity"
                                        })
                                }["Motion.useEffect.ctx"]
                            });
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".service-card", {
                                opacity: 0
                            });
                            /* 03 toolkit */ $$(".skill-group").forEach({
                                "Motion.useEffect.ctx": (g)=>up($$("b", g), g, {
                                        y: 16,
                                        blur: 6,
                                        stagger: 0.045,
                                        d: 0.9,
                                        start: "top 86%"
                                    })
                            }["Motion.useEffect.ctx"]);
                            up($(".skills-footnote"), ".skills-footnote", {
                                y: 14,
                                blur: 0
                            });
                            /* 04 about */ const mark = $(".about-mark");
                            if (mark) {
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(mark, {
                                    clipPath: "inset(100% 0% 0% 0%)",
                                    duration: 1.5,
                                    ease: "expo.inOut",
                                    clearProps: "clipPath",
                                    scrollTrigger: {
                                        trigger: mark,
                                        start: "top 86%",
                                        once: true
                                    }
                                });
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(".about-craft-img", {
                                    yPercent: -7
                                }, {
                                    yPercent: 7,
                                    ease: "none",
                                    scrollTrigger: {
                                        trigger: mark,
                                        start: "top bottom",
                                        end: "bottom top",
                                        scrub: true
                                    }
                                });
                            }
                            const lede = $(".about-lede");
                            lede && lines(lede, {
                                stagger: 0.08,
                                duration: 1.1
                            }, true);
                            up($(".about-copy"), ".about-copy", {
                                start: "top 86%"
                            });
                            up($$(".about-facts>div"), ".about-facts", {
                                y: 24,
                                stagger: 0.14
                            });
                            /* 05 contact */ const cInner = $(".contact-inner");
                            if (cInner) {
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(cInner, {
                                    "--line": 0
                                }, {
                                    "--line": 1,
                                    duration: 1.8,
                                    ease: "expo.inOut",
                                    scrollTrigger: {
                                        trigger: cInner,
                                        start: "top 80%",
                                        once: true
                                    }
                                });
                                up($(".eyebrow", cInner), cInner, {
                                    y: 0,
                                    blur: 0,
                                    d: 0.9,
                                    start: "top 80%"
                                });
                                const h2 = $("h2", cInner);
                                h2 && lines(h2, {
                                    duration: 1.5,
                                    stagger: 0.14
                                }, true);
                                up($(":scope > p", cInner), cInner, {
                                    start: "top 70%"
                                });
                                up($$(".contact-actions>*"), cInner, {
                                    stagger: 0.14,
                                    start: "top 66%"
                                });
                                up($(".contact-line"), cInner, {
                                    y: 12,
                                    blur: 0,
                                    start: "top 60%"
                                });
                            }
                            /* footer */ up($$(".footer-tagline, .footer > *"), ".footer-wrap", {
                                y: 22,
                                blur: 4,
                                stagger: 0.1,
                                start: "top 96%"
                            });
                            prime();
                            /* ---------- pointer-driven interactions (fine pointers only) ---------- */ if (fine) {
                                // magnetic buttons
                                $$(".button-gold, .nav-contact, .copy-button, #theme").forEach({
                                    "Motion.useEffect.ctx": (b)=>{
                                        const xTo = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(b, "x", {
                                            duration: 0.6,
                                            ease: "power3"
                                        });
                                        const yTo = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(b, "y", {
                                            duration: 0.6,
                                            ease: "power3"
                                        });
                                        const move = {
                                            "Motion.useEffect.ctx.move": (e)=>{
                                                const r = b.getBoundingClientRect();
                                                xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
                                                yTo((e.clientY - (r.top + r.height / 2)) * 0.34);
                                            }
                                        }["Motion.useEffect.ctx.move"];
                                        const leave = {
                                            "Motion.useEffect.ctx.leave": ()=>{
                                                xTo(0);
                                                yTo(0);
                                            }
                                        }["Motion.useEffect.ctx.leave"];
                                        b.addEventListener("pointermove", move);
                                        b.addEventListener("pointerleave", leave);
                                        cleanups.push({
                                            "Motion.useEffect.ctx": ()=>{
                                                b.removeEventListener("pointermove", move);
                                                b.removeEventListener("pointerleave", leave);
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(b, {
                                                    clearProps: "x,y"
                                                });
                                            }
                                        }["Motion.useEffect.ctx"]);
                                    }
                                }["Motion.useEffect.ctx"]);
                                // tilt + light for cards (CSS variables, transform lives in CSS)
                                const track = {
                                    "Motion.useEffect.ctx.track": (sel, tilt)=>{
                                        const host = $(sel);
                                        if (!host) return;
                                        let raf = 0, last = null;
                                        const apply = {
                                            "Motion.useEffect.ctx.track.apply": ()=>{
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
                                            }
                                        }["Motion.useEffect.ctx.track.apply"];
                                        const move = {
                                            "Motion.useEffect.ctx.track.move": (e)=>{
                                                const card = e.target.closest?.(sel === ".project-grid" ? ".showcase" : ".service-card");
                                                if (!card) return;
                                                last = {
                                                    card,
                                                    e
                                                };
                                                if (!raf) raf = requestAnimationFrame(apply);
                                            }
                                        }["Motion.useEffect.ctx.track.move"];
                                        const out = {
                                            "Motion.useEffect.ctx.track.out": (e)=>{
                                                const card = e.target.closest?.(sel === ".project-grid" ? ".showcase" : ".service-card");
                                                if (!card || card.contains(e.relatedTarget)) return;
                                                [
                                                    "--mx",
                                                    "--my",
                                                    "--rx",
                                                    "--ry"
                                                ].forEach({
                                                    "Motion.useEffect.ctx.track.out": (p)=>card.style.setProperty(p, "0")
                                                }["Motion.useEffect.ctx.track.out"]);
                                                card.style.setProperty("--rx", "0deg");
                                                card.style.setProperty("--ry", "0deg");
                                            }
                                        }["Motion.useEffect.ctx.track.out"];
                                        host.addEventListener("pointermove", move);
                                        host.addEventListener("pointerout", out);
                                        cleanups.push({
                                            "Motion.useEffect.ctx.track": ()=>{
                                                cancelAnimationFrame(raf);
                                                host.removeEventListener("pointermove", move);
                                                host.removeEventListener("pointerout", out);
                                            }
                                        }["Motion.useEffect.ctx.track"]);
                                    }
                                }["Motion.useEffect.ctx.track"];
                                track(".project-grid", false);
                                track(".services-grid", true);
                                // contact spotlight
                                const cs = $(".contact-section");
                                if (cs) {
                                    const mv = {
                                        "Motion.useEffect.ctx.mv": (e)=>{
                                            const r = cs.getBoundingClientRect();
                                            cs.style.setProperty("--cx", `${(e.clientX - r.left) / r.width * 100}%`);
                                            cs.style.setProperty("--cy", `${(e.clientY - r.top) / r.height * 100}%`);
                                        }
                                    }["Motion.useEffect.ctx.mv"];
                                    cs.addEventListener("pointermove", mv);
                                    cleanups.push({
                                        "Motion.useEffect.ctx": ()=>cs.removeEventListener("pointermove", mv)
                                    }["Motion.useEffect.ctx"]);
                                }
                                // refined cursor ring
                                const cur = $(".cursor");
                                if (cur) {
                                    const cx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(cur, "x", {
                                        duration: 0.5,
                                        ease: "power3"
                                    });
                                    const cy = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(cur, "y", {
                                        duration: 0.5,
                                        ease: "power3"
                                    });
                                    const move = {
                                        "Motion.useEffect.ctx.move": (e)=>{
                                            cx(e.clientX);
                                            cy(e.clientY);
                                            cur.classList.add("is-on");
                                            const link = e.target.closest?.("a,button,[role=button],.sc-trigger,.filter");
                                            cur.classList.toggle("is-link", !!link);
                                            cur.classList.toggle("is-view", !!e.target.closest?.(".sc-trigger"));
                                        }
                                    }["Motion.useEffect.ctx.move"];
                                    const leave = {
                                        "Motion.useEffect.ctx.leave": ()=>cur.classList.remove("is-on")
                                    }["Motion.useEffect.ctx.leave"];
                                    addEventListener("pointermove", move, {
                                        passive: true
                                    });
                                    document.documentElement.addEventListener("pointerleave", leave);
                                    cleanups.push({
                                        "Motion.useEffect.ctx": ()=>{
                                            removeEventListener("pointermove", move);
                                            document.documentElement.removeEventListener("pointerleave", leave);
                                        }
                                    }["Motion.useEffect.ctx"]);
                                }
                            }
                        }
                    }["Motion.useEffect.ctx"]);
                }
            }["Motion.useEffect.ctx"]);
            return ({
                "Motion.useEffect": ()=>{
                    alive = false;
                    cleanups.forEach({
                        "Motion.useEffect": (fn)=>fn()
                    }["Motion.useEffect"]);
                    ctx.revert();
                    root.classList.remove("m-pre", "m-intro");
                }
            })["Motion.useEffect"];
        }
    }["Motion.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "intro-mark",
                        children: "VALERIANO"
                    }, void 0, false, {
                        fileName: "[project]/app/Motion.js",
                        lineNumber: 377,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "intro-tag",
                        children: "Crafting Digital Excellence."
                    }, void 0, false, {
                        fileName: "[project]/app/Motion.js",
                        lineNumber: 378,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: "intro-bar"
                    }, void 0, false, {
                        fileName: "[project]/app/Motion.js",
                        lineNumber: 379,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/Motion.js",
                lineNumber: 376,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scroll-progress",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                    fileName: "[project]/app/Motion.js",
                    lineNumber: 381,
                    columnNumber: 59
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/Motion.js",
                lineNumber: 381,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rail",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rail-n",
                        children: "00"
                    }, void 0, false, {
                        fileName: "[project]/app/Motion.js",
                        lineNumber: 383,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rail-l",
                        children: "VALERIANO"
                    }, void 0, false, {
                        fileName: "[project]/app/Motion.js",
                        lineNumber: 384,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: "rail-bar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {}, void 0, false, {
                            fileName: "[project]/app/Motion.js",
                            lineNumber: 385,
                            columnNumber: 33
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/Motion.js",
                        lineNumber: 385,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/Motion.js",
                lineNumber: 382,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cursor",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                    fileName: "[project]/app/Motion.js",
                    lineNumber: 387,
                    columnNumber: 50
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/Motion.js",
                lineNumber: 387,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/Motion.js",
        lineNumber: 375,
        columnNumber: 5
    }, this);
}
_s(Motion, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = Motion;
var _c;
__turbopack_context__.k.register(_c, "Motion");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/motionBus.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Tiny shared state between the GSAP choreography (Motion.js) and the three.js
// scene (FloatingV.js), so the two engines stay decoupled but in sync.
// intro: 0 → 1 while the hero introduces the monogram. Defaults to 1 (no intro).
__turbopack_context__.s([
    "bus",
    ()=>bus
]);
const bus = {
    intro: 1
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_0h4zygi7r5y2j._.js.map