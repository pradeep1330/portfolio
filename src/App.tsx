/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from "react";
import { 
  motion, 
  AnimatePresence, 
  LayoutGroup 
} from "motion/react";
import { 
  Cpu, 
  Code, 
  Layers, 
  Database, 
  Cloud, 
  Wrench, 
  ArrowUpRight, 
  Download, 
  Mail, 
  Linkedin, 
  Github, 
  MapPin, 
  ExternalLink, 
  ChevronRight, 
  Activity, 
  User, 
  Award, 
  GraduationCap, 
  ArrowUp, 
  Menu, 
  X, 
  CheckCircle, 
  Copy, 
  Search, 
  Filter, 
  Sparkles,
  Terminal
} from "lucide-react";

// Modular Imports
import { CERTIFICATIONS, SKILLS_DATA, SKILL_CATEGORIES, PROJECTS } from "./data/portfolioData";
import HeroCanvasParticles from "./components/HeroCanvasParticles";
import TypewriterHeadline from "./components/TypewriterHeadline";
import StatCounter from "./components/StatCounter";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeSkillTab, setActiveSkillTab] = useState("All");
  const [certFilter, setCertFilter] = useState("All");
  const [certSearch, setCertSearch] = useState("");
  const [copiedText, setCopiedText] = useState("");
  
  // Custom Card Mouse Tracker for Spotlights
  const [mousePositions, setMousePositions] = useState<Record<string, { x: number; y: number }>>({});

  // Timeline Highlight Action state
  const [hoveredTimelineIdx, setHoveredTimelineIdx] = useState<number | null>(null);

  // Resume Generator function - synthesizes on client-side & triggers direct browser download
  const generateResume = () => {
    const rContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Pradeep Pankaj - Resume</title>
    <style>
        body { font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 40px auto; padding: 20px; }
        header { border-bottom: 2px solid #06b6d4; padding-bottom: 20px; margin-bottom: 25px; }
        h1 { margin: 0; color: #0f172a; font-size: 2.5em; }
        .title { font-size: 1.25em; color: #06b6d4; font-weight: bold; margin-top: 5px; }
        .meta { color: #64748b; font-size: 0.9em; margin-top: 10px; display: flex; flex-wrap: wrap; gap: 15px; }
        h2 { color: #1e293b; font-size: 1.4em; border-left: 4px solid #8b5cf6; padding-left: 10px; margin-top: 30px; margin-bottom: 15px; }
        .job { margin-bottom: 20px; }
        .job-title { font-weight: bold; font-size: 1.1em; color: #0f172a; display: flex; justify-content: space-between; }
        .job-meta { color: #64748b; font-size: 0.95em; italic: true; margin-bottom: 8px; }
        ul { padding-left: 20px; margin: 5px 0; }
        li { margin-bottom: 6px; }
        .skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; }
        .skill-item { margin-bottom: 5px; }
        .skill-category { font-weight: bold; color: #475569; }
        .project { margin-bottom: 20px; }
        .project-title { font-weight: bold; color: #0f172a; display: flex; justify-content: space-between; }
        .print-btn { background: #06b6d4; color: white; border: none; padding: 10px 20px; font-weight: bold; border-radius: 5px; cursor: pointer; float: right; }
        @media print { .print-btn { display: none; } }
    </style>
</head>
<body>
    <button class="print-btn" onclick="window.print()">Print / Save PDF</button>
    <header>
        <h1>Pradeep Pankaj</h1>
        <div class="title">Full-Stack Developer · AI Engineer</div>
        <div class="meta">
            <span>Email: pradeeppankaj601@gmail.com</span>
            <span>Location: Kota, Rajasthan, India</span>
            <span>LinkedIn: linkedin.com/in/pradeep-pankaj-/</span>
            <span>GitHub: github.com/pradeeppankaj</span>
        </div>
    </header>

    <section>
        <h2>Professional Summary</h2>
        <p>I am a results-driven Full-Stack Developer and AI Engineer with a strong foundation in building scalable web applications and developing robust machine learning pipelines. With hands-on experience deploying AI solutions on enterprise platforms like IBM Watsonx and IBM Cloud, I specialize in translating complex algorithms into responsive, user-centric digital products that solve real-world problems.</p>
    </section>

    <section>
        <h2>Work Experience</h2>
        <div class="job">
            <div class="job-title">
                <span>AI Developer & ML Intern</span>
                <span>2025 - April 2026</span>
            </div>
            <div class="job-meta">CSRBOX® · IBM SkillsBuild (AICTE-Recognised) | Remote Internship</div>
            <ul>
                <li>Deployed an AI feedback loop using <strong>IBM Watsonx</strong> that reduced customer support ticket volume by <strong>30%</strong>, directly improving team operational efficiency and resolution SLAs.</li>
                <li>Built and integrated AI-driven modules into a production MERN stack application, cutting manual data processing time by <strong>25%</strong> through automated pipeline design.</li>
                <li>Architected and tested <strong>multi-agent AI pipelines</strong> on <strong>IBM Cloud</strong>, gaining production-level experience with agentic AI workflows and orchestration patterns.</li>
                <li>Integrated <strong>IBM Granite</strong> foundation models into software development automation workflows using advanced prompt engineering and model integration techniques.</li>
                <li>Designed RESTful API endpoints for AI feature consumption, improving backend throughput via optimised <strong>MongoDB aggregation</strong> and query handling.</li>
                <li>Contributed to an AICTE-recognised social-impact platform driving measurable UN SDG outcomes, serving <strong>1,000+ end users</strong> — shipped <strong>3 production features</strong> in 6-week Agile sprint cycles.</li>
            </ul>
        </div>
    </section>

    <section>
        <h2>Key Projects</h2>
        <div class="project">
            <div class="project-title">
                <span>SmartSense — NLP-Powered Support Ticket Classifier</span>
                <span>2025</span>
            </div>
            <ul>
                <li>Fine-tuned a BERT-based multi-class NLP classifier to automatically categorise and route support tickets across 8 intent classes on 50,000+ labelled samples.</li>
                <li>Achieved <strong>91.4% classification accuracy</strong>, outperforming baseline models by 14% on test data.</li>
                <li>Deployed as a production FastAPI service processing 500+ tickets/day with sub-200ms median response, containerised with Docker.</li>
            </ul>
        </div>
        <div class="project">
            <div class="project-title">
                <span>DevFlow — Real-Time Developer Collaboration Platform</span>
                <span>2025 - 2026</span>
            </div>
            <ul>
                <li>Architected full-stack MERN platform supporting real-time boards, code snippet sharing and project management workspace.</li>
                <li>Implemented Socket.io WebSocket servers scaling to 150+ concurrent users with efficient pub/sub broadcast optimization.</li>
                <li>Deployed on Vercel and Railway via Github Actions with <strong>98.5% uptime</strong> and secure JWT / Cloudinary media pipelines.</li>
            </ul>
        </div>
    </section>

    <section>
        <h2>Technical Skills</h2>
        <div class="skills-grid">
            <div class="skill-item"><span class="skill-category">Languages:</span> Python, JavaScript (ES6+), C++</div>
            <div class="skill-item"><span class="skill-category">Frontend Frameworks:</span> React.js, Redux Toolkit, HTML5, CSS3, Responsive Design</div>
            <div class="skill-item"><span class="skill-category">Backend & Servers:</span> Node.js, Express.js, REST APIs, WebSockets (Socket.io)</div>
            <div class="skill-item"><span class="skill-category">Databases:</span> MongoDB, MySQL</div>
            <div class="skill-item"><span class="skill-category">Artificial Intelligence:</span> scikit-learn, HuggingFace, BERT, Watsonx, Granite, Prompting, LLMs, Agents</div>
            <div class="skill-item"><span class="skill-category">DevOps & Cloud:</span> Google Cloud Platform, Docker, Vercel, Railway, GitHub Actions, CI/CD</div>
        </div>
    </section>

    <section>
        <h2>Education</h2>
        <p><strong>B.Tech in Computer Science Engineering</strong> (Expected Apr 2029)<br>
        Arya College of Engineering, Jaipur · Rajasthan Technical University<br>
        Jaipur, Rajasthan, India | Aug 2025 - Present</p>
    </section>
</body>
</html>`;

    const blob = new Blob([rContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Pradeep_Pankaj_Resume.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    triggerToast("Resume downloaded successfully! Open the file to view layout or print to PDF.");
  };

  const triggerToast = (msg: string) => {
    setCopiedText(msg);
    setTimeout(() => {
      setCopiedText("");
    }, 4000);
  };

  // Skip the Loader immediately
  const handleSkipLoader = () => {
    setLoading(false);
  };

  // Simulating beautiful loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Track page scroll to set active state in Navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "experience", "projects", "education", "certifications", "contact"];
      const currentScroll = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (currentScroll >= top && currentScroll < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter skills
  const filteredSkills = useMemo(() => {
    if (activeSkillTab === "All") return SKILLS_DATA;
    return SKILLS_DATA.filter(s => s.category === activeSkillTab);
  }, [activeSkillTab]);

  // Certifications list filtered and searched
  const filteredCertifications = useMemo(() => {
    return CERTIFICATIONS.filter(cert => {
      const matchProvider = certFilter === "All" || cert.provider.toLowerCase().includes(certFilter.toLowerCase()) || (certFilter === "Google" && cert.provider.includes("Google"));
      const matchSearch = cert.title.toLowerCase().includes(certSearch.toLowerCase()) || 
                          cert.provider.toLowerCase().includes(certSearch.toLowerCase()) ||
                          cert.skills.some(s => s.toLowerCase().includes(certSearch.toLowerCase()));
      return matchProvider && matchSearch;
    });
  }, [certFilter, certSearch]);

  const handleMouseMoveOnCard = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePositions(prev => ({
      ...prev,
      [id]: { x, y }
    }));
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("pradeeppankaj601@gmail.com");
    triggerToast("Email copied to clipboard!");
  };

  return (
    <div className="relative font-sans text-gray-200 bg-[#020617] min-h-screen selection:bg-brand-cyan/25 selection:text-brand-cyan selection:font-medium overflow-visible">
      
      {/* GLOWING GRADIENT ORBS */}
      <div className="absolute top-[8%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-cyan-900/10 blur-[130px] -z-10 pointer-events-none pulse-slow" />
      <div className="absolute top-[30%] right-[5%] w-[40vw] h-[40vw] rounded-full bg-violet-950/15 blur-[140px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[15%] left-[5%] w-[35vw] h-[35vw] rounded-full bg-brand-cyan/5 blur-[120px] -z-10 pointer-events-none" />

      {/* BACKGROUND GRID MATRIX */}
      <div className="absolute inset-0 mesh-grid opacity-30 -z-20 pointer-events-none" />

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            className="fixed inset-0 bg-[#020617] z-50 flex flex-col justify-center items-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative flex flex-col items-center">
              {/* Spinning Logo Ring */}
              <motion.div 
                className="w-24 h-24 rounded-full border-t-2 border-r-2 border-brand-cyan pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              />
              {/* Inner Glowing Monogram */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-display font-black tracking-widest text-[#22d3ee]">
                PP.
              </div>
              
              <div className="mt-8 flex flex-col items-center space-y-2">
                <p className="text-xs font-mono tracking-[0.25em] text-cyan-400">LOADING CORE ENGINE</p>
                <div className="w-48 h-1 bg-slate-900 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-cyan-400 to-violet-600"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.1, ease: "easeInOut" }}
                  />
                </div>
              </div>

              <button 
                id="skip-loader-btn"
                onClick={handleSkipLoader}
                className="mt-6 text-2xs font-mono text-gray-500 hover:text-cyan-400/90 hover:underline tracking-widest cursor-pointer px-3 py-1 bg-white/5 border border-white/10 rounded-full transition-all"
              >
                SKIP INTRO
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* MAIN HEADER & NAVIGATION */}
      <nav className="fixed top-0 inset-x-0 z-40 transition-all duration-300 glass-panel border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="flex items-center space-x-2 group">
            <span className="text-xl font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-violet group-hover:glow-text">
              PP.
            </span>
            <span className="text-2xs font-mono text-gray-500 tracking-widest group-hover:text-brand-cyan transition-colors">
              // AI_DEV
            </span>
          </a>

          {/* DESKTOP BAR */}
          <div className="hidden lg:flex items-center space-x-1">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "skills", label: "Skills" },
              { id: "experience", label: "Experience" },
              { id: "projects", label: "Projects" },
              { id: "education", label: "Education" },
              { id: "certifications", label: "Certifications" },
              { id: "contact", label: "Contact" }
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-4 py-2 text-xs font-medium tracking-wide transition-all rounded-md group ${
                  activeSection === link.id 
                    ? "text-brand-cyan font-semibold" 
                    : "text-gray-400 hover:text-gray-100"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.span 
                    layoutId="activeNavBackground" 
                    className="absolute inset-0 bg-white/5 rounded-md -z-10 border border-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <button
              id="resume-download-btn-desktop"
              onClick={generateResume}
              className="flex items-center space-x-2 px-5 py-2 text-xs font-mono font-medium tracking-wider text-brand-cyan border-2 border-brand-cyan hover:bg-brand-cyan/10 hover:text-white rounded-full bg-brand-cyan/5 transition-all cursor-pointer shadow-sm hover:shadow-cyan-500/10 active:scale-95"
            >
              <Download size={14} className="animate-bounce" />
              <span>RESUME.HTML</span>
            </button>
          </div>

          {/* MOBILE BURGER TRIGGER */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              id="resume-download-btn-mobile-top"
              onClick={generateResume}
              className="p-2 border border-brand-cyan/30 text-brand-cyan hover:bg-brand-cyan/10 rounded-full active:scale-95"
              aria-label="Download Resume"
              title="Download Resume HTML"
            >
              <Download size={15} />
            </button>
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 border border-white/10 rounded-md bg-white/5 hover:bg-white/10 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={20} className="text-brand-cyan" /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[60px] z-30 lg:hidden py-6 px-6 glass-panel border-b border-brand-cyan/20 flex flex-col space-y-4 shadow-xl shadow-black/90"
          >
            <div className="flex flex-col space-y-2">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "skills", label: "Skills" },
                { id: "experience", label: "Experience" },
                { id: "projects", label: "Projects" },
                { id: "education", label: "Education" },
                { id: "certifications", label: "Certifications" },
                { id: "contact", label: "Contact" }
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 text-sm font-medium border-l-2 transition-all rounded-r-md ${
                    activeSection === link.id 
                      ? "border-brand-cyan bg-brand-cyan/10 text-brand-cyan font-semibold" 
                      : "border-transparent text-gray-400 hover:text-gray-100 hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-white/5">
              <button
                id="resume-btn-mobile"
                onClick={() => {
                  generateResume();
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center space-x-2 w-full py-3 text-xs font-mono tracking-widest text-brand-cyan border border-brand-cyan hover:bg-brand-cyan/10 rounded-full bg-[#0d0d14] cursor-pointer"
              >
                <Download size={14} />
                <span>DOWNLOAD RESUME.HTML</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="home" className="min-h-screen relative flex items-center pt-24 overflow-hidden">
        {/* Animated Particles connected graph */}
        <HeroCanvasParticles />

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 py-12">
          
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex self-start items-center space-x-2 bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-brand-cyan/25 rounded-full px-4.5 py-1.5 shadow-lg shadow-black/40 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-2xs font-mono uppercase tracking-[0.2em] text-cyan-300 font-bold">
                Open for Frontend & ML Internships
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-none tracking-tighter text-white"
              >
                PRADEEP<br />
                <span className="accent-text italic">PANKAJ</span>
              </motion.h1>

              <div className="h-10 md:h-12 flex items-center pt-2">
                <span className="text-xs md:text-sm font-mono text-gray-500 mr-2 select-none">&gt;_</span>
                <TypewriterHeadline />
              </div>

              <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed max-w-xl">
                B.Tech in Computer Science Engineering student specializing in production full-stack systems and structured AI model orchestration. Bridging high-performance engineering logic with spectacular Awwwards-level visual fidelity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a 
                href="#contact"
                className="px-8 py-4 bg-gradient-to-r from-brand-cyan to-brand-cyan/95 hover:from-cyan-400 hover:to-cyan-400 text-slate-950 font-bold font-mono text-2xs tracking-widest uppercase rounded-full shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/25 transition-all duration-300 transform active:scale-95"
              >
                Explore Consultation
              </a>
              <a 
                href="#projects"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold font-mono text-2xs tracking-widest uppercase rounded-full border border-white/10 hover:border-white/20 transition-all duration-300 transform active:scale-95"
              >
                Selected Releases
              </a>
            </div>

            {/* QUICK STATISTICS HUD (Real metrics count-up) */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5">
              <div id="stat-years">
                <div className="text-2xl md:text-3xl font-display font-black text-white">
                  <StatCounter target={11} />+
                </div>
                <div className="text-3xs font-mono text-gray-500 tracking-wider uppercase mt-1">Credentials</div>
              </div>
              <div id="stat-completed">
                <div className="text-2xl md:text-3xl font-display font-black text-white">
                  <StatCounter target={30} />%
                </div>
                <div className="text-3xs font-mono text-gray-500 tracking-wider uppercase mt-1">Ticket Reduc.</div>
              </div>
              <div id="stat-uptime">
                <div className="text-2xl md:text-3xl font-display font-black text-white">
                  <StatCounter target={98.5} />%
                </div>
                <div className="text-3xs font-mono text-gray-500 tracking-wider uppercase mt-1">SLA Uptime</div>
              </div>
            </div>
          </div>

          {/* VISUAL TERMINAL GRAPHIC */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-[#06060c]/85 shadow-2xl overflow-hidden relative group hover:border-brand-violet/30 transition-all duration-500 hover:shadow-cyan-900/15"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/2 to-brand-violet/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-500" />
              
              {/* Header Bar */}
              <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between bg-zinc-950/80">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 bg-rose-500/80 rounded-full" />
                  <div className="w-2.5 h-2.5 bg-amber-500/80 rounded-full" />
                  <div className="w-2.5 h-2.5 bg-emerald-500/80 rounded-full" />
                </div>
                <div className="font-mono text-3xs text-gray-500 font-bold select-none tracking-widest uppercase">
                  bash // pradeep_pankaj
                </div>
                <Terminal size={12} className="text-gray-600" />
              </div>

              {/* Terminal Code lines */}
              <div className="p-6 font-mono text-2xs space-y-4 text-left leading-relaxed">
                <div>
                  <span className="text-brand-cyan">~$</span> <span className="text-white">whoami</span>
                  <p className="text-gray-400 mt-1">Pradeep Pankaj [Student & Developer]</p>
                </div>
                <div>
                  <span className="text-brand-cyan">~$</span> <span className="text-white">cat current_internship.json</span>
                  <pre className="text-amber-300 mt-1.5 p-3 rounded bg-black/60 border border-white/5 overflow-x-auto text-[10px] leading-relaxed">
{`{
  "role": "AI Developer & ML Intern",
  "org": "CSRBOX® / IBM SkillsBuild",
  "key_tech": ["IBM Watsonx", "MERN Stack"],
  "focus": "Automating Enterprise Pipelines"
}`}
                  </pre>
                </div>
                <div>
                  <span className="text-brand-cyan">~$</span> <span className="text-white">uptime --status</span>
                  <p className="text-emerald-400 mt-1 flex items-center space-x-2">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    <span>ONLINE (Deployments running normally)</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* DETAILED CONTENT SECTION */}
      <main className="max-w-7xl mx-auto px-6 py-24 space-y-40">

        {/* IDENTITY / BIOGRAPHY SECTION */}
        <section id="about" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            <div className="lg:col-span-5 space-y-6 text-left">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-[1px] bg-brand-cyan" />
                <span className="text-xs font-mono tracking-widest text-brand-cyan uppercase font-bold">01 // IDENTITY</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter uppercase leading-none">
                Engineering <br />
                <span className="accent-text italic">Systems</span>
              </h2>
              
              {/* CURRENT STATUS MODULE */}
              <div className="glass-panel p-5 rounded-2xl space-y-3 border-l-2 border-brand-cyan shadow-lg relative overflow-hidden group">
                <div className="flex items-center space-x-2">
                  <Activity size={14} className="text-brand-cyan" />
                  <span className="text-2xs font-mono text-cyan-300 tracking-wider uppercase font-bold">Active Internship Context</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-light">
                  During my internship at CSRBOX® (IBM SkillsBuild), I automated system pipelines using <strong>IBM Watsonx</strong>, engineered REST APIs inside production <strong>MERN stack</strong> applications, and reduced support tickets by 30%.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left text-gray-400 font-light leading-relaxed">
              <div className="space-y-4 text-xs md:text-sm">
                <p>
                  Hello, I'm <strong className="text-white font-medium">Pradeep Pankaj</strong>, a final year computer science engineering undergrad with rigorous preparation across AI deployment suites and full-stake responsive web applications. I design software that respects algorithmic accuracy and visual cleanliness.
                </p>
                <p>
                  My engineering design philosophy focuses on <strong className="text-white font-medium">structural minimalism</strong>: eliminating visual bloating while developing robust server-driven logic. Over the course of my computer science trajectory, I have prioritized validation, picking up 11 industry qualifications across cloud computing, deep learning, databases, and generative AI patterns.
                </p>
                <p>
                  Whether fine-tuning natural language models like BERT with scikit-learn, setting up highly persistent MongoDB cluster pipelines, or implementing complex WebSocket communication with Socket.io, I make sure the code is highly readable, modular, and optimized for production speeds.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 text-left">
                <div>
                  <h4 className="text-2xs font-mono text-gray-500 uppercase tracking-widest">Focus Verticals</h4>
                  <ul className="text-xs text-gray-300 mt-2 space-y-1.5 list-none">
                    <li>⚡ MERN Fullstack Dev</li>
                    <li>🧠 LLM Integration</li>
                    <li>💾 Database Agility</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-2xs font-mono text-gray-500 uppercase tracking-widest">Interests</h4>
                  <ul className="text-xs text-gray-300 mt-2 space-y-1.5 list-none">
                    <li>📦 Micro-Agent Workflows</li>
                    <li>🚀 Hybrid Cloud Systems</li>
                    <li>🎨 Interaction Design</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* DETAILED SKILLS HUB (Accordion-Filter styled section) */}
        <section id="skills" className="scroll-mt-24">
          <div className="space-y-12">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-[1px] bg-brand-cyan" />
                  <span className="text-xs font-mono tracking-widest text-brand-cyan uppercase font-bold">02 // ENGINE</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter uppercase leading-none">
                  Technical <br />
                  <span className="accent-text italic">Arsenal</span>
                </h2>
              </div>

              {/* SEARCH & ACCORDION MATRIX */}
              <div className="max-w-xs w-full glass-panel flex items-center px-4 py-2.5 rounded-full border border-white/5 focus-within:border-brand-cyan/40 transition-colors">
                <Search size={14} className="text-gray-500 mr-2.5" />
                <input 
                  type="text" 
                  placeholder="Filter key technology..."
                  onChange={(e) => {
                    const term = e.target.value.toLowerCase();
                    // Set custom active skill tab to 'All' if searching to show matches
                    if (term) setActiveSkillTab("All");
                    setCertSearch(term);
                  }}
                  className="bg-transparent border-none outline-none text-xs text-white placeholder-gray-500 w-full font-mono"
                />
              </div>
            </div>

            {/* Tab Controllers */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-white/5 overflow-x-auto select-none scroller-none">
              {SKILL_CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveSkillTab(category)}
                  className={`px-4 py-2 rounded-full font-mono text-3xs font-bold tracking-widest uppercase border transition-all cursor-pointer ${
                    activeSkillTab === category
                      ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan"
                      : "bg-[#06060c] border-white/5 text-gray-500 hover:text-gray-200 hover:border-white/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Grid Matrix of Skill Cards */}
            <LayoutGroup>
              <motion.div 
                layout 
                className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
              >
                <AnimatePresence mode="popLayout">
                  {filteredSkills
                    .filter(s => s.name.toLowerCase().includes(certSearch.toLowerCase()))
                    .map((skill, index) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        key={skill.name}
                        onClick={() => {
                          setCertSearch(skill.name);
                        }}
                        className={`glass-panel p-5 rounded-2xl text-left flex flex-col justify-between border hover:border-brand-cyan/20 cursor-pointer active:scale-95 transition-all relative group overflow-hidden ${
                          certSearch.toLowerCase() === skill.name.toLowerCase() ? "border-brand-cyan bg-brand-cyan/5" : "border-white/5"
                        }`}
                      >
                        {/* Interactive glow effect */}
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-cyan to-brand-violet transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-xl select-none" role="img" aria-label={skill.name}>
                              {skill.icon}
                            </span>
                            <span className="text-4xs font-mono text-gray-600 font-bold uppercase tracking-wider">
                              {skill.category}
                            </span>
                          </div>
                          
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-gray-200 group-hover:text-white transition-colors truncate">
                              {skill.name}
                            </h4>
                            <div className="flex items-center space-x-2">
                              <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-brand-cyan" 
                                  style={{ width: `${skill.proficiency}%` }}
                                />
                              </div>
                              <span className="text-4xs font-mono text-gray-500">{skill.proficiency}%</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>

          </div>
        </section>

        {/* WORK EXPERIENCE PORTFOLIO */}
        <section id="experience" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            <div className="lg:col-span-4 space-y-4 text-left">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-[1px] bg-brand-cyan" />
                <span className="text-xs font-mono tracking-widest text-brand-cyan uppercase font-bold">03 // TIMELINE</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter uppercase leading-none">
                Work <br />
                <span className="accent-text italic">Experience</span>
              </h2>
              <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
                A selective trajectory of high-impact technical roles, enterprise integrations, and social-impact initiatives.
              </p>
              
              <div className="pt-4">
                <button
                  id="resume-timeline-btn"
                  onClick={generateResume}
                  className="inline-flex items-center space-x-2.5 px-6 py-3 border border-white/10 hover:border-brand-cyan hover:bg-brand-cyan/5 text-gray-400 hover:text-brand-cyan rounded-full transition-all text-2xs font-mono tracking-widest font-bold uppercase"
                >
                  <Download size={14} />
                  <span>Download Curriculum</span>
                </button>
              </div>
            </div>

            {/* INTERACTIVE COMPRESSED TIMELINE */}
            <div className="lg:col-span-8 space-y-6 text-left">
              
              <div 
                onMouseEnter={() => setHoveredTimelineIdx(0)}
                onMouseLeave={() => setHoveredTimelineIdx(null)}
                className={`glass-panel p-6 md:p-8 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                  hoveredTimelineIdx === 0 
                  ? "border-brand-cyan/35 bg-brand-cyan/5 shadow-xl shadow-cyan-950/10" 
                  : "border-white/5"
                }`}
              >
                {/* Decorative border bar */}
                <div className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-300 ${
                  hoveredTimelineIdx === 0 ? "bg-brand-cyan" : "bg-white/10 group-hover:bg-brand-cyan/30"
                }`} />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-2xs font-mono text-cyan-400 font-bold uppercase">CSRBOX® · IBM SkillsBuild</span>
                      <span className="text-4xs font-mono bg-[#0d0d14] text-gray-500 border border-white/5 py-0.5 px-2.5 rounded-full uppercase">AICTE-Recognised</span>
                    </div>
                    
                    <h3 className="text-xl font-display font-black text-white leading-tight">
                      AI Developer & ML Intern
                    </h3>
                    <p className="text-xs text-gray-400 italic">Remote Internship | CSR & UN SDG Social-Impact Project Pipeline</p>
                  </div>
                  
                  <div className="text-right flex flex-col items-end">
                    <span className="text-xs font-mono text-brand-cyan font-bold block">
                      2025 // 2026
                    </span>
                    <span className="text-4xs font-mono text-gray-500 uppercase mt-0.5">Duration: 6 Weeks / Agile</span>
                  </div>
                </div>

                <ul className="space-y-4 pt-6 list-none text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                  <li className="flex items-start">
                    <span className="text-brand-cyan mr-3 font-mono text-xs select-none">01 //</span>
                    <span>
                      Deployed an AI feedback loop utilizing <strong className="text-white font-medium">IBM Watsonx</strong> that compressed customer support ticket routing cycles and reduced overall backlog volume by <strong className="text-white font-semibold text-brand-cyan">30%</strong>.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-cyan mr-3 font-mono text-xs select-none">02 //</span>
                    <span>
                      Developed and integrated production machine learning modules within a custom <strong className="text-white font-medium">MERN stack</strong> portal, eliminating manual ticket review bottlenecking to cut core data ingestion time by <strong className="text-white font-semibold">25%</strong>.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-cyan mr-3 font-mono text-xs select-none">03 //</span>
                    <span>
                      Architected and evaluated <strong className="text-white font-medium">multi-agent AI pipelines</strong> on IBM Cloud, engineering sophisticated prompting techniques and schema definitions for <strong className="text-white font-medium">IBM Granite</strong> foundation models.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-cyan mr-3 font-mono text-xs select-none">04 //</span>
                    <span>
                      Contributed directly to software development lifecycle (SDLC) deployment with automated integrations, managing optimized <strong className="text-white font-medium">MongoDB aggregation</strong> sequences to handle data for <strong className="text-white font-medium">1,000+ active users</strong>.
                    </span>
                  </li>
                </ul>

                {/* Tag Pill Grid */}
                <div className="flex flex-wrap gap-2 pt-6 mt-4 border-t border-white/5">
                  {["IBM Watsonx", "IBM Granite", "MERN Stack", "MongoDB Aggregation", "Multi-Agent AI", "RESTful APIs", "Agile Sprints"].map(word => (
                    <span key={word} className="text-4xs font-mono bg-[#0d0d14] text-gray-400 px-2.5 py-1 rounded border border-white/5">
                      {word}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 border-t border-white/5 scroll-mt-12">
          <div className="space-y-12">
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-[1px] bg-brand-cyan" />
                <span className="text-xs font-mono tracking-widest text-brand-cyan uppercase font-bold">04 // RELEASES</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white tracking-tighter uppercase leading-none">
                Featured <br />
                <span className="accent-text italic">Projects</span>
              </h2>
              <p className="text-xs text-gray-400 font-light max-w-xl">
                Production-grade applications built with exact engineering metrics and solid architectures.
              </p>
            </div>

            {/* Dynamic 2-Column Grid of static projects */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {PROJECTS.map((project, index) => {
                const cardId = `p-${index}`;
                const hasDetails = project.accuracy || project.uptime;
                const isCyan = index === 0;

                return (
                  <div 
                    key={project.title}
                    onMouseMove={(e) => handleMouseMoveOnCard(cardId, e)}
                    className={`glass-panel rounded-2xl overflow-hidden group border border-white/5 hover:border-brand-cyan/20 transition-all duration-500 flex flex-col justify-between relative`}
                  >
                    {/* Mouse Hover Spotlight */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
                      style={{
                        background: `radial-gradient(280px circle at ${mousePositions[cardId]?.x || 0}px ${mousePositions[cardId]?.y || 0}px, ${isCyan ? 'rgba(6, 182, 212, 0.08)' : 'rgba(139, 92, 246, 0.08)'}, transparent 80%)`
                      }}
                    />

                    <div>
                      {/* Decorative Gradient Visual Mockup Area on Top */}
                      <div className="h-44 bg-gradient-to-br from-slate-900/30 to-slate-900/40 relative flex items-center justify-center overflow-hidden border-b border-white/5">
                        <div className="absolute inset-0 bg-mesh opacity-10" />
                        <div className={`absolute top-4 left-4 text-3xs font-mono font-bold tracking-widest px-3 py-1 rounded-full uppercase z-10 ${
                          isCyan ? 'bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan' : 'bg-brand-violet/10 border border-brand-violet/20 text-brand-violet'
                        }`}>
                          {isCyan ? 'NATURAL LANGUAGE PROCESSING' : 'REAL-TIME NETWORKING'}
                        </div>
                        {/* Visualizing HUD */}
                        {hasDetails && (
                          <div className="text-center space-y-2 group-hover:scale-105 transition-transform duration-500 select-none">
                            <div className="text-5xl font-display font-black text-white/90 tracking-tighter">
                              {project.accuracy || project.uptime}
                            </div>
                            <div className={`text-3xs font-mono tracking-[0.25em] uppercase font-bold ${isCyan ? 'text-cyan-400' : 'text-violet-400'}`}>
                              {project.accuracy ? 'CLASSIFICATION ACCURACY' : 'SYSTEM RUNTIME UPTIME'}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="p-6 md:p-8 space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <span className="text-3xs font-mono text-gray-500 font-bold uppercase tracking-widest">PROD RELEASE // {project.year}</span>
                            <h3 className="text-xl font-display font-bold text-white tracking-wide mt-1">
                              {project.title}
                            </h3>
                            <p className={`text-xs font-mono font-semibold ${isCyan ? 'text-brand-cyan' : 'text-brand-violet'}`}>
                              {isCyan ? 'NLP-Powered Support Ticket Classifier' : 'Real-Time Developer Collaboration Platform'}
                            </p>
                          </div>
                        </div>

                        {/* Tags List */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {project.tags.map(t => (
                            <span key={t} className="text-3xs font-mono bg-[#0d0d14] text-gray-400 px-2.5 py-1 rounded border border-white/5 hover:text-white hover:border-white/10 transition-colors">
                              {t}
                            </span>
                          ))}
                        </div>

                        <ul className="space-y-3 pt-2 text-xs text-gray-400 leading-relaxed list-none">
                          {project.description.map((desc, i) => (
                            <li key={i} className="flex items-start">
                              <span className={`mr-2 select-none ${isCyan ? 'text-brand-cyan' : 'text-brand-violet'}`}>▹</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="p-6 md:p-8 pt-0 border-t border-white/5 mt-4 z-20">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noreferrer"
                        className={`flex justify-center items-center space-x-2 w-full py-3 bg-[#0d0d14] hover:bg-white text-slate-400 hover:text-slate-950 text-2xs font-mono font-bold tracking-widest uppercase rounded-xl border border-white/5 hover:border-transparent transition-all active:scale-95 cursor-pointer`}
                      >
                        <Github size={14} />
                        <span>View Code on GitHub</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACADEMIC FOUNDATIONS SECTION */}
        <section id="education" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            <div className="lg:col-span-5 space-y-4 text-left">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-[1px] bg-brand-cyan" />
                <span className="text-xs font-mono tracking-widest text-brand-cyan uppercase font-bold">05 // BASIS</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter uppercase leading-none">
                Academic <br />
                <span className="accent-text italic">Foundation</span>
              </h2>
              <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
                Engineering foundations that anchor core computer science methodologies and modern cloud-native systems.
              </p>
            </div>

            {/* EDUCATION DETAIL BLOCK */}
            <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
              
              <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 hover:border-brand-cyan/15 transition-all duration-300 relative group">
                <div className="absolute top-4 right-4 text-brand-cyan w-10 h-10 rounded-full bg-cyan-500/5 flex items-center justify-center border border-brand-cyan/10">
                  <GraduationCap size={18} />
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-3xs font-mono text-gray-500 font-bold uppercase tracking-widest">
                      Bachelors of Technology // Aug 2025 - Present
                    </span>
                    <h3 className="text-2xl font-display font-black text-white leading-tight">
                      Computer Science Engineering
                    </h3>
                    <p className="text-xs text-gray-400 font-medium">B.Tech (Expected Apr 2029)</p>
                  </div>

                  <div className="space-y-1.5 border-t border-white/5 pt-4">
                    <p className="text-xs text-brand-cyan font-mono font-bold uppercase">Institution</p>
                    <p className="text-sm font-semibold text-gray-200">
                      Arya College of Engineering, Jaipur
                    </p>
                    <p className="text-xs text-gray-400">Affiliated with Rajasthan Technical University (RTU), Jaipur, Rajasthan, India</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                  <div className="space-y-2">
                    <p className="text-2xs font-mono text-cyan-300 uppercase tracking-wider font-bold">Core Syllabi Under Focus</p>
                    <ul className="text-xs text-gray-400 space-y-1.5 list-none">
                      <li>• Data Structures & Algorithms</li>
                      <li>• Object Oriented Systems (C++)</li>
                      <li>• Discrete Mathematics Foundations</li>
                      <li>• Database Management Paradigms</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="text-2xs font-mono text-cyan-300 uppercase tracking-wider font-bold">Applied Laboratory Work</p>
                    <ul className="text-xs text-gray-400 space-y-1.5 list-none">
                      <li>• Custom Algorithm Time Auditing</li>
                      <li>• SQL Schema Optimization & Normalisation</li>
                      <li>• Full-stack SPA Design Iterations</li>
                      <li>• NLP Text Normalisation Kernels</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* VERIFIED CREDENTIALS / CERTIFICATIONS MATRIX */}
        <section id="certifications" className="scroll-mt-24 border-t border-white/5 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            <div className="lg:col-span-4 space-y-6 text-left">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-[1px] bg-brand-cyan" />
                  <span className="text-xs font-mono tracking-widest text-brand-cyan uppercase font-bold">06 // VERIFIED</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter uppercase leading-none">
                  Professional <br />
                  <span className="accent-text italic">Credentials</span>
                </h2>
                <p className="text-xs text-gray-400 font-light max-w-sm">
                  11 Industry certifications validating artificial intelligence, deep learning, prompting, cloud systems, and database methodologies.
                </p>
              </div>

              {/* Sidebar filter controls */}
              <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4">
                <div className="flex items-center space-x-2 border-b border-white/5 pb-2">
                  <Filter size={12} className="text-brand-cyan" />
                  <span className="text-2xs font-mono text-gray-400 uppercase tracking-wider font-bold">Provider Filter</span>
                </div>
                <div className="flex flex-col space-y-1.5">
                  {["All", "Google", "IBM", "DeepLearning.AI", "MongoDB", "Microsoft"].map(prov => (
                    <button
                      key={prov}
                      onClick={() => setCertFilter(prov)}
                      className={`px-3 py-1.5 rounded-lg text-left text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                        certFilter === prov
                          ? "bg-brand-cyan/10 text-brand-cyan font-bold border-l-2 border-brand-cyan"
                          : "text-gray-500 hover:text-gray-300 bg-transparent hover:bg-white/5"
                      }`}
                    >
                      <span>{prov}</span>
                      <ChevronRight size={10} className={`${certFilter === prov ? "opacity-100" : "opacity-0"}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Certifications Live Board */}
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <p className="sky-text text-2xs font-mono tracking-wider text-gray-500 uppercase font-bold">
                  Credentials Match: ({filteredCertifications.length} of {CERTIFICATIONS.length})
                </p>
                <div className="flex items-center space-x-2 text-2xs font-mono text-brand-cyan bg-brand-cyan/5 border border-brand-cyan/10 rounded-full px-2.5 py-0.5">
                  <Award size={10} />
                  <span>Verified Badges Enabled</span>
                </div>
              </div>

              <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredCertifications.length > 0 ? (
                  filteredCertifications.map((cert) => (
                    <div
                      key={cert.id}
                      onClick={() => {
                        setCertSearch(cert.title);
                        triggerToast(`Explored details for: ${cert.title}`);
                      }}
                      className={`glass-panel p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-all ${
                        certSearch.toLowerCase() === cert.title.toLowerCase()
                          ? "border-brand-cyan bg-brand-cyan/5 shadow-md shadow-cyan-950/20 scale-[1.01]"
                          : "border-white/5 hover:border-white/10 hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-start space-x-3.5">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-brand-cyan border border-white/5 shadow-inner mt-0.5 select-none">
                          <Award size={18} />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-gray-200 leading-tight">
                            {cert.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-3xs font-mono text-gray-500 font-bold uppercase">{cert.provider}</span>
                            <span className="text-4xs text-gray-600 select-none">•</span>
                            <span className="text-3xs font-mono text-brand-cyan">{cert.year}</span>
                          </div>
                        </div>
                      </div>

                      {/* Tag list within certifications */}
                      <div className="flex flex-wrap gap-1 md:justify-end max-w-[280px]">
                        {cert.skills.slice(0, 3).map(skillName => (
                          <span 
                            key={skillName} 
                            onClick={(e) => {
                              e.stopPropagation();
                              setCertSearch(skillName);
                            }}
                            className="bg-[#0c0c12] hover:bg-brand-cyan/10 hover:text-brand-cyan hover:border-brand-cyan/15 text-gray-500 text-4xs font-mono px-2 py-0.5 rounded border border-white/5 transition-colors"
                          >
                            {skillName}
                          </span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="bg-[#0c0c12] text-gray-600 text-4xs font-mono px-2 py-0.5 rounded border border-white/5 font-bold">
                            +{cert.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center glass-panel rounded-2xl border border-white/5">
                    <p className="text-xs font-mono text-gray-500">No matching certifications found matching filter terms.</p>
                    <button 
                      onClick={() => {
                        setCertFilter("All");
                        setCertSearch("");
                      }} 
                      className="mt-4 text-2xs font-mono text-brand-cyan underline uppercase tracking-widest cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* CONNECT / CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24 border-t border-white/5 pt-24 text-center">
          <div className="max-w-4xl mx-auto space-y-12">
            
            <div className="space-y-4">
              <span className="text-xs font-mono tracking-[0.3em] text-[#06b6d4] font-bold uppercase">
                07 // CONNECT
              </span>
              <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter uppercase leading-none">
                Let's build <br />
                something <span className="accent-text italic">together.</span>
              </h2>
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-light">
                Seeking a developer who values both algorithmic rigour and stellar visual taste? Get in touch to discuss internships, collaborations, or custom fullstack ML builds.
              </p>
            </div>

            <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/5 bg-[#04040a]/80 shadow-2xl space-y-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/2 via-transparent to-brand-violet/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <a 
                  onClick={copyEmail}
                  className="glass-panel p-4 rounded-xl flex items-center space-x-3 text-left hover:border-brand-cyan/20 group transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-slate-950 transition-all">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-2xs font-mono text-gray-500 uppercase">DIRECT EMAIL</p>
                    <p className="text-xs font-semibold text-gray-200 group-hover:text-white transition-colors truncate max-w-[160px] md:max-w-full">
                      pradeeppankaj601@gmail.com
                    </p>
                  </div>
                </a>

                <div 
                  className="glass-panel p-4 rounded-xl flex items-center space-x-3 text-left hover:border-brand-cyan/20 group transition-all cursor-default"
                >
                  <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-brand-cyan">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-2xs font-mono text-gray-500 uppercase">LOCATION</p>
                    <p className="text-xs font-semibold text-gray-200">
                      Kota, Rajasthan, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct clickable social buttons */}
              <div className="flex flex-wrap justify-center items-center gap-4 pt-8">
                <a
                  href="https://www.linkedin.com/in/pradeep-pankaj-/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-2 px-6 py-3 bg-[#0d0d14] hover:bg-white text-gray-300 hover:text-slate-950 text-2xs font-mono font-bold tracking-widest uppercase rounded-full border border-white/5 hover:border-transparent transition-all active:scale-95"
                >
                  <Linkedin size={14} />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href="https://github.com/pradeeppankaj"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-2 px-6 py-3 bg-[#0d0d14] hover:bg-white text-gray-300 hover:text-slate-950 text-2xs font-mono font-bold tracking-widest uppercase rounded-full border border-white/5 hover:border-transparent transition-all active:scale-95"
                >
                  <Github size={14} />
                  <span>GitHub Repository</span>
                </a>
                
                <button
                  id="resume-btn-contact"
                  onClick={generateResume}
                  className="flex items-center space-x-2 px-6 py-3 bg-brand-cyan hover:bg-cyan-400 text-slate-950 text-2xs font-mono font-bold tracking-widest uppercase rounded-full transition-all active:scale-95 cursor-pointer"
                >
                  <Download size={14} />
                  <span>DOWNLOAD CURRICULUM</span>
                </button>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#030306] py-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          
          <div className="space-y-2">
            <span className="text-lg font-display font-black tracking-tighter text-white">
              PP.
            </span>
            <p className="text-2xs font-mono text-gray-500 tracking-wider">
              © 2026 Pradeep Pankaj. Designed & built with intention.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <a href="#home" className="text-2xs font-mono uppercase tracking-wider text-gray-400 hover:text-brand-cyan transition-colors">HOME</a>
            <a href="#about" className="text-2xs font-mono uppercase tracking-wider text-gray-400 hover:text-brand-cyan transition-colors">ABOUT</a>
            <a href="#skills" className="text-2xs font-mono uppercase tracking-wider text-gray-400 hover:text-brand-cyan transition-colors">SKILLS</a>
            <a href="#experience" className="text-2xs font-mono uppercase tracking-wider text-gray-400 hover:text-brand-cyan transition-colors">EXPERIENCE</a>
            <a href="#projects" className="text-2xs font-mono uppercase tracking-wider text-gray-400 hover:text-brand-cyan transition-colors">PROJECTS</a>
          </div>

          <div>
            <button
              id="back-to-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="p-3 bg-white/5 hover:bg-brand-cyan/20 border border-white/10 hover:border-brand-cyan/35 text-gray-400 hover:text-white rounded-full transition-all cursor-pointer shadow-sm hover:shadow-cyan-500/10 active:scale-90"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </footer>

      {/* FLOATING GLASS TOAST NOTIFICATION */}
      <AnimatePresence>
        {copiedText && (
          <motion.div
            id="toast-notification"
            initial={{ opacity: 0, y: 50, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 glass-panel border border-[#06b6d4]/40 bg-zinc-950/90 py-4 px-6 rounded-2xl shadow-2xl flex items-center space-x-3 pointer-events-auto"
          >
            <div className="w-5 h-5 rounded-full bg-[#06b6d4]/10 text-brand-cyan flex items-center justify-center">
              <CheckCircle size={14} />
            </div>
            <p className="text-xs font-mono text-gray-200 font-medium">
              {copiedText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
