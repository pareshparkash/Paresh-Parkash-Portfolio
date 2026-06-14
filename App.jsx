// ═══════════════════════════════════════════════════════
//  App.jsx  —  Paresh Parkash Portfolio (React Version)
//  Run with: npm start  (after npm install)
// ═══════════════════════════════════════════════════════

import { useState, useEffect, useRef } from "react";
import "./App.css";

/* ── DATA ─────────────────────────────────────────────── */
const NAV_LINKS = ["about", "skills", "projects", "education", "certifications", "contact"];

const SKILLS_LEFT = [
  { icon: "⚙️", name: "C++",    pct: 85 },
  { icon: "💻", name: "C",      pct: 75 },
  { icon: "🌐", name: "HTML",   pct: 90 },
  { icon: "🎨", name: "CSS",    pct: 85 },
  { icon: "🐍", name: "Python", pct: 78 },
];

const SKILLS_RIGHT = [
  { icon: "🔷", name: "Object-Oriented Programming",  pct: 82 },
  { icon: "🔗", name: "Data Structures & Algorithms", pct: 75 },
  { icon: "🗄️", name: "Database Fundamentals",        pct: 70 },
  { icon: "🐙", name: "Git & GitHub",                 pct: 72 },
  { icon: "🧠", name: "Problem Solving",              pct: 88 },
];

const TECH_PILLS = [
  { icon: "⚙️", name: "C++" },
  { icon: "🐍", name: "Python" },
  { icon: "🌐", name: "HTML/CSS" },
  { icon: "🔷", name: "OOP" },
  { icon: "🗄️", name: "SQL Basics" },
  { icon: "🐙", name: "Git/GitHub" },
  { icon: "📊", name: "Excel/Power BI" },
  { icon: "🔒", name: "Cybersecurity" },
  { icon: "🔗", name: "Networking" },
];

const PROJECTS = [
  {
    num: "PROJECT 01", icon: "🚗", title: "Car Parking Management System",
    desc: "A C++ console program that manages a parking area. It tracks vehicle entry and exit, assigns slots, and calculates the parking fee automatically.",
    tags: ["C++", "Console App", "File I/O"],
  },
  {
    num: "PROJECT 02", icon: "🏗️", title: "Car Parking System (OOP)",
    desc: "Same parking system but rebuilt using OOP. I used classes, objects, inheritance, and encapsulation to make the code cleaner and better organized.",
    tags: ["C++", "OOP", "Inheritance"],
  },
  {
    num: "PROJECT 03", icon: "💊", title: "Pharmacy Inventory System",
    desc: "A C++ program for managing a pharmacy's stock. It keeps track of medicines, checks expiry dates, updates quantities, and shows stock reports.",
    tags: ["C++", "OOP", "Data Management"],
  },
];

const EDUCATION = [
  {
    badge: "🎓 Current", degree: "Bachelor of Computer Science (BSCS)",
    uni: "Muhammad Ali Jinnah University (MAJU)", period: "Feb 2025 — Dec 2028 (Expected)",
    desc: "Currently in 3rd semester. I'm studying Data Structures, OOP, Databases, Networking, and more. I also work on personal projects and certifications outside class.",
  },
  {
    badge: "📘 Completed", degree: "Pre-Medical (FSc)",
    uni: "S.A.L — Shah Abdul Latif Govt. Degree Science College", period: "May 2022 — May 2023 · Mirpurkhas, Sindh",
    desc: "Completed FSc Pre-Medical. Learned to think analytically and solve problems — habits that still help me in programming today.",
  },
];

const CERTS = [
  { icon: "⚙️", color: "blue",   name: "C++ Essential 2",                   org: "Programming Fundamentals" },
  { icon: "🌐", color: "cyan",   name: "Industrial Networking Essentials",   org: "Networking & Infrastructure" },
  { icon: "🤖", color: "purple", name: "Workshop: AI, Careers & LinkedIn",   org: "Professional Development" },
  { icon: "🔒", color: "green",  name: "Industrial Cybersecurity Essentials", org: "Cybersecurity & Security" },
];

const CONTACT_ITEMS = [
  { icon: "✉️", label: "Email",      val: "soniparesh348@gmail.com",                                      href: "mailto:soniparesh348@gmail.com" },
  { icon: "📞", label: "Phone",      val: "+92 335 3655201",                                              href: null },
  { icon: "💼", label: "LinkedIn",   val: "paresh-parkash-6a1a74390",                                     href: "https://www.linkedin.com/in/paresh-parkash-6a1a74390" },
  { icon: "🐱", label: "GitHub",     val: "github.com/pareshparkash",                                    href: "https://github.com/pareshparkash" },
  { icon: "📍", label: "Location",   val: "Karachi, Pakistan",                                            href: null },
  { icon: "🎓", label: "University", val: "MAJU, Karachi",                                               href: null },
];

/* ── HOOK: Intersection Observer ─────────────────────── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── SKILL BAR ───────────────────────────────────────── */
function SkillBar({ icon, name, pct }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setWidth(pct); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [pct]);
  return (
    <div className="skill-item">
      <div className="skill-meta">
        <span className="skill-name-text"><span className="s-icon">{icon}</span> {name}</span>
        <span className="skill-pct">{pct}%</span>
      </div>
      <div className="skill-track" ref={ref}>
        <div className="skill-bar" style={{ width: `${width}%`, transition: "width 1.2s cubic-bezier(.4,0,.2,1)" }} />
      </div>
    </div>
  );
}

/* ── MAIN APP ────────────────────────────────────────── */
export default function App() {
  const [dark, setDark]         = useState(true);
  const [loaded, setLoaded]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobile] = useState(false);
  const [showTop, setShowTop]   = useState(false);
  const [activeSection, setActive] = useState("home");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  // Loader
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 1700); return () => clearTimeout(t); }, []);

  // Scroll effects
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      setShowTop(window.scrollY > 400);
      let cur = "home";
      document.querySelectorAll("section[id]").forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) cur = s.id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = () => {
    alert("Thank you! Please email me directly at soniparesh348@gmail.com or connect on LinkedIn.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div data-theme={dark ? "dark" : "light"}>

      {/* LOADER */}
      {!loaded && (
        <div id="loader">
          <div className="loader-name">PP</div>
          <div className="loader-bar-track"><div className="loader-bar" /></div>
          <div className="loader-dots"><span /><span /><span /></div>
        </div>
      )}

      {/* NAVBAR */}
      <nav id="navbar" className={scrolled ? "scrolled" : ""}>
        <div className="nav-brand">PP<span>.</span></div>
        <ul className="nav-links">
          {NAV_LINKS.map(l => (
            <li key={l}>
              <a href={`#${l}`} style={{ color: activeSection === l ? "var(--blue)" : "" }}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button className="theme-btn" onClick={() => setDark(d => !d)}>{dark ? "🌙" : "☀️"}</button>
          <a href="#contact" className="nav-resume">Download CV</a>
          <div className="hamburger" onClick={() => setMobile(o => !o)}>
            <span /><span /><span />
          </div>
        </div>
      </nav>
      {mobileOpen && (
        <div className="mobile-menu open">
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l}`} onClick={() => setMobile(false)}>
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </a>
          ))}
        </div>
      )}

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-bg">
          <div className="hero-grid" />
          <div className="hero-orb1" /><div className="hero-orb2" />
        </div>
        <div className="hero-content">
          <div className="hero-badge reveal visible">
            <span className="hero-badge-dot" /> CS Student · Karachi, Pakistan
          </div>
          <h1 className="reveal visible delay-1">
            <span className="name">Paresh Parkash</span>
            <span className="role">Software Developer</span>
          </h1>
          <p className="hero-tagline reveal visible delay-2">"I love coding and learning new things every day."</p>
          <p className="hero-sub reveal visible delay-3">
            3rd Semester CS Student at MAJU, Karachi. I enjoy building projects, solving problems, and growing my skills in web development and programming.
          </p>
          <div className="hero-btns reveal visible delay-4">
            <a href="#projects" className="btn-primary">View Projects →</a>
            <a href="#contact"  className="btn-ghost">Contact Me</a>
          </div>
          <div className="hero-chips reveal visible delay-5">
            {["C++","Python","HTML/CSS","OOP","Data Structures","Git & GitHub"].map(c => (
              <span className="chip" key={c}>{c}</span>
            ))}
          </div>
        </div>
        <div className="hero-scroll"><div className="scroll-arrow" /></div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="reveal-left visible">
              <div className="about-card">
                <div className="about-avatar">PP</div>
                <div className="about-name">Paresh Parkash</div>
                <div className="about-role">BS Computer Science · 3rd Semester</div>
                <div className="about-info-row">
                  {[
                    { i:"🎓", v:"Muhammad Ali Jinnah University (MAJU)" },
                    { i:"📍", v:"Karachi, Pakistan" },
                    { i:"✉️", v:<a href="mailto:soniparesh348@gmail.com" style={{color:"var(--blue)"}}>soniparesh348@gmail.com</a> },
                    { i:"📞", v:"+92 335 3655201" },
                    { i:"💼", v:<a href="https://www.linkedin.com/in/paresh-parkash-6a1a74390" target="_blank" rel="noreferrer" style={{color:"var(--blue)"}}>LinkedIn Profile</a> },
                    { i:"🐱", v:<a href="https://github.com/pareshparkash" target="_blank" rel="noreferrer" style={{color:"var(--blue)"}}>github.com/pareshparkash</a> },
                  ].map((item,i) => (
                    <div className="about-info-item" key={i}>
                      <div className="icon">{item.i}</div><span>{item.v}</span>
                    </div>
                  ))}
                </div>
                <div className="social-row">
                  <a href="https://www.linkedin.com/in/paresh-parkash-6a1a74390" target="_blank" rel="noreferrer" className="soc-btn">in</a>
                  <a href="https://github.com/pareshparkash" target="_blank" rel="noreferrer" className="soc-btn">⌥</a>
                  <a href="mailto:soniparesh348@gmail.com" className="soc-btn">@</a>
                </div>
              </div>
            </div>
            <div className="about-text reveal-right visible">
              <div className="eyebrow">Who I Am</div>
              <h2 className="section-title">Passionate About <em>Technology</em> & Problem Solving</h2>
              <div className="accent-line" />
              <p>I'm a CS student in my 3rd semester at MAJU, Karachi. I started learning programming because I wanted to build things — and now I can't stop.</p>
              <p>I work with C++, Python, and web technologies. I like writing clean code and making projects that actually work. I'm always trying to improve and learn something new.</p>
              <p>My goal is to become a software developer. I'm looking for internship opportunities where I can work with a team, gain real experience, and grow professionally.</p>
              <div className="about-interest-tags">
                {["Web Development","Data Structures","Databases","Cybersecurity","OOP","Problem Solving"].map(t => (
                  <span className="interest-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-section" id="skills">
        <div className="container">
          <div className="reveal visible" style={{textAlign:"center",marginBottom:"3rem"}}>
            <div className="eyebrow">Skills</div>
            <h2 className="section-title">Technical <em>Skills</em></h2>
            <div className="accent-line" style={{margin:"0 auto 1rem"}} />
            <p className="section-desc" style={{margin:"0 auto"}}>Languages and tools I've learned through my studies and personal projects.</p>
          </div>
          <div className="skills-wrapper">
            <div className="reveal-left visible">
              <h3>Programming Languages</h3>
              {SKILLS_LEFT.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
            <div className="reveal-right visible">
              <h3>Technical Skills</h3>
              {SKILLS_RIGHT.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
          </div>
          <div className="tech-grid reveal visible" style={{marginTop:"3rem"}}>
            {TECH_PILLS.map(p => (
              <div className="tech-pill" key={p.name}>
                <span className="t-icon">{p.icon}</span>{p.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects-section" id="projects">
        <div className="container">
          <div className="reveal visible" style={{textAlign:"center"}}>
            <div className="eyebrow">My Work</div>
            <h2 className="section-title">My <em>Projects</em></h2>
            <div className="accent-line" style={{margin:"0 auto 1rem"}} />
            <p className="section-desc" style={{margin:"0 auto"}}>Projects I built during my semester using C++ and OOP concepts.</p>
          </div>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div className={`project-card reveal visible delay-${i+1}`} key={p.num}>
                <div className="project-num">{p.num}</div>
                <span className="project-icon">{p.icon}</span>
                <div className="project-title">{p.title}</div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">{p.tags.map(t => <span className="p-tag" key={t}>{t}</span>)}</div>
                <a href="https://github.com/pareshparkash" target="_blank" rel="noreferrer" className="project-link">View on GitHub →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="edu-section" id="education">
        <div className="container">
          <div className="reveal visible">
            <div className="eyebrow">Academic Journey</div>
            <h2 className="section-title">My <em>Education</em></h2>
            <div className="accent-line" />
          </div>
          <div className="edu-grid">
            {EDUCATION.map((e, i) => (
              <div className={`edu-card reveal visible delay-${i+1}`} key={e.degree}>
                <div className="edu-badge">{e.badge}</div>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-uni">{e.uni}</div>
                <div className="edu-period">{e.period}</div>
                <p className="edu-desc">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="certs-section" id="certifications">
        <div className="container">
          <div className="reveal visible" style={{textAlign:"center"}}>
            <div className="eyebrow">Certifications</div>
            <h2 className="section-title">Certifications & <em>Licenses</em></h2>
            <div className="accent-line" style={{margin:"0 auto 1rem"}} />
            <p className="section-desc" style={{margin:"0 auto"}}>Courses and workshops I completed to learn beyond the classroom.</p>
          </div>
          <div className="certs-grid">
            {CERTS.map((c, i) => (
              <div className={`cert-card reveal visible delay-${i+1}`} key={c.name}>
                <div className={`cert-icon-wrap cert-icon-${c.color}`}>{c.icon}</div>
                <div className="cert-name">{c.name}</div>
                <div className="cert-org">{c.org}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="container">
          <div className="reveal visible" style={{textAlign:"center",marginBottom:"3rem"}}>
            <div className="eyebrow">Get In Touch</div>
            <h2 className="section-title">Let's <em>Connect</em></h2>
            <div className="accent-line" style={{margin:"0 auto 1rem"}} />
            <p className="section-desc" style={{margin:"0 auto"}}>Looking for internship opportunities. Feel free to message me anytime!</p>
          </div>
          <div className="contact-wrapper">
            <div className="contact-info-box reveal-left visible">
              <div className="contact-info-title">Contact Information</div>
              {CONTACT_ITEMS.map(item => (
                <div className="contact-item" key={item.label}>
                  <div className="c-icon">{item.icon}</div>
                  <div>
                    <div className="c-label">{item.label}</div>
                    <div className="c-val">
                      {item.href
                        ? <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{item.val}</a>
                        : item.val}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="contact-form-box reveal-right visible">
              <div className="form-row">
                <div className="form-field">
                  <label>Your Name</label>
                  <input type="text" placeholder="John Doe" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} />
                </div>
                <div className="form-field">
                  <label>Your Email</label>
                  <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))} />
                </div>
              </div>
              <div className="form-field">
                <label>Subject</label>
                <input type="text" placeholder="Internship Opportunity / Collaboration..." value={form.subject} onChange={e => setForm(f=>({...f,subject:e.target.value}))} />
              </div>
              <div className="form-field">
                <label>Message</label>
                <textarea placeholder="Hi Paresh, I'd love to connect about..." value={form.message} onChange={e => setForm(f=>({...f,message:e.target.value}))} />
              </div>
              <button className="form-submit" onClick={handleSubmit}>Send Message →</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-brand">Paresh Parkash</div>
          <div className="footer-links">
            {["home","about","projects","contact"].map(l => (
              <a href={`#${l}`} key={l}>{l.charAt(0).toUpperCase()+l.slice(1)}</a>
            ))}
          </div>
          <div className="footer-right">© 2025 Paresh Parkash · MAJU, Karachi</div>
        </div>
      </footer>

      {/* SCROLL TO TOP */}
      <button
        id="scroll-top"
        className={showTop ? "visible" : ""}
        onClick={() => window.scrollTo({top:0,behavior:"smooth"})}
        title="Back to top"
      >↑</button>

    </div>
  );
}
