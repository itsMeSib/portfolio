"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Smartphone,
  Layers,
  Send,
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Award,
  Cpu,
  ShieldCheck,
  Bot,
  Menu,
  X,
  Download
} from "lucide-react";

// Custom SVG icon for GitHub
function GithubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

// Custom SVG icon for LinkedIn
function LinkedinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// Typewriter component for rotating roles
const ROLES = [
  "Sr. Software Engineer",
  "Sr. iOS Developer",
  "Android Developer",
  "Sr. Mobile Developer"
];

function TypewriterRole({ reducedMotion }: { reducedMotion: boolean | null }) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const fullText = ROLES[currentRoleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (currentText.length < fullText.length) {
        timeout = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        }, 1500 / fullText.length);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1000);
      }
    } else {
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length - 1));
        }, 800 / fullText.length);
      } else {
        // Use queueMicrotask to avoid synchronous setState inside effect body
        queueMicrotask(() => {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
        });
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentRoleIndex, reducedMotion]);

  const displayText = reducedMotion ? ROLES[0] : currentText;

  return (
    <span className="inline-block" aria-hidden="true">
      {displayText}
      {!reducedMotion && (
        <span className="animate-pulse text-sage-green font-normal ml-0.5">|</span>
      )}
    </span>
  );
}

// Hero Illustration component using actual image asset
function HeroIllustration() {
  return (
    <div className="relative w-full aspect-square max-w-[480px] mx-auto flex items-center justify-center">
      {/* Decorative background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sage-green-light/20 to-sage-green/30 rounded-3xl blur-2xl -z-10" />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/portfolio/hero-sib.png"
        alt="Shahzaib I. Bhatti holding iPhone showing Hello SIB"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const skills = [
    {
      category: "Core Engineering",
      icon: <Smartphone className="w-6 h-6" />,
      items: ["Swift", "SwiftUI", "UIKit", "Objective-C", "Kotlin", "TypeScript"]
    },
    {
      category: "Mobile Architecture",
      icon: <Layers className="w-6 h-6" />,
      items: ["End-to-End Identity & Auth", "Account Model Consolidation", "SDK Development", "Modularisation", "Legacy Modernisation"]
    },
    {
      category: "Testing & Quality",
      icon: <ShieldCheck className="w-6 h-6" />,
      items: ["Swift Testing", "XCTest", "Automated Testing", "CI/CD Pipelines", "Zero Crash Reliability", "Performance Optimization"]
    },
    {
      category: "Platform & AI Tools",
      icon: <Bot className="w-6 h-6" />,
      items: ["Shared SDK Development", "Background Services & Push", "Claude & Claude Code", "Gemini & Windsurf", "Agile Leadership & Mentorship"]
    }
  ];

  const experience = [
    {
      company: "Capital One (Europe)",
      role: "Senior Software Engineer",
      period: "Aug 2023 – Present",
      location: "United Kingdom",
      description: "Owned end-to-end identity and authentication systems serving millions of users at scale. Leading high-impact modernization and developer experience initiatives.",
      highlights: [
        "Led authentication and identity systems serving millions of users with zero customer-facing incidents.",
        "Adopted Swift Testing across the team; decommissioned legacy Objective-C, reducing binary size and crash rate.",
        "Contributed 675+ commits to a shared iOS SDK, enabling feature reuse across multiple consumer apps.",
        "Used AI-assisted tooling (Claude Code, Gemini, Windsurf) to accelerate feature delivery and reduce cycle time."
      ],
      tags: ["Swift", "SwiftUI", "UIKit", "Objective-C", "Swift Testing", "Shared SDK", "CI/CD"]
    },
    {
      company: "Careem (Uber Subsidiary)",
      role: "Senior Software Engineer",
      period: "May 2022 – May 2023",
      location: "United Kingdom / Remote",
      description: "Engineered high-volume iOS experiences and mission-critical background services for thousands of drivers operating across regional markets.",
      highlights: [
        "Built core iOS features handling high-concurrent transactions and real-time dispatch telemetry.",
        "Shipped an in-app Help Center with voice recording, reducing driver support tickets.",
        "Optimised background refresh and push notification handling for zero-latency operational alerts to drivers."
      ],
      tags: ["Swift", "UIKit", "Combine", "Background Services", "Push Notifications", "Audio Recording"]
    },
    {
      company: "Next Generation Innovations",
      role: "Lead Applications Engineer",
      period: "May 2016 – May 2022",
      location: "United Kingdom",
      description: "Led iOS development teams and delivered enterprise-grade mobile products across consumer goods, healthcare, and retail domains.",
      highlights: [
        "Mentored 15+ mobile engineers across iOS and React Native; conducted interviews and raised the hiring bar.",
        "Delivered a loyalty and rewards platform scaling to hundreds of thousands of active users.",
        "Shipped secure healthcare apps on iOS.",
        "Built eCommerce apps with payment integrations and offline sync."
      ],
      tags: ["iOS", "Swift", "React Native", "Leadership", "Consumer Goods", "eCommerce"]
    },
    {
      company: "Aplos Innovations",
      role: "Mobile App Developer",
      period: "Sep 2015 – Apr 2016",
      location: "United Kingdom",
      description: "Designed and built custom native and hybrid mobile applications with bespoke UI components and cross-device plugins.",
      highlights: [
        "Built native iOS and Android applications from scratch with custom UI components.",
        "Delivered custom animations and Cordova plugins bridging web views to device hardware."
      ],
      tags: ["iOS", "Android", "Cordova", "Custom UI", "JavaScript"]
    }
  ];

  const projects = [
    {
      title: "Mobile Banking Platform",
      platform: "iOS (Swift / UIKit / SwiftUI)",
      company: "Capital One (Europe)",
      description: "Mission-critical banking application serving millions of users across Europe. Owns core authentication and identity flows, plus shared SDK infrastructure.",
      tags: ["Swift", "SwiftUI", "Objective-C", "Swift Testing", "Shared SDK", "Security"],
      metrics: "6M+ Active Customers • 675+ SDK Commits • 15k+ Lines Legacy Code Modernised"
    },
    {
      title: "Ride-Hailing Driver App",
      platform: "iOS (Swift / Combine / UIKit)",
      company: "Careem (An Uber Subsidiary)",
      description: "High-volume operational app for regional drivers. Features real-time dispatch telemetry, resilient background refresh, and an integrated in-app Help Center with voice recording.",
      tags: ["Swift", "Combine", "Background Refresh", "Voice Recording", "Push Notifications"],
      metrics: "High-Volume Ride-Hailing • Zero-Latency Alerts • Real-Time Telemetry"
    },
    {
      title: "Enterprise Loyalty & Rewards Platform",
      platform: "iOS & Android (Enterprise Mobile)",
      company: "Next Generation Innovations",
      description: "Large-scale loyalty and rewards platform for enterprise consumer goods. Enabled millions of users to scan codes, earn rewards, and redeem perks securely.",
      tags: ["Mobile Architecture", "REST APIs", "Analytics", "Security", "Push Notifications"],
      metrics: "Enterprise Scale • Hundreds of Thousands of Active Users"
    }
  ];

  const educationAwards = [
    {
      type: "Education",
      title: "Bachelor of Science in Computer Science",
      institution: "Hamdard University",
      period: "Graduation"
    },
    {
      type: "Education",
      title: "Diploma in Entrepreneurship",
      institution: "Professional Certification",
      period: "Specialization"
    },
    {
      type: "Award",
      title: "Silver Lining Award & Team Spirit Awards",
      institution: "Industry Recognition",
      period: "Excellence in Engineering"
    }
  ];

  return (
    <div className="min-h-screen bg-warm-white text-charcoal selection:bg-sage-green-light selection:text-charcoal">
      {/* Navigation */}
      <motion.nav
        initial={!reducedMotion ? { y: -20 } : false}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-warm-white/90 backdrop-blur-md border-b border-sage-green-light/40"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-sage-green text-charcoal flex items-center justify-center font-bold text-lg shadow-sm">
              SIB
            </div>
            <span className="font-semibold text-lg tracking-tight text-charcoal">SHAHZAIB I. BHATTI</span>
          </div>
          {/* Desktop nav links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-charcoal/70">
            <a href="#about" className="hover:text-sage-green transition-colors">About</a>
            <a href="#experience" className="hover:text-sage-green transition-colors">Experience</a>
            <a href="#skills" className="hover:text-sage-green transition-colors">Skills</a>
            <a href="#projects" className="hover:text-sage-green transition-colors">Projects</a>
            <a href="#contact" className="hover:text-sage-green transition-colors">Contact</a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 text-charcoal hover:text-sage-green rounded-lg hover:bg-sage-green-light/20"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <a
            href="#contact"
            className="hidden md:inline-flex px-4 py-2 rounded-full bg-sage-green hover:bg-sage-green-light text-charcoal font-medium text-sm transition-all shadow-sm"
          >
            Get in Touch
          </a>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-warm-white/98 backdrop-blur-md flex flex-col items-center justify-center gap-6 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMobileMenuOpen(false);
              }}
              className="absolute top-6 right-6 p-2 text-charcoal hover:text-sage-green"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
            <nav className="text-center space-y-4 flex flex-col items-center">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-sage-green transition-colors"
              >
                About
              </a>
              <a
                href="#experience"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-sage-green transition-colors"
              >
                Experience
              </a>
              <a
                href="#skills"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-sage-green transition-colors"
              >
                Skills
              </a>
              <a
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-sage-green transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-sage-green transition-colors"
              >
                Contact
              </a>
              <div className="pt-4 flex flex-col items-center gap-4">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-6 py-2 rounded-full bg-sage-green hover:bg-sage-green-light text-charcoal font-medium transition-all"
                >
                  Get in Touch
                </a>
                <a
                  href="/resume.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-6 py-2 rounded-full bg-white hover:bg-sage-green-light/20 text-charcoal border border-sage-green-light font-medium transition-all"
                >
                  Download CV
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section
        className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden snap-start min-h-screen flex items-center"
        id="about"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Side (Content) */}
            <motion.div
              initial={!reducedMotion ? { opacity: 0, y: 20 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              {/* Static Greeting */}
              <h2 className="text-xl sm:text-2xl font-semibold text-charcoal/80 mb-2">
                HI, my name is Shahzaib I. Bhatti
              </h2>

              {/* Animated Typewriter Title */}
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight text-charcoal mb-6">
                <span className="block text-sage-green mb-1">I am a</span>
                <span className="inline-block bg-sage-green-light/40 text-charcoal px-4 py-2 rounded-xl border border-sage-green/40 shadow-sm leading-none">
                  <span className="sr-only">Senior Software Engineer</span>
                  <TypewriterRole reducedMotion={reducedMotion} />
                </span>
              </div>

              {/* Short Bio */}
              <p className="text-lg text-charcoal/80 mb-8 leading-relaxed max-w-2xl">
                Based in Nottingham, UK. I create high-impact mobile applications and have been in this business for over a decade. I craft reliable, performant mobile applications—native and cross-platform—that handle millions of active users.
              </p>

              {/* Logo-styled Buttons & Get in Touch CTA */}
              <div className="flex flex-wrap items-center gap-4">
                {/* GitHub Logo Button */}
                <a
                  href="https://github.com/itsMeSIB"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-12 h-12 rounded-xl bg-white hover:bg-sage-green-light/20 text-charcoal border border-sage-green-light flex items-center justify-center transition-all shadow-sm hover:scale-105"
                  title="GitHub profile"
                >
                  <GithubIcon className="w-5 h-5 text-charcoal" />
                </a>

                {/* LinkedIn Logo Button */}
                <a
                  href="https://linkedin.com/in/itsMeSIB"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-12 h-12 rounded-xl bg-white hover:bg-sage-green-light/20 text-charcoal border border-sage-green-light flex items-center justify-center transition-all shadow-sm hover:scale-105"
                  title="LinkedIn profile"
                >
                  <LinkedinIcon className="w-5 h-5 text-charcoal" />
                </a>

                {/* Get in Touch CTA Button */}
                <a
                  href="#contact"
                  className="px-7 py-3.5 rounded-xl bg-sage-green hover:bg-sage-green-light text-charcoal font-semibold flex items-center space-x-2 transition-all shadow-sm"
                >
                  <span>Get in Touch</span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                {/* Download CV CTA */}
                <a
                  href="/resume.pdf"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-sage-green-light/20 text-charcoal border border-sage-green-light/80 font-semibold flex items-center space-x-2 transition-all"
                >
                  <Download className="w-4 h-4 text-sage-green" />
                  <span>Download CV</span>
                </a>
              </div>
            </motion.div>

            {/* Right Side (Visual Illustration) */}
            <motion.div
              initial={!reducedMotion ? { opacity: 0, scale: 0.95 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="lg:col-span-5 flex justify-center"
            >
              <HeroIllustration />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-20 bg-sage-green-light/10 border-y border-sage-green-light/30 min-h-screen flex flex-col justify-center"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-charcoal mb-4">Professional Experience</h2>
            <p className="text-charcoal/70">11+ years of engineering leadership, mobile architecture, and mission-grade software delivery.</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-8">
            {experience.map((exp, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-sage-green-light/50 transition-all shadow-sm hover:shadow-md">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-charcoal">{exp.role}</h3>
                    <p className="text-sage-green font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-sage-green-light/30 text-charcoal border border-sage-green-light/60">
                      {exp.period}
                    </span>
                    <p className="text-xs text-charcoal/60 mt-1">{exp.location}</p>
                  </div>
                </div>
                <p className="text-charcoal/80 text-sm mb-6 leading-relaxed">
                  {exp.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2.5 text-sm text-charcoal/80">
                      <CheckCircle2 className="w-4 h-4 text-sage-green flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-sage-green-light/30">
                  {exp.tags.map((tag, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-warm-white text-charcoal/80 border border-sage-green-light/40 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-charcoal mb-4">Technical Expertise</h2>
            <p className="text-charcoal/70">Core competencies in native mobile ecosystems, architecture patterns, SDK engineering, and AI-assisted workflows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((group, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-sage-green-light/50 shadow-sm transition-all flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-sage-green-light/20 text-sage-green flex items-center justify-center mb-4">
                  {group.icon}
                </div>
                <h3 className="text-lg font-bold text-charcoal mb-4">{group.category}</h3>
                <ul className="space-y-2.5 flex-1">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-sm text-charcoal/80">
                      <CheckCircle2 className="w-4 h-4 text-sage-green flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 bg-sage-green-light/10 border-y border-sage-green-light/30 snap-start min-h-screen flex flex-col justify-center"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-charcoal mb-4">High-Scale Featured Projects</h2>
            <p className="text-charcoal/70">Production systems serving millions of users across banking, ride-hailing, and enterprise platforms.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((proj, idx) => (
              <div key={idx} className="group rounded-2xl bg-white border border-sage-green-light/50 overflow-hidden flex flex-col transition-all duration-300 shadow-sm hover:shadow-md">
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-sage-green-light/30 text-charcoal border border-sage-green-light/60">
                      {proj.company}
                    </span>
                    <ExternalLink className="w-5 h-5 text-charcoal/40 group-hover:text-sage-green transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-1 group-hover:text-sage-green transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-sage-green font-medium mb-4">{proj.platform}</p>
                  <p className="text-charcoal/80 text-sm mb-6 flex-1 leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="mb-6 pt-4 border-t border-sage-green-light/30">
                    <p className="text-xs font-semibold text-sage-green">{proj.metrics}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-warm-white text-charcoal/80 border border-sage-green-light/40 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Awards Section */}
      <section
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-charcoal mb-4">Education & Recognition</h2>
            <p className="text-charcoal/70">Academic foundation and industry accolades.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {educationAwards.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-sage-green-light/50 text-center flex flex-col items-center shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-sage-green-light/20 text-sage-green flex items-center justify-center mb-4">
                  {idx === 0 ? <GraduationCap className="w-6 h-6" /> : idx === 1 ? <Cpu className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                </div>
                <span className="text-xs font-semibold text-sage-green uppercase tracking-wider mb-2">{item.type}</span>
                <h3 className="text-base font-bold text-charcoal mb-1">{item.title}</h3>
                <p className="text-sm text-charcoal/70">{item.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-sage-green-light/10 border-t border-sage-green-light/30"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-charcoal mb-4">Let&apos;s Build Something Exceptional</h2>
          <p className="text-charcoal/70 mb-8 max-w-xl mx-auto">
            Whether you need a senior mobile engineer, an architect for your next app, or just want to connect—my inbox is always open.
          </p>
          <p className="text-lg text-charcoal/70 mb-8 max-w-xl mx-auto leading-relaxed">
            Availability: Open to Senior iOS / Mobile Engineer roles — remote or UK-based. Contract or permanent.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="mailto:shahzaib.si@gmail.com"
              className="px-6 py-3 rounded-xl bg-sage-green hover:bg-sage-green-light text-charcoal font-semibold flex items-center space-x-2 transition-all shadow-sm"
            >
              <Send className="w-4 h-4" />
              <span>shahzaib.si@gmail.com</span>
            </a>
            <a
              href="https://github.com/itsMeSIB"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white hover:bg-sage-green-light/20 text-charcoal border border-sage-green-light font-semibold flex items-center space-x-2 transition-all"
            >
              <GithubIcon className="w-4 h-4 text-charcoal" />
              <span>GitHub (itsMeSIB)</span>
            </a>
            <a
              href="https://linkedin.com/in/itsMeSIB"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white hover:bg-sage-green-light/20 text-charcoal border border-sage-green-light font-semibold flex items-center space-x-2 transition-all"
            >
              <LinkedinIcon className="w-4 h-4 text-charcoal" />
              <span>LinkedIn (itsMeSIB)</span>
            </a>
            <a
              href="/resume.pdf"
              className="px-6 py-3 rounded-xl bg-sage-green hover:bg-sage-green-light text-charcoal font-semibold flex items-center space-x-2 transition-all shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </a>
          </div>
          <p className="text-xs text-charcoal/60">
            © 2026 SHAHZAIB I. BHATTI. All rights reserved. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </section>
    </div>
  );
}
