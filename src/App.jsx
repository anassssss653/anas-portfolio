
import { Fragment, Suspense, lazy, useEffect, useMemo, useState, useRef } from "react";

const FormulaCarScene = lazy(() => import("./FormulaCarScene.jsx"));
const DemoDashboard = lazy(() => import("./DemoDashboard.jsx"));
const AutoMartDemo = lazy(() => import("./AutoMartDemo.jsx"));
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Mail, Code2, Sparkles,
  Terminal, X, LayoutDashboard, Receipt, Users,
  Wallet, TrendingUp, IndianRupee, Search, Plus,
  UserRound, CalendarCheck, CheckCircle2, LogOut
} from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const skills = [
  ["01", "HTML & CSS", "Frontend"],
  ["02", "JAVASCRIPT", "Programming"],
  ["03", "REACT JS", "Frontend"],
  ["04", "NODE JS", "Backend"],
  ["05", "EXPRESS JS", "Backend"],
  ["06", "MONGODB", "Database"],
];

const projects = [
  {
    number: "01",
    name: "STUDIO7",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A complete salon billing and management system featuring invoice generation, staff attendance, customer management, expense tracking and business analytics.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: "/images/studio7-dashboard.webp.png",
    gallery: [
      { src: "/images/studio7-dashboard.webp.png", label: "Dashboard" },
      { src: "/images/studio7-billing.webp.png", label: "Billing System" },
      { src: "/images/studio7-attendance.webp.png", label: "Staff Attendance" },
    ],
  },
  {
    number: "02",
    name: "USED CARS MARKETPLACE",
    category: "MERN STACK DEVELOPMENT",
    description:
      "A used car marketplace with customer-facing pages, an administration panel and backend APIs.",
    stack: ["MongoDB", "Express", "React", "Node"],
    image: "/images/automart-home.webp",
    gallery: [
      { src: "/images/automart-home.webp", label: "Homepage" },
      { src: "/images/automart-cars.webp", label: "Featured Cars" },
      { src: "/images/automart-about.webp", label: "About Page" },
      { src: "/images/automart-features.webp", label: "Why AutoMart" },
    ],
  },
];
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      aria-hidden="true"
    />
  );
}

function CursorFollower() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (event) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const over = (event) => {
      setActive(Boolean(event.target.closest("a, button, .project-item, .project-visual")));
    };
    const leave = () => setActive(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  return (
    <motion.div className={`cursor-follower${active ? " is-active" : ""}`} style={{ x, y }} aria-hidden="true">
      <span className="cursor-follower__inner" />
    </motion.div>
  );
}

function Magnetic({ children, className = "" }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.35 });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - rect.left - rect.width / 2) * 0.38);
    rawY.set((event.clientY - rect.top - rect.height / 2) * 0.38);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      className={`magnetic-wrap ${className}`}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}


function App() {
  const [demoType, setDemoType] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [skillFilter, setSkillFilter] = useState("ALL");

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), 2600);
    return () => window.clearTimeout(introTimer);
  }, []);

  return (
    <main>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="portfolio-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeInOut" } }}
            aria-label="Welcome to Muhammad Anas portfolio"
          >
            <motion.div
              className="portfolio-intro__content"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className="portfolio-intro__eyebrow">MOTORSPORT MINDSET / DEVELOPER</span>
              <div className="portfolio-intro__name">ANAS<span>.</span></div>
              <div className="portfolio-intro__rule"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.05, delay: 0.25, ease: "easeInOut" }} /></div>
              <span className="portfolio-intro__caption">CODE · CREATE · REPEAT</span>
              <div className="intro-loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.8, delay: .35, ease: "easeInOut" }} /></div>
              <span className="intro-loader-status">IGNITION SEQUENCE / READY</span>
            </motion.div>
            <span className="portfolio-intro__index">PORTFOLIO — 2026</span>
            <span className="intro-side-label">INDEPENDENT DEVELOPER / INDIA</span>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollProgress />
      <CursorFollower />
      <style>{`
        @media (max-width: 760px) {
          .about-photo-wrap {
            width: min(82%, 330px) !important;
            margin: 24px auto 0 !important;
          }
        }
      `}</style>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand">
          ANAS<span>®</span>
        </a>
        <div className="nav-center">
          MOTORSPORT MINDSET / DEVELOPER
        </div>
        <Magnetic>
          <a href="#contact" className="menu-link magnetic-target">
            LET'S TALK <ArrowUpRight size={16} />
          </a>
        </Magnetic>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-3d-scene" aria-hidden="true">
          <span className="hero-orbit hero-orbit--one" />
          <span className="hero-orbit hero-orbit--two" />
          <span className="hero-orbit hero-orbit--three" />
          <span className="hero-orbit-dot" />
          <span className="hero-orbit-core" />
        </div>
        <div className="formula-hero-hud" aria-hidden="true">
          <div className="formula-hud-top"><span>FIA / INSPIRED DESIGN</span><span>ANAS RACING DIVISION</span></div>
          <div className="formula-hud-number">01</div>
          <div className="formula-hud-bottom"><span>PRECISION IN EVERY PIXEL</span><span>DELHI / INDIA</span></div>
        </div>
        <div className="hero-top">
          <span>PORTFOLIO — MMXXVI</span>
          <span>FORMULA MOTORSPORT / FULL STACK DEVELOPER</span>
        </div>

        <div className="title-wrap">
          <h1>PORTFOLIO</h1>
          <motion.span
            className="title-symbol skull-symbol formula-mark"
            animate={{ y: [0, -7, 0], rotate: [0, -4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            aria-label="Formula racing mark"
          >
            F<span>01</span>
          </motion.span>
          <span className="title-small">THE FORMULA DIGITAL GARAGE</span>
        </div>

        <div className="hero-content">
          <motion.div
            className="hero-intro"
            variants={reveal}
            initial="hidden"
            animate="visible"
          >
            <span className="eyebrow">
              <span className="status-dot" /> HELLO, I'M
            </span>

            <h2>
              MUHAMMAD
              <br />
              ANAS<span className="red-dot">.</span>
            </h2>

            <p>
              Developer by craft. Motorsport mind by passion.
              I build digital experiences with the precision,
              curiosity and energy of a race team.
            </p>

            <a href="#projects" className="discover">
              EXPLORE MY WORK <ArrowDown size={16} />
            </a>

            <div className="hero-mini-info">
              <span>BASED IN INDIA</span>
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
          </motion.div>

          <motion.div
            className="portrait"
            initial={{ opacity: 0, y: 70, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="portrait-number">01 / 04</span>
            <div className="portrait-backdrop" />
            <div className="portrait-frame">
              <img src="/images/anas.jpg" alt="Muhammad Anas" />
            </div>
            <span className="portrait-stamp">ANAS®</span>
            <span className="portrait-label">THE PERSON BEHIND THE CODE ↗</span>
            <span className="portrait-orbit-text">CREATIVE MIND · DEVELOPER</span>
            <span className="portrait-coordinate">28°36' N / 77°12' E</span>
            <span className="portrait-corner portrait-corner--tl" />
            <span className="portrait-corner portrait-corner--br" />
            <span className="portrait-side-tag">BUILD / BREAK / REPEAT</span>
          </motion.div>

          <div className="hero-car-lane">
            <FormulaCarScene />
          </div>

          <div className="hero-side">
            <span>DESIGN</span>
            <motion.span
              className="side-star"
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              ✳
            </motion.span>
            <span>DEVELOP<br />CREATE<br />REPEAT</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE ↓</span>
          <span>EST. MMXXVI</span>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>
              FORMULA <b>▧</b> PRECISION <b>▧</b> PERFORMANCE <b>▧</b> FULL THROTTLE <b>▧</b>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="about section driver-section" id="about">
        <div className="section-label">01 / THE DRIVER PROFILE</div>
        <div className="about-topline" aria-hidden="true">
          <span>DRIVER PROFILE / ANAS</span>
          <span className="about-topline-line" />
          <span>DRIVEN BY CURIOSITY <b>✳</b></span>
        </div>

        <div className="about-content">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="eyebrow">THE PERSON BEHIND THE WHEEL</span>
            <h2>
              CURIOUS
              <br />
              MIND.
              <br />
              CREATIVE
              <br />
              <span>SOUL.</span>
            </h2>
            <motion.div
              className="about-photo-wrap"
              initial={{ opacity: 0, y: 35, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ rotate: 0, y: -7, scale: 1.015 }}
              style={{
                position: "relative",
                width: "min(100%, 410px)",
                marginTop: "34px",
                aspectRatio: "4 / 5",
                background: "#171717",
                overflow: "visible",
                boxShadow: "16px 18px 0 #d52c22",
              }}
            >
              <div className="about-photo-orbit" aria-hidden="true"><span /><span /><span /></div>
              <div className="about-photo-crosshair" aria-hidden="true">+</div>
              <img
                src="/images/about-portrait.webp"
                alt="Muhammad Anas standing beside a street art mural"
                loading="lazy"
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 48%",
                  filter: "contrast(1.08) saturate(1.12)",
                }}
              />
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(0,0,0,.04) 35%, rgba(0,0,0,.76) 100%)",
                pointerEvents: "none",
              }} />
              <span style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                padding: "8px 11px",
                background: "#d52c22",
                color: "#fff",
                fontSize: "9px",
                fontWeight: 900,
                letterSpacing: "2px",
                fontFamily: "monospace",
              }}>
                THE HUMAN SIDE
              </span>
              <span style={{
                position: "absolute",
                right: "-13px",
                top: "48%",
                transform: "rotate(90deg) translateX(50%)",
                transformOrigin: "right center",
                color: "#171717",
                background: "#eeeae0",
                padding: "8px 12px",
                fontSize: "9px",
                fontWeight: 900,
                letterSpacing: "2px",
                fontFamily: "monospace",
              }}>
                CREATIVE MIND / 2026
              </span>
              <div style={{
                position: "absolute",
                left: "20px",
                right: "20px",
                bottom: "20px",
                color: "#fff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "end",
                gap: "10px",
              }}>
                <div>
                  <div style={{
                    fontSize: "10px",
                    letterSpacing: "3px",
                    fontFamily: "monospace",
                    opacity: .8,
                    marginBottom: "7px",
                  }}>
                    OUTSIDE THE SCREEN
                  </div>
                  <div style={{
                    fontSize: "clamp(25px, 4vw, 38px)",
                    lineHeight: .9,
                    fontWeight: 900,
                    letterSpacing: "-2px",
                  }}>
                    ANAS<span style={{ color: "#ff5145" }}>®</span>
                  </div>
                </div>
                <span style={{
                  fontSize: "11px",
                  fontFamily: "monospace",
                  border: "1px solid rgba(255,255,255,.6)",
                  borderRadius: "50%",
                  width: "38px",
                  height: "38px",
                  display: "grid",
                  placeItems: "center",
                  flex: "0 0 auto",
                }}>
                  02
                </span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="about-text"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="about-kicker-row">
              <span className="about-kicker-index">01 — 03</span>
              <span className="about-kicker-rule" />
              <span className="about-kicker-text">THE PERSON BEHIND THE PIXELS</span>
            </div>
            <div className="about-icon"><Sparkles size={27} /></div>
            <p>
              I'm Muhammad Anas, a BCA student and aspiring
              Full Stack Developer passionate about creating
              meaningful digital experiences.
            </p>
            <p>
              I enjoy exploring new technologies, solving
              problems and transforming ideas into functional
              websites and applications.
            </p>
            <p>
              Currently learning, experimenting and building
              projects that help me grow as a developer.
            </p>
            <span className="signature">— ANAS.</span>

            <div className="about-principles" aria-label="My approach">
              <div><span>01</span><strong>THINK</strong><small>Start with curiosity</small></div>
              <div><span>02</span><strong>BUILD</strong><small>Turn ideas into products</small></div>
              <div><span>03</span><strong>IMPROVE</strong><small>Learn with every iteration</small></div>
            </div>

            <div className="about-details">
              <div>
                <span>EDUCATION</span>
                <strong>BACHELOR OF COMPUTER APPLICATIONS</strong>
              </div>
              <div>
                <span>FOCUS</span>
                <strong>FULL STACK DEVELOPMENT</strong>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PHASE 4 — PERFORMANCE DASHBOARD */}
      <section className="skills section performance-section" id="skills">
        <div className="section-label">02 / PERFORMANCE DASHBOARD</div>

        <div className="performance-header">
          <div className="skills-heading performance-title">
            <div>
              <p className="skills-kicker">SYSTEMS ONLINE / DEVELOPER TELEMETRY</p>
              <h2>SKILLS &amp;<br /><span>TECH STACK.</span></h2>
              <p className="performance-intro">My development toolkit, like a race car — a combination of the right parts, tuned through practice and real projects.</p>
            </div>
            <div className="performance-helmet" aria-hidden="true"><span>ANAS<br/>RACING</span><b>02</b></div>
          </div>
          <div className="performance-stats">
            <div><span className="performance-stat-icon">⌘</span><strong>{skills.length.toString().padStart(2, "0")}</strong><small>CORE SKILLS</small></div>
            <div><span className="performance-stat-icon">▤</span><strong>{projects.length.toString().padStart(2, "0")}</strong><small>FEATURED PROJECTS</small></div>
            <div><span className="performance-stat-icon">↗</span><strong>04</strong><small>SKILL CATEGORIES</small></div>
          </div>
        </div>

        <div className="performance-console">
          <div className="performance-gauge" aria-label="Six core skills in the portfolio">
            <div className="performance-gauge-ring"><div className="performance-gauge-inner"><span>06</span><small>CORE MODULES</small></div></div>
            <div className="performance-gauge-caption"><i /> SYSTEMS MAPPED</div>
          </div>

          <div className="performance-main">
            <div className="performance-controls" role="group" aria-label="Filter skills by category">
              {["ALL", "Frontend", "Programming", "Backend", "Database"].map((category) => (
                <button className={`skills-filter ${skillFilter === category ? "is-active" : ""}`} type="button" key={category} aria-pressed={skillFilter === category} onClick={() => setSkillFilter(category)}>
                  {category === "ALL" ? "ALL SYSTEMS" : category.toUpperCase()}
                </button>
              ))}
              <span className="skills-filter-count">{skills.filter(([, , category]) => skillFilter === "ALL" || category === skillFilter).length.toString().padStart(2, "0")} / 06</span>
            </div>

            <div className="performance-skill-grid">
              {skills.filter(([, , category]) => skillFilter === "ALL" || category === skillFilter).map(([number, name, category], index) => {
                const marks = ["HTML", "JS", "RE", "ND", "EX", "DB"];
                const descriptions = [
                  "Responsive structure and styling", "Web logic and interaction", "Component-based interfaces",
                  "Server-side JavaScript runtime", "APIs and backend application logic", "Database and data modelling"
                ];
                return (
                  <motion.article className="performance-skill-card" key={number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: index * 0.06 }}>
                    <div className="performance-skill-top"><span>{number} / 06</span><span className="performance-signal"><i /><i /><i /></span></div>
                    <div className="performance-skill-identity"><span className="performance-skill-mark">{marks[Number(number) - 1]}</span><div><small>{category}</small><h3>{name}</h3></div></div>
                    <p>{descriptions[Number(number) - 1]}</p>
                    <div className="performance-skill-bottom"><span>IN MY TOOLKIT</span><span className="performance-status"><i /> ACTIVE</span></div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="performance-stack-strip">
          <div className="performance-stack-copy"><span>THE DIGITAL GARAGE</span><strong>TOOLS I BUILD WITH.</strong><small>From writing code to shipping working applications.</small></div>
          <div className="performance-stack-tags"><span>REACT</span><span>NODE.JS</span><span>MONGODB</span><span>TAILWIND</span><span>VITE</span><span>GIT</span></div>
        </div>
        <div className="skills-note"><Terminal size={17} /> ALWAYS LEARNING. ALWAYS BUILDING.</div>
      </section>

      {/* MY JOURNEY */}
      <section className="journey section race-history-section" id="journey">
        <div className="section-label">03 / RACE HISTORY — THE JOURNEY</div>

        <div className="journey-heading">
          <div>
            <p className="journey-kicker">EVERY LAP TEACHES SOMETHING NEW.</p>
            <h2>LEARNING.<br /><span>BUILDING.</span><br />EVOLVING<span className="journey-heading-period">.</span></h2>
          </div>
          <p className="journey-intro">Every project starts with a question. Every challenge leaves me with something new to learn.</p>
        </div>

        <div className="journey-track journey-track--animated">
          <motion.svg
            className="journey-circuit"
            viewBox="0 0 1000 760"
            preserveAspectRatio="none"
            aria-hidden="true"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            <path className="journey-circuit-base" d="M500 12 C760 12 900 80 900 180 C900 280 730 300 500 300 C270 300 100 350 100 455 C100 560 270 600 500 600 C730 600 900 650 900 748" />
            <motion.path
              className="journey-circuit-progress"
              d="M500 12 C760 12 900 80 900 180 C900 280 730 300 500 300 C270 300 100 350 100 455 C100 560 270 600 500 600 C730 600 900 650 900 748"
              variants={{ hidden: { pathLength: 0, opacity: 0.3 }, visible: { pathLength: 1, opacity: 1, transition: { duration: 3.2, ease: "easeInOut" } } }}
            />
            {[{x:500,y:12},{x:900,y:180},{x:100,y:455},{x:900,y:748}].map((point, index) => (
              <circle key={index} className="journey-circuit-node" cx={point.x} cy={point.y} r="10" />
            ))}
          </motion.svg>
          {[
            { number: "01", phase: "THE FOUNDATION", title: "BCA — Computer Applications", description: "Building my understanding of computer applications, programming fundamentals and how technology works." },
            { number: "02", phase: "FRONTEND EXPLORATION", title: "Bringing ideas to the browser", description: "Learning HTML, CSS and JavaScript, then exploring React to create responsive and interactive interfaces." },
            { number: "03", phase: "BACKEND DEVELOPMENT", title: "Going beyond the interface", description: "Exploring Node.js, Express and MongoDB to understand APIs, server-side logic and data-driven applications." },
            { number: "04", phase: "LEARNING BY BUILDING", title: "Turning concepts into projects", description: "Working on projects like Studio7 and AutoMart, learning to connect frontend, backend and database into complete applications." },
          ].map((item, index) => (
            <motion.article
              className="journey-item"
              key={item.number}
              initial={{ opacity: 0, y: 55 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.2, 0.75, 0.25, 1] }}
            >
              <div className="journey-marker"><span>{item.number}</span></div>
              <div className="journey-copy">
                <span className="journey-phase">{item.phase}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <ArrowUpRight className="journey-arrow" size={24} />
            </motion.article>
          ))}
        </div>
        <div className="journey-footnote"><span className="journey-live-dot" /> CURRENTLY LEARNING. ALWAYS MOVING FORWARD.</div>
      </section>


      {/* BEHIND THE DEVELOPER */}
      <section className="behind section garage-section" id="behind">
        <div className="section-label">04 / THE GARAGE — BEHIND THE DEVELOPER</div>

        <div className="behind-heading">
          <div>
            <p className="behind-kicker">OFF THE TRACK / INTO THE WORKSPACE</p>
            <h2>NO FANCY<br />GARAGE. <span>JUST</span><br />CONSISTENCY.</h2>
          </div>
          <p className="behind-intro">
            Not every idea starts in a perfect workspace. Sometimes it starts
            with a laptop, a little time, and the willingness to keep learning.
          </p>
        </div>

        <div className="behind-gallery">
          <motion.figure
            className="behind-photo behind-photo--one"
            initial={{ opacity: 0, y: 65, rotate: -5 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.2, 0.75, 0.25, 1] }}
            whileHover={{ y: -10, rotate: 0, scale: 1.015 }}
          >
            <div className="behind-photo-frame behind-photo-frame--one">
              <img src="/images/behind-developer-01.jpg" alt="Laptop running Visual Studio Code beside a cup on my work table" loading="lazy" />
              <span className="behind-photo-index">FRAME / 01</span>
              <span className="behind-photo-sticker">CODE<br />& CHAI</span>
              <span className="behind-photo-cross" aria-hidden="true">+</span>
            </div>
            <figcaption>
              <span>01 — THE WORK IN PROGRESS</span>
              <strong>Building things, one line at a time.</strong>
            </figcaption>
          </motion.figure>

          <motion.figure
            className="behind-photo behind-photo--two"
            initial={{ opacity: 0, y: 75, rotate: 5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.2, 0.75, 0.25, 1] }}
            whileHover={{ y: -10, rotate: 0, scale: 1.015 }}
          >
            <div className="behind-photo-frame behind-photo-frame--two">
              <img src="/images/behind-developer-02.jpg" alt="My everyday laptop workspace at the salon" loading="lazy" />
              <span className="behind-photo-index">FRAME / 02</span>
              <span className="behind-photo-sticker behind-photo-sticker--two">WORK<br />IN REAL LIFE</span>
              <span className="behind-photo-cross" aria-hidden="true">✳</span>
            </div>
            <figcaption>
              <span>02 — MY EVERYDAY WORKSPACE</span>
              <strong>Ideas can grow anywhere.</strong>
            </figcaption>
          </motion.figure>
        </div>

        <div className="behind-footnote">
          <span className="behind-live-dot" />
          STARTED WITH WHAT I HAD. STILL BUILDING. STILL MOVING.
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects section" id="projects">
        <div className="section-label">05 / THE GARAGE — PROJECT GRID</div>

        <div className="garage-intro">
          <div className="garage-intro-copy">
            <span className="garage-kicker">ANAS RACING // ENGINEERING BAY</span>
            <h2>BUILT TO<br /><span>PERFORM.</span></h2>
            <p>Ideas leave the drawing board here. Explore the systems I've designed, built and brought to life — each one a different engineering challenge.</p>
          </div>
          <div className="garage-status-panel" aria-label="Garage project statistics">
            <div className="garage-status-head"><span>GARAGE STATUS</span><i /> <b>ALL SYSTEMS READY</b></div>
            <div className="garage-stat-grid">
              <div><strong>02</strong><small>PROJECTS</small></div>
              <div><strong>01</strong><small>FULL-STACK SYSTEM</small></div>
              <div><strong>02</strong><small>LIVE DEMO BUILDS</small></div>
            </div>
            <div className="garage-status-foot"><span>BUILD / TEST / ITERATE</span><span>DELHI · INDIA</span></div>
          </div>
        </div>

        <div className="garage-grid-label"><span>01—02 / CURRENT LINE-UP</span><span>SELECT A MACHINE TO INSPECT</span></div>
        <div className="project-list project-list--garage">
          {projects.map((project) => (
            <Fragment key={project.number}>
            <motion.article
              className="project-item project-item--cinematic"
              initial={{ opacity: 0, y: 70, rotateX: 5 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.75,
                delay: project.number === "01" ? 0 : 0.14,
                ease: [0.2, 0.75, 0.25, 1],
              }}
              whileHover={{ x: 7, scale: 1.006 }}
              style={{ transformPerspective: 1100, transformOrigin: "center bottom" }}
            >
              <span className="project-number">{project.number}</span>

              <motion.div
                className="project-visual project-visual--cinematic"
                whileHover={{ scale: 1.025, rotate: -0.6 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.name} project preview`}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                    }}
                  />
                ) : project.visualType === "salon" ? (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      minHeight: "220px",
                      boxSizing: "border-box",
                      padding: "clamp(18px, 4vw, 34px)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      color: "#f7eee2",
                      background:
                        "radial-gradient(circle at 80% 20%, rgba(205,154,112,.35), transparent 35%), linear-gradient(135deg,#29201e,#60483c 58%,#171514)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", letterSpacing: "2px" }}>
                      <span>STUDIO / BEAUTY</span>
                      <span>EST. 2026</span>
                    </div>
                    <div style={{ position: "relative", zIndex: 1 }}>
                      <div style={{ fontSize: "clamp(28px, 5vw, 52px)", lineHeight: .95, fontWeight: 800, letterSpacing: "-2px" }}>
                        YOUR<br />BEAUTY.
                      </div>
                      <div style={{ marginTop: "12px", fontSize: "10px", letterSpacing: "3px", color: "#e3b994" }}>
                        YOUR STYLE · YOUR MOMENT
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,.35)", paddingTop: "12px", fontSize: "9px", letterSpacing: "2px" }}>
                      <span>EXPLORE SERVICES</span>
                      <span style={{ fontSize: "20px" }}>↗</span>
                    </div>
                    <div style={{ position: "absolute", width: "180px", height: "180px", border: "1px solid rgba(235,195,160,.25)", borderRadius: "50%", right: "-45px", top: "25%" }} />
                  </div>
                ) : (
                  <>
                    <span>{project.symbol}</span>
                    <div className="visual-cross">✳</div>
                  </>
                )}
              </motion.div>

              <div className="project-info">
                <span className="project-type">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                {project.gallery && (
                  <>
                    <div style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
                      gap: "8px",
                      marginTop: "22px",
                    }}>
                      {project.gallery.map((photo) => (
                        <div key={photo.src}>
                          <img
                            src={photo.src}
                            alt={photo.label}
                            loading="lazy"
                            style={{
                              width: "100%",
                              aspectRatio: "16/10",
                              objectFit: "cover",
                              objectPosition: "top",
                              border: "1px solid #55534d",
                              display: "block",
                            }}
                          />
                          <span style={{
                            display: "block",
                            fontSize: "9px",
                            marginTop: "7px",
                            color: "#aaa69b",
                            fontFamily: "monospace",
                          }}>
                            {photo.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => setDemoType(project.number === "01" ? "studio7" : "automart")}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "12px",
                        marginTop: "25px",
                        padding: "15px 20px",
                        border: "none",
                        background: "#d52c22",
                        color: "#fff",
                        fontSize: "11px",
                        fontFamily: "monospace",
                        cursor: "pointer",
                        letterSpacing: "1px",
                      }}
                    >
                      {project.number === "01" ? "VIEW STUDIO7 DEMO" : "VIEW AUTOMART DEMO"}
                      <ArrowUpRight size={17} />
                    </button>

                    <p style={{
                      fontSize: "10px",
                      color: "#aaa69b",
                      marginTop: "10px",
                    }}>
                      Private production system · Sample demo only
                    </p>
                  </>
                )}
              </div>

              <ArrowUpRight className="project-arrow" size={30} />
            </motion.article>
            {project.number === "01" && (
        <motion.section
          className="studio-case-study"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="case-study-topline">
            <span>FEATURED CASE STUDY / 001</span>
            <span>REAL-WORLD BUSINESS SOFTWARE</span>
          </div>

          <div className="case-study-heading">
            <div>
              <span className="project-type">THE THINKING BEHIND THE BUILD</span>
              <h3>STUDIO7<span>.</span><br />FROM DAILY TASKS<br />TO ONE WORKSPACE.</h3>
            </div>
            <p>
              A salon management and billing application designed around
              everyday operations — bringing billing, staff attendance,
              customer records and expense tracking into one place.
            </p>
          </div>

          <div className="case-study-grid">
            <article className="case-study-block case-study-problem">
              <span className="case-index">01 / THE CHALLENGE</span>
              <h4>THE PROBLEM</h4>
              <p>
                Salon operations involve several connected tasks: preparing
                customer bills, keeping track of staff attendance, finding
                customer details and monitoring routine expenses. Handling
                these activities separately can make daily tracking harder.
              </p>
            </article>

            <article className="case-study-block case-study-solution">
              <span className="case-index">02 / THE APPROACH</span>
              <h4>THE SOLUTION</h4>
              <p>
                I worked on a centralized digital workspace that brings the
                main workflows together, with an admin-facing interface and
                backend APIs connected to a MongoDB database.
              </p>
            </article>

            <article className="case-study-block case-study-features">
              <span className="case-index">03 / WHAT IT DOES</span>
              <h4>CORE FEATURES</h4>
              <ul>
                <li><span>01</span> Invoice generation and bill history</li>
                <li><span>02</span> Customer records and lookup</li>
                <li><span>03</span> Staff attendance check-in / check-out</li>
                <li><span>04</span> Expense entry and category tracking</li>
                <li><span>05</span> Dashboard summaries and reports</li>
              </ul>
            </article>

            <article className="case-study-block case-study-stack">
              <span className="case-index">04 / THE TOOLKIT</span>
              <h4>TECH STACK</h4>
              <div className="case-stack-list">
                {["React", "Node.js", "Express.js", "MongoDB", "REST APIs"].map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <p className="case-stack-note">
                A MERN-based application with a React frontend, Express /
                Node backend and MongoDB for persistent data.
              </p>
            </article>
          </div>

          <div className="case-study-bottom">
            <div>
              <span className="case-index">05 / WHAT I LEARNED</span>
              <h4>BUILDING FOR REAL WORKFLOWS.</h4>
            </div>
            <p>
              This project gave me practical experience connecting frontend
              screens with backend APIs, managing structured data and
              thinking through how different parts of a business workflow
              depend on one another.
            </p>
          </div>

          <div className="case-study-cta">
            <span>TAKE A CLOSER LOOK AT THE DEMO</span>
            <button type="button" onClick={() => setDemoType("studio7")}>
              OPEN STUDIO7 DEMO <ArrowUpRight size={17} />
            </button>
          </div>
        </motion.section>
            )}
            </Fragment>
          ))}
        </div>


      </section>

      {/* DEMO MODAL */}
      <AnimatePresence>
        {demoType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoType(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1000,
              background: "rgba(0,0,0,.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "15px",
              overflowY: "auto",
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: .95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: .95 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "1100px",
                maxHeight: "94vh",
                overflowY: "auto",
                background: "#f2f5f0",
                padding: "15px",
                borderRadius: "17px",
              }}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                padding: "5px 5px 15px",
                color: "#173c2b",
              }}>
                <div>
                  <strong style={{ fontSize: "16px" }}>
                    {demoType === "studio7" ? "STUDIO7 / INTERACTIVE DEMO" : "AUTOMART / INTERACTIVE DEMO"}
                  </strong>
                  <p style={{ fontSize: "10px", marginTop: "4px" }}>
                    Sample environment · No real data
                  </p>
                </div>

                <button
                  onClick={() => setDemoType(null)}
                  aria-label="Close demo"
                  style={{
                    border: "none",
                    background: "#e2e9e2",
                    borderRadius: "50%",
                    width: "38px",
                    height: "38px",
                    cursor: "pointer",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <X size={21} />
                </button>
              </div>

              <Suspense fallback={<div style={{ padding: "32px", textAlign: "center", color: "#173c2b" }}>Loading interactive demo…</div>}>
                {demoType === "studio7" ? <DemoDashboard /> : <AutoMartDemo />}
              </Suspense>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTACT */}
      <motion.footer
        className="footer section footer--cinematic"
        id="contact"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="footer-glow footer-glow--one" />
        <div className="footer-glow footer-glow--two" />
        <div className="footer-orbit" aria-hidden="true">A</div>
        <div className="finish-line" aria-hidden="true"><span>FINISH LINE</span><i /></div>

        <div className="footer-content">
          <div className="section-label">06 / THE FINISH LINE</div>
          <div className="footer-race-meta"><span>FINAL LAP / 2026</span><span>DRIVER: ANAS</span><span>STATUS: READY FOR THE NEXT BUILD</span></div>
          <span className="eyebrow">HAVE AN IDEA? <i className="availability-dot" /> OPEN TO OPPORTUNITIES</span>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            LET'S MAKE
            <br />
            SOMETHING
            <br />
            <span>GREAT.</span>
          </motion.h2>

          <p className="footer-description">
            Have a project, opportunity or just want to say hello?
            My inbox is always open. Let's build something meaningful.
          </p>

          <Magnetic>
            <a className="email-link magnetic-target" href="mailto:yourmail@example.com">
              LET'S TALK <ArrowUpRight size={20} />
            </a>
          </Magnetic>

          <div className="footer-social-heading">CONNECT / THE PADDOCK</div>
          <div className="socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB <span>↗</span></a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN <span>↗</span></a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM <span>↗</span></a>
            <a href="mailto:yourmail@example.com"><Mail size={17} /> EMAIL</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>MUHAMMAD ANAS © 2026</span>
          <span>BUILT WITH CURIOSITY. POWERED BY POSSIBILITY.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </motion.footer>
    </main>
  );
}

export default App;
