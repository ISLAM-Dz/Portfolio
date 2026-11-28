"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import ShowcaseCard from "./ShowcaseCard";
import {
  ArrowDownRight, ArrowUpRight, Menu, X, Code2, Layers3,
  MonitorSmartphone, Sparkles, Github, Linkedin, Mail, Globe2,
  ExternalLink, CheckCircle2
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "SoilSense",
    type: "Academic capstone · Integrated soil health dashboard",
    overview: "An integrated dashboard for managing and reading soil-health data, built as an academic capstone project.",
    description:
      "A soil-health management platform that organizes soil analysis data, presents key indicators and helps users explore soil conditions through a clear dashboard.",
    stack: ["PHP", "MySQL", "JavaScript", "Chart.js"],
    category: "Real project",
    visual: "soil",
    status: "Academic project"
  },
  {
    number: "02",
    title: "AURELIA",
    type: "Concept project · Luxury e-commerce",
    overview: "A luxury e-commerce website concept exploring how a premium storefront can tell a product story.",
    description:
      "A self-initiated storefront concept with refined product storytelling, curated collections and a streamlined shopping flow. The design direction favours generous space, editorial type and a quiet, gallery-like pace.",
    stack: ["Next.js", "React", "Tailwind CSS", "REST APIs"],
    category: "Demo concept",
    visual: "aurelia",
    status: "Demo concept"
  },
  {
    number: "03",
    title: "ATLAS",
    type: "Concept project · SaaS analytics dashboard",
    overview: "A SaaS analytics dashboard concept focused on making team metrics easy to scan and act on.",
    description:
      "A self-initiated dashboard concept built around clear metrics, data visualization and a focused workspace for teams. The design direction keeps the interface calm and information-first, with a clear hierarchy between summary and detail.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    category: "Demo concept",
    visual: "atlas",
    status: "Demo concept"
  },
  {
    number: "04",
    title: "MAISON NOIR",
    type: "Concept project · Business website",
    overview: "A premium business website concept built around strong typography and editorial layout.",
    description:
      "A self-initiated, responsive brand website concept with bold typography, editorial layouts and clear calls to action. The design direction pairs a restrained palette with confident, high-contrast composition.",
    stack: ["React", "Next.js", "Tailwind CSS", "Node.js"],
    category: "Demo concept",
    visual: "maison",
    status: "Demo concept"
  }
];

const services = [
  {
    icon: MonitorSmartphone,
    title: "Business websites",
    text: "Professional, responsive websites that communicate your brand and turn visitors into enquiries."
  },
  {
    icon: Layers3,
    title: "Landing pages",
    text: "Focused, high-impact pages designed to present an offer clearly and guide visitors toward action."
  },
  {
    icon: Code2,
    title: "Custom web applications",
    text: "Interactive web experiences built around your workflow, users and product requirements."
  }
];

const skills = [
  ["Frontend", "React", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  ["Backend", "Node.js", "REST APIs", "PHP", "Laravel"],
  ["Data & tools", "MySQL", "Git", "Figma", "Python"]
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ProjectVisual({ kind }) {
  if (kind === "soil") {
    return (
      <div className="visual visual-soil">
        <div className="mock-top"><span>SOILSENSE</span><span>OVERVIEW　↗</span></div>
        <div className="soil-layout">
          <div className="soil-side"><i /><i /><i /><i /></div>
          <div className="soil-main">
            <div className="mock-label">SOIL HEALTH INDEX</div>
            <div className="soil-score">84<span>/100</span></div>
            <div className="soil-bars"><i /><i /><i /></div>
            <div className="soil-chart"><b /><b /><b /><b /><b /><b /><b /><b /></div>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "water") {
    return (
      <div className="visual visual-water">
        <div className="water-title">WATER QUALITY <span>ANALYTICS</span></div>
        <div className="water-stat"><strong>92.8%</strong><small>MODEL ACCURACY · SAMPLE UI</small></div>
        <div className="water-wave"><span /><span /><span /></div>
        <div className="water-bottom"><i /><i /><i /><i /></div>
      </div>
    );
  }
  if (kind === "car") {
    return (
      <div className="visual visual-car">
        <div className="car-chip">VISION MODEL / 01</div>
        <div className="car-silhouette"><span /><i /><b /></div>
        <div className="car-caption"><strong>VEHICLE INTELLIGENCE</strong><small>IMAGE → ATTRIBUTES → INSIGHTS</small></div>
      </div>
    );
  }
  if (kind === "aurelia") {
    return (
      <div className="visual visual-aurelia">
        <div className="aurelia-nav">AURELIA <span>COLLECTION　 JOURNAL　 BAG (0)</span></div>
        <div className="aurelia-content"><small>OBJECTS OF QUIET BEAUTY</small><strong>Less, but<br /><em>exceptional.</em></strong><span>DISCOVER THE COLLECTION　↗</span></div>
        <div className="aurelia-orb" />
      </div>
    );
  }
  if (kind === "atlas") {
    return (
      <div className="visual visual-atlas">
        <div className="atlas-nav"><b>atlas.</b><span>OVERVIEW　 REPORTS　 SETTINGS</span></div>
        <div className="atlas-greeting">Good morning, Alex <small>Here is your performance overview.</small></div>
        <div className="atlas-cards"><i /><i /><i /></div>
        <div className="atlas-chart"><b /><b /><b /><b /><b /><b /><b /><b /><b /></div>
      </div>
    );
  }
  return (
    <div className="visual visual-maison">
      <div className="maison-top">M A I S O N　 N O I R <span>EST. 2025</span></div>
      <div className="maison-center"><small>DESIGN WITH INTENTION</small><strong>Form follows<br /><em>feeling.</em></strong><span>EXPLORE OUR WORLD　↗</span></div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [openId, setOpenId] = useState(null);
  const [copied, setCopied] = useState(false);
  const filters = ["All", "Real project", "In development", "Demo concept"];
  const visibleProjects = projects.filter((project) => activeFilter === "All" || project.category === activeFilter);

  const closeMenu = () => setMenuOpen(false);
  const toggleCard = useCallback((id) => setOpenId((cur) => (cur === id ? null : id)), []);
  const openVisible = visibleProjects.some((p) => p.number === openId) ? openId : null;

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menuOpen]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("hello@valeriano.dev");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:hello@valeriano.dev";
    }
  }

  return (
    <main>
      <div className="announcement"><span className="gold-dot" /> AVAILABLE FOR SELECT PROJECTS <span className="announcement-divider">/</span> LET’S BUILD SOMETHING MEANINGFUL</div>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <Image src="/valeriano-logo.png" alt="VALERIANO monogram" width={42} height={42} priority />
          <span>VALERIANO<small>WEB DEVELOPMENT</small></span>
        </a>
        <nav className={menuOpen ? "nav-open" : ""}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
        <div className="header-tools"><ThemeToggle /><button className="mobile-menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      </header>

      <section className="hero container" id="home" data-bg="hero">
        <div className="hero-copy">
          <div className="hero-kicker"><span /> INDEPENDENT FULL-STACK DEVELOPER</div>
          <h1>Digital craft.<br /><em>Built with intent.</em></h1>
          <p className="hero-lede">I design and develop modern websites and web applications that bring ambitious ideas to life.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#contact">Start a conversation <ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-meta"><span>BASED IN ALGERIA</span><i /> <span>WORKING WORLDWIDE</span></div>
        </div>
        <div className="hero-art" aria-label="VALERIANO gold monogram artwork">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-monogram">V</div>
          <div className="hero-art-caption"><span>V / 01</span><span>DESIGN MEETS FUNCTION</span></div>
          <div className="hero-cross cross-a" /><div className="hero-cross cross-b" />
        </div>

      </section>

      <section className="work-section" id="work" data-bg="work">
        <div className="container section">
          <SectionHeading eyebrow="01 / SELECTED WORK" title={<>A selection of <em>what I do.</em></>} text="A mix of academic work, experiments and self-initiated concepts. Each project is an opportunity to solve a problem with clarity and care." />
          <div className="filter-row" role="group" aria-label="Filter projects">
            {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <ShowcaseCard key={project.number} project={project} open={openVisible === project.number} onToggle={toggleCard}>
                <ProjectVisual kind={project.visual} />
              </ShowcaseCard>
            ))}
          </div>
        </div>
      </section>

      <section className="services-section" id="services" data-bg="services">
        <div className="container section">
          <SectionHeading eyebrow="02 / WHAT I CAN DO" title={<>From first idea to <em>finished product.</em></>} text="Practical development services for people and businesses who want a thoughtful, dependable digital presence." />
          <div className="services-grid">
            {services.map(({ icon: Icon, title, text }, index) => (
              <article className="service-card" key={title}>
                <div className="service-top"><span>0{index + 1}</span><Icon size={23} strokeWidth={1.4} /></div>
                <h3>{title}</h3><p>{text}</p><a href="#contact">Discuss a project <ArrowUpRight size={15} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="skills-section" id="toolkit" data-bg="toolkit">
        <div className="container section">
          <SectionHeading eyebrow="03 / THE TOOLKIT" title={<>The tools behind <em>the work.</em></>} text="A practical toolkit for building responsive interfaces, connecting application logic and working with data." />
          <div className="skills-grid">
            {skills.map(([group, ...items]) => <div className="skill-group" key={group}><span>{group}</span><div>{items.map((item) => <b key={item}>{item}</b>)}</div></div>)}
          </div>
          <p className="skills-footnote"><Sparkles size={14} /> Technology choices are guided by the needs of each project.</p>
        </div>
      </section>

      <section className="about-section-wrap" id="about" data-bg="about">
        <div className="section about-section container">
          <div className="about-mark">
            <Image
              src="/images/backgrounds/about-craft.webp"
              alt="VALERIANO luxury brand craftsmanship"
              width={240}
              height={240}
              className="about-craft-img"
            />
          </div>
          <div className="about-content">
            <SectionHeading eyebrow="04 / A LITTLE ABOUT ME" title={<>Thoughtful code.<br /><em>Purposeful design.</em></>} />
            <p className="about-lede">I’m a Computer Science graduate currently pursuing a Master’s degree, with a strong interest in building useful, well-crafted digital products.</p>
            <p className="about-copy">My approach brings together clean development, considered design and attention to the details that make a website feel effortless to use. I enjoy turning complex ideas into clear, responsive experiences—and communicating openly throughout the process.</p>
            <div className="about-facts"><div><span>EDUCATION</span><strong>Computer Science</strong><small>Licence · Master’s in progress</small></div><div><span>APPROACH</span><strong>Quality over shortcuts</strong><small>Clarity · Craft · Communication</small></div></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact" data-bg="contact">
        <div className="container contact-inner">
          <span className="eyebrow">05 / HAVE A PROJECT IN MIND?</span>
          <h2>Let’s make something<br /><em>worth remembering.</em></h2>
          <p>Have an idea, a business to grow or a product to bring online? I’d be glad to hear about it.</p>
          <div className="contact-actions">
            <a className="button button-gold" href="mailto:islamelcadi5@gmail.com">Get in touch <ArrowUpRight size={17} /></a>
            <button className="copy-button" onClick={copyEmail}><Mail size={16} /> {copied ? "Email copied" : "islamelcadi5@gmail.com"} {copied && <CheckCircle2 size={15} />}</button>
          </div>
          <div className="contact-line"><span>OPEN TO FREELANCE PROJECTS</span><span>ALGERIA · AVAILABLE WORLDWIDE</span></div>
        </div>
      </section>

      <footer className="footer-wrap" data-bg="contact">
        <p className="footer-tagline">Crafting Digital Excellence.</p>
        <div className="footer container">
          <a className="footer-brand" href="#home">VALERIANO<span>© {new Date().getFullYear()} — BUILT WITH INTENTION.</span></a>
          <div className="footer-links">
            <a href="https://www.fiverr.com/" target="_blank" rel="noreferrer">Fiverr <ExternalLink size={13} /></a>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <Github size={14} /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <Linkedin size={14} /></a>
            <a href="mailto:islamelcadi5@gmail.com">Email <Mail size={14} /></a>
          </div>
          <a className="back-top" href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
