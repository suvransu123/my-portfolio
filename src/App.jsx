// src/App.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./styles.css";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText("suvransu469@gmail.com");
    setCopiedEmail(true);
    toast.success("Email copied to clipboard: suvransu469@gmail.com", {
      position: "top-right",
      autoClose: 2500,
      theme: theme === "dark" ? "dark" : "light",
    });
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("https://formsubmit.co/ajax/suvransu469@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}: ${formData.subject}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json();
      if (response.ok || data.success === "true" || data.success === true) {
        toast.success(
          `Thank you, ${formData.name}! Your message has been sent directly to suvransu469@gmail.com.`,
          {
            position: "top-center",
            autoClose: 5000,
            theme: theme === "dark" ? "dark" : "light",
          }
        );
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch (err) {
      console.warn("Direct API submit fallback:", err);
      const mailtoUrl = `mailto:suvransu469@gmail.com?subject=${encodeURIComponent(
        formData.subject || `Portfolio Message from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      window.open(mailtoUrl, "_blank");
      toast.info("Opening your mail client to send directly to suvransu469@gmail.com", {
        position: "top-center",
        autoClose: 4000,
        theme: theme === "dark" ? "dark" : "light",
      });
      setSubmitStatus("fallback");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Projects data matching the resume, client freelance & enterprise production work
  const projects = [
    {
      id: "sitesync",
      category: "enterprise",
      categoryLabel: "Enterprise • Full Stack",
      title: "SiteSync AI (PM Platform)",
      subtitle: "Construction Project Management Platform",
      role: "Full Stack Engineer (TechMirus)",
      image: "/projects/sitesync.png",
      liveUrl: "https://sitesyncai.com/products/pm",
      description:
        "Enterprise platform streamlining construction operations, drawing sheet management, RFIs, submittals, and schedules across building lifecycles.",
      keyPoints: [
        "Architected core modules for Schedules, Change Orders, Submittals, and Drawings.",
        "Built real-time backend integrations with Supabase, PostgreSQL, and Edge Functions.",
        "Implemented Row Level Security (RLS) policies for multi-tenant data isolation and Vitest suites."
      ],
      techStack: ["React.js", "TypeScript", "Supabase", "PostgreSQL", "Vitest", "Edge Functions", "Tailwind CSS"],
      badge: "Live Production",
      icon: "fa-solid fa-helmet-safety",
      accent: "cyan"
    },
    {
      id: "zenlynx",
      category: "enterprise",
      categoryLabel: "Enterprise • Climate Tech",
      title: "Zenlynx Technology (ZenX Platform)",
      subtitle: "Enterprise Climate & Sustainability Platform",
      role: "Junior MERN Stack Developer (Node.js)",
      image: "/projects/zenlynx.jpg",
      liveUrl: "https://zenlynxtechnology.com/",
      description:
        "Enterprise-grade climate intelligence platform connecting GHG carbon accounting, ESG reporting, and energy monitoring for organizations.",
      keyPoints: [
        "Engineered scalable backend APIs and Node.js microservices for sustainability data streams.",
        "Developed responsive analytics dashboards for carbon trends and automated framework mapping.",
        "Secured APIs with JWT tokens, session management, and MongoDB schema validation."
      ],
      techStack: ["Node.js", "Express.js", "MongoDB", "React.js", "REST APIs", "JavaScript"],
      badge: "Live Production",
      icon: "fa-solid fa-leaf",
      accent: "emerald"
    },
    {
      id: "nerathix",
      category: "freelance",
      categoryLabel: "Freelance • Client Solutions",
      title: "Nerathix (DocForging & StudyVault)",
      subtitle: "Client Web Applications & Backend Systems",
      role: "Full Stack & Backend Developer",
      image: "/projects/nerathix.png",
      liveUrl: "https://nerathix.com/",
      description:
        "Engineered web applications and robust backend systems for clients, including DocForging automated document engine and StudyVault portal.",
      keyPoints: [
        "Architected backend services and document processing workflows for DocForging.",
        "Built responsive client portals and interactive dashboards for StudyVault.",
        "Delivered secure REST APIs with Node.js, Express, and MongoDB data layers."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"],
      badge: "Client Platform",
      icon: "fa-solid fa-laptop-code",
      accent: "purple"
    },
    {
      id: "prepnxt",
      category: "fullstack",
      categoryLabel: "Featured • MERN Stack",
      title: "Prep NXT",
      subtitle: "Next-Gen E-Learning & Assessment Platform",
      role: "Lead Full Stack Developer",
      image: "/projects/prepnxt.svg",
      liveUrl: null,
      description:
        "Comprehensive academic LMS connecting students, instructors, and admins with custom dashboards and timed quiz evaluations.",
      keyPoints: [
        "Crafted role-based portals (RBAC) with tailored permissions for Admin, Instructors, and Students.",
        "Built dynamic course modules, video tracking, and automated timed quiz evaluations.",
        "Developed custom RESTful APIs with Node.js & Express, secured with JWT authentication."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT Auth", "REST APIs"],
      badge: "Featured MERN Project",
      icon: "fa-solid fa-graduation-cap",
      accent: "cyan"
    },
    {
      id: "hospital-system",
      category: "fullstack",
      categoryLabel: "Healthcare • Full Stack",
      title: "Hospital Management System",
      subtitle: "Patient Appointments & Clinical Records System",
      role: "Full Stack Developer",
      image: "/projects/hospital.svg",
      liveUrl: null,
      description:
        "Modern healthcare web app to streamline clinic operations, patient consultations, doctor schedules, and digital health records.",
      keyPoints: [
        "Designed full CRUD workflows for managing appointments, diagnostics, and patient history.",
        "Integrated fast multi-criteria search, doctor scheduling, and status filters.",
        "Built server-side rendered pages with Next.js, secured via JWT auth and MongoDB schemas."
      ],
      techStack: ["Next.js", "React.js", "TypeScript", "MongoDB", "Mongoose", "Tailwind CSS", "JWT Auth"],
      badge: "Next.js & MongoDB",
      icon: "fa-solid fa-hospital-user",
      accent: "blue"
    }
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  // Skill groupings
  const skillCategories = [
    {
      title: "Frontend Engineering",
      icon: "fa-solid fa-code",
      color: "var(--accent-cyan)",
      skills: [
        { name: "React.js", level: "Advanced" },
        { name: "TypeScript", level: "Proficient" },
        { name: "JavaScript (ES6+)", level: "Advanced" },
        { name: "HTML5 / Semantic UI", level: "Expert" },
        { name: "CSS3 / SASS", level: "Advanced" },
        { name: "Tailwind CSS", level: "Advanced" },
        { name: "Bootstrap", level: "Proficient" },
        { name: "jQuery", level: "Experienced" },
      ]
    },
    {
      title: "Backend & Cloud Services",
      icon: "fa-solid fa-server",
      color: "var(--accent-purple)",
      skills: [
        { name: "Node.js", level: "Advanced" },
        { name: "Express.js", level: "Advanced" },
        { name: "RESTful APIs", level: "Expert" },
        { name: "Supabase Edge Functions", level: "Proficient" },
        { name: "JWT Authentication", level: "Advanced" },
        { name: "Middleware Design", level: "Advanced" },
        { name: "Row Level Security (RLS)", level: "Proficient" },
        { name: "API Integration", level: "Expert" }
      ]
    },
    {
      title: "Databases & Storage",
      icon: "fa-solid fa-database",
      color: "var(--accent-blue)",
      skills: [
        { name: "PostgreSQL", level: "Advanced" },
        { name: "Supabase", level: "Advanced" },
        { name: "MongoDB", level: "Advanced" },
        { name: "Mongoose ODM", level: "Advanced" },
        { name: "MySQL", level: "Proficient" },
        { name: "Database Migrations", level: "Proficient" }
      ]
    },
    {
      title: "Tools, Testing & DevOps",
      icon: "fa-solid fa-toolbox",
      color: "var(--accent-emerald)",
      skills: [
        { name: "Git & GitHub", level: "Expert" },
        { name: "GitLab", level: "Proficient" },
        { name: "Docker", level: "Intermediate" },
        { name: "Vitest", level: "Proficient" },
        { name: "Postman API Client", level: "Expert" },
        { name: "VS Code", level: "Power User" },
        { name: "Responsive Web Design", level: "Expert" },
        { name: "Debugging & Problem Solving", level: "Expert" }
      ]
    }
  ];

  // Work experience
  const experiences = [
    {
      company: "TechMirus",
      role: "Software Engineer",
      period: "June 2026 – Present",
      type: "Full-Time",
      location: "Bhubaneswar / Remote",
      highlights: [
        "Developing full-stack features for SiteSync, an enterprise construction PM platform using React.js and TypeScript.",
        "Architecting backend integrations with Supabase, PostgreSQL queries, and serverless Edge Functions.",
        "Engineering core modules: Project Schedules, Change Orders, Submittals, RFIs, and Drawing sheets.",
        "Enforcing data security via Row Level Security (RLS) policies and validating functionality with Vitest."
      ],
      tech: ["React.js", "TypeScript", "Supabase", "PostgreSQL", "Vitest", "Edge Functions", "Git"]
    },
    {
      company: "Zenlynx Technology",
      role: "Junior MERN Stack Developer",
      period: "December 2025 – May 2026",
      type: "Full-Time",
      location: "India",
      highlights: [
        "Developed full-stack web applications using the MERN stack (MongoDB, Express, React, Node.js).",
        "Delivered client milestones ahead of schedule with reusable REST APIs and component libraries.",
        "Collaborated in agile sprint cycles and conducted active peer code reviews."
      ],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JavaScript"]
    },
    {
      company: "Cognifyz",
      role: "Frontend Intern",
      period: "Completed Jan 2026",
      type: "Internship",
      location: "Remote",
      highlights: [
        "Built responsive, accessible user interfaces using HTML5, CSS3, and modern JavaScript.",
        "Enhanced cross-browser compatibility and mobile-first layouts."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    },
    {
      company: "Pantech Solutions",
      role: "AI Using Python Intern",
      period: "April 22, 2024 – May 22, 2024",
      type: "Internship",
      location: "Remote",
      highlights: [
        "Completed a 30-day intensive internship focused on Artificial Intelligence using Python.",
        "Built foundational workflows for AI algorithms, model structures, and data preprocessing."
      ],
      tech: ["Python", "AI Basics", "Data Processing", "Scripting"]
    }
  ];

  return (
    <div className="portfolio-app">
      {/* PROFESSIONAL FULL-WIDTH HEADER */}
      <header className="top-header">
        <div className="header-inner">
          <div className="nav-brand" onClick={() => scrollToSection("home")}>
            <span className="brand-bracket">&lt;</span>
            <span className="brand-name">Suvransu</span>
            <span className="brand-dot">.</span>
            <span className="brand-ext">dev</span>
            <span className="brand-bracket"> /&gt;</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="nav-links desktop-only">
            <button onClick={() => scrollToSection("home")} className="nav-link">Home</button>
            <button onClick={() => scrollToSection("about")} className="nav-link">About</button>
            <button onClick={() => scrollToSection("experience")} className="nav-link">Experience</button>
            <button onClick={() => scrollToSection("projects")} className="nav-link">Projects</button>
            <button onClick={() => scrollToSection("skills")} className="nav-link">Skills</button>
            <button onClick={() => scrollToSection("education")} className="nav-link">Education</button>
            <button onClick={() => scrollToSection("contact")} className="nav-link">Contact</button>
          </nav>

          <div className="nav-actions">
            <a
              href="/suvransu-resume.pdf"
              download="Suvransu_Sekhar_Nayak_Resume.pdf"
              className="btn-resume desktop-only"
              title="Download Resume PDF"
            >
              <i className="fa-solid fa-file-arrow-down"></i>
              <span>Resume</span>
            </a>

            <button
              className="theme-btn"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <i className={theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
            </button>

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <i className={mobileMenuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="mobile-dropdown"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mobile-dropdown-inner">
                <button onClick={() => scrollToSection("home")} className="mobile-link">Home</button>
                <button onClick={() => scrollToSection("about")} className="mobile-link">About</button>
                <button onClick={() => scrollToSection("experience")} className="mobile-link">Experience</button>
                <button onClick={() => scrollToSection("projects")} className="mobile-link">Projects</button>
                <button onClick={() => scrollToSection("skills")} className="mobile-link">Skills</button>
                <button onClick={() => scrollToSection("education")} className="mobile-link">Education</button>
                <button onClick={() => scrollToSection("contact")} className="mobile-link">Contact</button>
                <a
                  href="/suvransu-resume.pdf"
                  download="Suvransu_Sekhar_Nayak_Resume.pdf"
                  className="mobile-resume-btn"
                >
                  <i className="fa-solid fa-file-arrow-down"></i> Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero-section">
          <div className="hero-bg-blobs">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="blob blob-3"></div>
          </div>

          <div className="section-container hero-grid">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="status-badge">
                <span className="status-dot"></span>
                <span>Software Engineer @ TechMirus • Full Stack</span>
              </div>

              <h1 className="hero-title">
                Hi, I'm <br />
                <span className="gradient-text">Suvransu Sekhar Nayak</span>
              </h1>

              <div className="hero-roles">
                <span className="role-chip"><i className="fa-brands fa-react"></i> React & TypeScript</span>
                <span className="role-chip"><i className="fa-brands fa-node-js"></i> MERN Stack</span>
                <span className="role-chip"><i className="fa-solid fa-database"></i> Supabase & PostgreSQL</span>
              </div>

              <p className="hero-description">
                Full Stack Engineer at <strong>TechMirus</strong> building scalable enterprise applications with <strong>React</strong>, <strong>Supabase</strong>, and <strong>PostgreSQL</strong>. MCA graduate passionate about clean architectures and high-impact web software.
              </p>

              <div className="hero-cta-group">
                <button onClick={() => scrollToSection("projects")} className="btn-primary">
                  <span>Explore My Work</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </button>

                <a
                  href="/suvransu-resume.pdf"
                  download="Suvransu_Sekhar_Nayak_Resume.pdf"
                  className="btn-secondary"
                >
                  <i className="fa-solid fa-file-pdf"></i>
                  <span>Download CV</span>
                </a>

                <button onClick={() => scrollToSection("contact")} className="btn-outline">
                  <span>Get in Touch</span>
                </button>
              </div>

              <div className="hero-socials">
                <span className="socials-label">Connect:</span>
                <a
                  href="mailto:suvransu469@gmail.com"
                  className="social-icon"
                  title="Send Email"
                >
                  <i className="fa-solid fa-envelope"></i>
                </a>
                <a
                  href="https://github.com/suvransu"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon"
                  title="GitHub Profile"
                >
                  <i className="fa-brands fa-github"></i>
                </a>
                <a
                  href="https://linkedin.com/in/suvransu-sekhar-nayak"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon"
                  title="LinkedIn Profile"
                >
                  <i className="fa-brands fa-linkedin"></i>
                </a>
                <a
                  href="https://wa.me/917809903011"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon whatsapp"
                  title="Chat on WhatsApp (+91 7809903011)"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
                <a
                  href="tel:+917809903011"
                  className="social-icon phone"
                  title="Call (+91 7809903011)"
                >
                  <i className="fa-solid fa-phone"></i>
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-image-wrapper"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="avatar-card glass-panel">
                <div className="avatar-halo"></div>
                <div className="avatar-img-container">
                  <img
                    src="/profile.jpg"
                    alt="Suvransu Sekhar Nayak"
                    className="avatar-photo"
                  />
                </div>

                {/* Right Floating Badge 1 (Top-Right) */}
                <motion.div
                  className="floating-card top-right"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                >
                  <div className="floating-icon techmirus">
                    <i className="fa-solid fa-laptop-code"></i>
                  </div>
                  <div>
                    <div className="floating-title">Software Engineer</div>
                    <div className="floating-sub">TechMirus (SiteSync)</div>
                  </div>
                </motion.div>

                {/* Right Floating Badge 2 (Bottom-Right) */}
                <motion.div
                  className="floating-card bottom-right"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
                >
                  <div className="floating-icon mern">
                    <i className="fa-brands fa-react"></i>
                  </div>
                  <div>
                    <div className="floating-title">Full Stack MERN</div>
                    <div className="floating-sub">React • Node • Supabase</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Quick Metrics Banner */}
          <div className="section-container">
            <div className="metrics-banner glass-panel">
              <div className="metric-item">
                <div className="metric-icon"><i className="fa-solid fa-layer-group"></i></div>
                <div className="metric-content">
                  <span className="metric-val">MERN + Supabase</span>
                  <span className="metric-text">Full Stack Architecture</span>
                </div>
              </div>
              <div className="metric-divider"></div>
              <div className="metric-item">
                <div className="metric-icon"><i className="fa-solid fa-code-branch"></i></div>
                <div className="metric-content">
                  <span className="metric-val">5+ Production & Major Apps</span>
                  <span className="metric-text">SiteSync, Zenlynx, Nerathix</span>
                </div>
              </div>
              <div className="metric-divider"></div>
              <div className="metric-item">
                <div className="metric-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <div className="metric-content">
                  <span className="metric-val">PostgreSQL & RLS</span>
                  <span className="metric-text">Secure Data & Auth Access</span>
                </div>
              </div>
              <div className="metric-divider"></div>
              <div className="metric-item">
                <div className="metric-icon"><i className="fa-solid fa-check-double"></i></div>
                <div className="metric-content">
                  <span className="metric-val">Vitest Tested</span>
                  <span className="metric-text">Clean, Scalable Codebase</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="section-padding">
          <div className="section-container">
            <div className="section-header">
              <span className="section-subtitle">Who I Am</span>
              <h2 className="section-title">About Me</h2>
              <div className="section-divider"></div>
            </div>

            <div className="about-grid">
              <motion.div
                className="about-story glass-panel"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="story-badge">
                  <i className="fa-solid fa-user-tie"></i>
                  <span>Professional Background</span>
                </div>
                <h3>Building Scalable Web Apps With Precision & Passion</h3>
                <p>
                  Full Stack Developer and <strong>MCA graduate</strong> from Fakir Mohan University, Odisha. My journey blends an analytical Physics foundation with modern software engineering to build high-performance, maintainable web systems.
                </p>
                <p>
                  Currently at <strong>TechMirus</strong>, I architect enterprise workflows for <em>SiteSync</em> — delivering responsive React & TypeScript interfaces, Supabase & PostgreSQL backends, serverless Edge Functions, and Row Level Security (RLS) data protection.
                </p>

                <div className="about-highlights-grid">
                  <div className="highlight-pill">
                    <i className="fa-solid fa-shield-check"></i>
                    <span>Secure Auth & RLS Policies</span>
                  </div>
                  <div className="highlight-pill">
                    <i className="fa-solid fa-bolt"></i>
                    <span>Serverless Edge Functions</span>
                  </div>
                  <div className="highlight-pill">
                    <i className="fa-solid fa-vial-circle-check"></i>
                    <span>Vitest Unit & Integration Testing</span>
                  </div>
                  <div className="highlight-pill">
                    <i className="fa-solid fa-mobile-screen-button"></i>
                    <span>Pixel-Perfect Responsive UI</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="about-info-card glass-panel"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="info-header">
                  <div className="avatar-mini">
                    <img src="/profile.jpg" alt="Suvransu" />
                  </div>
                  <div>
                    <h4>Suvransu Sekhar Nayak</h4>
                    <p className="mini-role">Full Stack Software Engineer</p>
                  </div>
                </div>

                <div className="info-list">
                  <div className="info-row">
                    <span className="info-label"><i className="fa-solid fa-envelope"></i> Email</span>
                    <span className="info-value copyable" onClick={copyEmailToClipboard} title="Click to copy email">
                      suvransu469@gmail.com
                      <i className={copiedEmail ? "fa-solid fa-check text-green" : "fa-regular fa-copy"}></i>
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label"><i className="fa-solid fa-phone"></i> Phone / WhatsApp</span>
                    <a href="tel:+917809903011" className="info-value copyable" style={{ textDecoration: 'none' }}>
                      +91 7809903011
                      <i className="fa-solid fa-phone-volume text-green"></i>
                    </a>
                  </div>
                  <div className="info-row">
                    <span className="info-label"><i className="fa-solid fa-location-dot"></i> Location</span>
                    <span className="info-value">Odisha, India</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label"><i className="fa-solid fa-graduation-cap"></i> Degree</span>
                    <span className="info-value">Master of Computer Applications (MCA)</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label"><i className="fa-solid fa-building"></i> Current Company</span>
                    <span className="info-value">TechMirus</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label"><i className="fa-solid fa-briefcase"></i> Experience</span>
                    <span className="info-value">Software Engineer</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label"><i className="fa-solid fa-language"></i> Languages</span>
                    <span className="info-value">Odia (Native), Hindi, English</span>
                  </div>
                </div>

                <div className="info-actions">
                  <a
                    href="/suvransu-resume.pdf"
                    download="Suvransu_Sekhar_Nayak_Resume.pdf"
                    className="btn-primary full-width"
                  >
                    <i className="fa-solid fa-download"></i>
                    <span>Download Full Resume</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* WORK EXPERIENCE */}
        <section id="experience" className="section-padding section-alt">
          <div className="section-container">
            <div className="section-header">
              <span className="section-subtitle">Career Path</span>
              <h2 className="section-title">Professional Experience</h2>
              <div className="section-divider"></div>
            </div>

            <div className="timeline-container">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="timeline-marker">
                    <div className="timeline-dot"></div>
                    <div className="timeline-line"></div>
                  </div>

                  <div className="timeline-card glass-panel">
                    <div className="card-top-row">
                      <div className="company-info">
                        <h3 className="company-name">{exp.company}</h3>
                        <h4 className="role-title">{exp.role}</h4>
                      </div>
                      <div className="period-badge">
                        <i className="fa-regular fa-calendar"></i>
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="experience-list">
                      {exp.highlights.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>

                    <div className="tech-tags-group">
                      {exp.tech.map((t, idx) => (
                        <span key={idx} className="tech-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* KEY PROJECTS */}
        <section id="projects" className="section-padding">
          <div className="section-container">
            <div className="section-header">
              <span className="section-subtitle">Portfolio Highlights</span>
              <h2 className="section-title">Featured Projects</h2>
              <div className="section-divider"></div>
              <p className="section-desc">
                Real-world full-stack web applications featuring complex state management, database integrations, authentication, and role-based permissions.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="filter-tab-bar">
              <button
                className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
                onClick={() => setActiveFilter("all")}
              >
                All Projects ({projects.length})
              </button>
              <button
                className={`filter-btn ${activeFilter === "enterprise" ? "active" : ""}`}
                onClick={() => setActiveFilter("enterprise")}
              >
                Live Production & Enterprise
              </button>
              <button
                className={`filter-btn ${activeFilter === "freelance" ? "active" : ""}`}
                onClick={() => setActiveFilter("freelance")}
              >
                Freelance / Client
              </button>
              <button
                className={`filter-btn ${activeFilter === "fullstack" ? "active" : ""}`}
                onClick={() => setActiveFilter("fullstack")}
              >
                MERN & Healthcare
              </button>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((proj, idx) => (
                <motion.div
                  key={proj.id}
                  className="project-showcase-card glass-panel"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className={`project-accent-bar ${proj.accent}`}></div>

                  {/* Project Preview Image */}
                  {proj.image && (
                    <div className="project-image-wrapper">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="project-preview-img"
                        loading="lazy"
                      />
                      <div className="project-image-badges">
                        <span className="category-pill">{proj.categoryLabel}</span>
                        {proj.liveUrl ? (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="live-indicator-badge"
                            title="Visit Live Application"
                          >
                            <span className="live-dot-pulse"></span>
                            <span>Live Site</span>
                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                          </a>
                        ) : (
                          <span className="status-pill">{proj.badge}</span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="project-card-body">
                    <div className="project-card-header">
                      {!proj.image && (
                        <div className="project-badge-row">
                          <span className="category-pill">{proj.categoryLabel}</span>
                          <span className="status-pill">{proj.badge}</span>
                        </div>
                      )}

                      <div className="project-title-wrapper">
                        <div className="project-icon-box">
                          <i className={proj.icon}></i>
                        </div>
                        <div>
                          <h3 className="project-name">{proj.title}</h3>
                          <p className="project-subtitle">{proj.subtitle}</p>
                        </div>
                      </div>
                    </div>

                    <p className="project-desc-text">{proj.description}</p>

                    <div className="project-features-list">
                      <h5 className="features-heading">Key Engineering Deliverables:</h5>
                      <ul>
                        {proj.keyPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-footer">
                      <div className="tech-tags-group">
                        {proj.techStack.map((tech, i) => (
                          <span key={i} className="tech-tag highlight">{tech}</span>
                        ))}
                      </div>

                      <div className="project-action-links">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-project-action live-primary"
                            title={`Visit ${proj.title} Live`}
                          >
                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                            <span>Visit Live Site</span>
                          </a>
                        )}
                        <button
                          onClick={() => scrollToSection("contact")}
                          className={`btn-project-action ${proj.liveUrl ? "secondary" : ""}`}
                        >
                          <i className="fa-solid fa-envelope"></i> Discuss Project
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section id="skills" className="section-padding section-alt">
          <div className="section-container">
            <div className="section-header">
              <span className="section-subtitle">Technical Arsenal</span>
              <h2 className="section-title">Skills & Technologies</h2>
              <div className="section-divider"></div>
              <p className="section-desc">
                A solid repertoire of frontend and backend technologies, databases, cloud tooling, and software engineering practices.
              </p>
            </div>

            <div className="skills-categories-grid">
              {skillCategories.map((cat, idx) => (
                <motion.div
                  key={idx}
                  className="skill-category-card glass-panel"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="category-head">
                    <div className="category-icon" style={{ color: cat.color }}>
                      <i className={cat.icon}></i>
                    </div>
                    <h3 className="category-title">{cat.title}</h3>
                  </div>

                  <div className="skills-chips-wrapper">
                    {cat.skills.map((s, i) => (
                      <div key={i} className="skill-chip">
                        <span className="skill-chip-name">{s.name}</span>
                        <span className="skill-chip-badge">{s.level}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section id="education" className="section-padding">
          <div className="section-container">
            <div className="section-header">
              <span className="section-subtitle">Academics & Credentials</span>
              <h2 className="section-title">Education & Certifications</h2>
              <div className="section-divider"></div>
            </div>

            <div className="edu-cert-grid">
              {/* Education Column */}
              <motion.div
                className="edu-column glass-panel"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="card-section-title">
                  <i className="fa-solid fa-graduation-cap"></i>
                  <h3>Education</h3>
                </div>

                <div className="edu-timeline">
                  <div className="edu-entry">
                    <span className="edu-year-badge">2023 – 2025</span>
                    <h4>Master of Computer Applications (MCA)</h4>
                    <p className="edu-inst">Fakir Mohan University, Vyasa Vihar, Balasore, Odisha</p>
                    <p className="edu-note">Advanced coursework in Software Engineering, Database Systems, Web Architectures, and Algorithms.</p>
                  </div>

                  <div className="edu-entry">
                    <span className="edu-year-badge">2016 – 2019</span>
                    <h4>Bachelor of Science (B.Sc.) in Physics</h4>
                    <p className="edu-inst">Chitalo (Degree) Mahavidyalaya, Chitalo, Jajpur</p>
                    <div className="grade-pill">CGPA: 6.81</div>
                    <p className="edu-note">Strong foundation in analytical reasoning, mathematics, and quantitative problem solving.</p>
                  </div>

                  <div className="edu-entry">
                    <span className="edu-year-badge">2014 – 2016</span>
                    <h4>12th – Science</h4>
                    <p className="edu-inst">Chitalo Jr Mahavidyalaya, Chitalo Birajakshetra</p>
                    <div className="grade-pill">Percentage: 47.83%</div>
                  </div>
                </div>
              </motion.div>

              {/* Certifications & Languages Column */}
              <motion.div
                className="cert-column"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {/* Certifications Card */}
                <div className="glass-panel cert-card">
                  <div className="card-section-title">
                    <i className="fa-solid fa-award"></i>
                    <h3>Certifications</h3>
                  </div>

                  <div className="cert-list">
                    <div className="cert-item">
                      <div className="cert-icon"><i className="fa-solid fa-certificate"></i></div>
                      <div className="cert-details">
                        <h4>Frontend Internship Certification</h4>
                        <p className="cert-issuer">Cognifyz</p>
                        <span className="cert-date">Issued: January 18, 2026</span>
                      </div>
                    </div>

                    <div className="cert-item">
                      <div className="cert-icon"><i className="fa-brands fa-python"></i></div>
                      <div className="cert-details">
                        <h4>AI Using Python Internship Certification</h4>
                        <p className="cert-issuer">Pantech Solutions</p>
                        <span className="cert-date">Issued: May 2024</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Languages Card */}
                <div className="glass-panel lang-card">
                  <div className="card-section-title">
                    <i className="fa-solid fa-comments"></i>
                    <h3>Spoken Languages</h3>
                  </div>

                  <div className="languages-grid">
                    <div className="lang-box">
                      <span className="lang-name">Odia</span>
                      <span className="lang-level">Native / Mother Tongue</span>
                    </div>
                    <div className="lang-box">
                      <span className="lang-name">Hindi</span>
                      <span className="lang-level">Fluent Working Proficiency</span>
                    </div>
                    <div className="lang-box">
                      <span className="lang-name">English</span>
                      <span className="lang-level">Professional Proficiency</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section-padding section-alt">
          <div className="section-container">
            <div className="section-header">
              <span className="section-subtitle">Get In Touch</span>
              <h2 className="section-title">Let's Connect & Build Together</h2>
              <div className="section-divider"></div>
              <p className="section-desc">
                Have an exciting project, full-stack opening, or collaboration in mind? Feel free to reach out directly or send a message below!
              </p>
            </div>

            <div className="contact-grid">
              {/* Left Contact Cards */}
              <motion.div
                className="contact-info-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="contact-item-card glass-panel" onClick={copyEmailToClipboard} style={{ cursor: "pointer" }}>
                  <div className="contact-item-icon email">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div className="contact-item-content">
                    <span className="contact-item-label">Direct Email (Click to copy)</span>
                    <span className="contact-item-val">suvransu469@gmail.com</span>
                  </div>
                  <div className="copy-indicator">
                    <i className={copiedEmail ? "fa-solid fa-check text-green" : "fa-regular fa-copy"}></i>
                  </div>
                </div>

                <a
                  href="https://wa.me/917809903011"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item-card glass-panel"
                >
                  <div className="contact-item-icon whatsapp">
                    <i className="fa-brands fa-whatsapp"></i>
                  </div>
                  <div className="contact-item-content">
                    <span className="contact-item-label">WhatsApp Quick Chat</span>
                    <span className="contact-item-val">+91 7809903011</span>
                  </div>
                  <div className="external-indicator">
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </div>
                </a>

                <a
                  href="tel:+917809903011"
                  className="contact-item-card glass-panel"
                >
                  <div className="contact-item-icon phone" style={{ background: "rgba(59, 130, 246, 0.12)", color: "var(--accent-blue)" }}>
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div className="contact-item-content">
                    <span className="contact-item-label">Direct Phone Call</span>
                    <span className="contact-item-val">+91 7809903011</span>
                  </div>
                  <div className="external-indicator">
                    <i className="fa-solid fa-phone-flip"></i>
                  </div>
                </a>

                <div className="contact-item-card glass-panel">
                  <div className="contact-item-icon location">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div className="contact-item-content">
                    <span className="contact-item-label">Location</span>
                    <span className="contact-item-val">Odisha, India</span>
                  </div>
                </div>

                <div className="resume-download-card glass-panel">
                  <div className="resume-card-text">
                    <h4>Looking for my complete resume?</h4>
                    <p>Download the official PDF version for your talent database or offline review.</p>
                  </div>
                  <a
                    href="/suvransu-resume.pdf"
                    download="Suvransu_Sekhar_Nayak_Resume.pdf"
                    className="btn-primary"
                  >
                    <i className="fa-solid fa-file-pdf"></i>
                    <span>Download CV</span>
                  </a>
                </div>
              </motion.div>

              {/* Right Form */}
              <motion.div
                className="contact-form-col glass-panel"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="form-title">Send Me a Message</h3>
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-group-row">
                    <div className="form-group">
                      <label htmlFor="name">Your Name</label>
                      <input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Your Email</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="Full Stack Opportunity / Project Collaboration"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Hi Suvransu, I came across your portfolio and would like to discuss..."
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary full-width"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin"></i>
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-paper-plane"></i>
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  {submitStatus === "success" && (
                    <div className="submit-success-banner">
                      <i className="fa-solid fa-circle-check"></i>
                      <span>Message delivered directly to suvransu469@gmail.com!</span>
                    </div>
                  )}

                  <div className="form-direct-alternatives">
                    <span className="alt-label">Or connect directly:</span>
                    <div className="alt-buttons-grid">
                      <a
                        href="mailto:suvransu469@gmail.com"
                        className="alt-contact-btn email"
                        title="Send via Email Client"
                      >
                        <i className="fa-solid fa-envelope"></i>
                        <span>Email Directly</span>
                      </a>
                      <a
                        href={`https://wa.me/917809903011?text=${encodeURIComponent(
                          formData.message ? `Hi Suvransu, my name is ${formData.name || 'Visitor'}. ${formData.message}` : "Hi Suvransu, I came across your portfolio and would like to connect!"
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="alt-contact-btn whatsapp"
                        title="Chat on WhatsApp"
                      >
                        <i className="fa-brands fa-whatsapp"></i>
                        <span>WhatsApp Chat</span>
                      </a>
                    </div>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer glass-nav">
        <div className="section-container footer-content">
          <div className="footer-brand">
            <span className="brand-code">&lt;</span>
            <span className="brand-name">Suvransu</span>
            <span className="brand-accent">.dev</span>
            <span className="brand-code">/&gt;</span>
            <p className="footer-tagline">Crafting scalable web systems & delightful user experiences.</p>
          </div>

          <div className="footer-links">
            <button onClick={() => scrollToSection("home")}>Home</button>
            <button onClick={() => scrollToSection("about")}>About</button>
            <button onClick={() => scrollToSection("experience")}>Experience</button>
            <button onClick={() => scrollToSection("projects")}>Projects</button>
            <button onClick={() => scrollToSection("skills")}>Skills</button>
            <button onClick={() => scrollToSection("contact")}>Contact</button>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Suvransu Sekhar Nayak. Built with React, Vite & Framer Motion.</p>
            <button className="back-to-top" onClick={() => scrollToSection("home")} title="Back to top">
              <i className="fa-solid fa-arrow-up"></i>
            </button>
          </div>
        </div>
      </footer>

      {/* Toast notifications container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
