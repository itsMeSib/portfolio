"use client";

import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  Smartphone,
  Code,
  Layers,
  Send,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  Briefcase,
  GraduationCap,
  Award,
  Cpu,
  ShieldCheck,
  GitBranch,
  Terminal,
  MapPin,
  Mail,
  Server,
  Wrench,
  Bot,
  Globe,
  Code2
} from "lucide-react";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const }
  }
};

const heroVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, staggerChildren: 0.2 }
  }
};

export default function Home() {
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
      items: ["Keystone Shared SDK", "Background Services & Push", "Claude & Claude Code", "Gemini & Windsurf", "Agile Leadership & Mentorship"]
    }
  ];

  const experience = [
    {
      company: "Capital One (Europe)",
      role: "Senior Software Engineer",
      period: "Aug 2023 – Present",
      location: "United Kingdom",
      description: "Own end-to-end identity, authentication and card-linking capabilities for a 6M+ customer mobile banking platform. Leading high-impact modernization and developer experience initiatives.",
      highlights: [
        "Architected and delivered login/registration journeys serving 6M+ customers",
        "Spearheaded account model consolidation and complex authentication migration (passcode to password)",
        "Drove early adoption of Swift Testing and decommissioned 15k+ lines of legacy Objective-C code",
        "Key contributor to Keystone shared SDK with 675+ commits in 2026",
        "Leveraged advanced AI-assisted development tools (Claude, Claude Code, Gemini, Windsurf) to accelerate feature delivery"
      ],
      tags: ["Swift", "SwiftUI", "UIKit", "Objective-C", "Swift Testing", "SDK Development", "CI/CD"]
    },
    {
      company: "Careem (Uber Subsidiary)",
      role: "Senior Software Engineer",
      period: "May 2022 – May 2023",
      location: "United Kingdom / Remote",
      description: "Engineered high-volume iOS experiences and mission-critical background services for captains operating across high-demand Middle East and regional markets.",
      highlights: [
        "Developed core iOS features for the Captain app handling high concurrent transactions and live telemetry",
        "Built in-app Help Center featuring integrated voice recording and playback capabilities",
        "Optimized background refresh cycles and push notification management for zero-latency operational alerts"
      ],
      tags: ["Swift", "UIKit", "Combine", "Background Services", "Push Notifications", "Audio Recording"]
    },
    {
      company: "Next Generation Innovations",
      role: "Lead Applications Engineer",
      period: "May 2016 – May 2022",
      location: "United Kingdom",
      description: "Led iOS development teams and spearheaded enterprise-grade mobile products across FMCG, healthcare, and consumer retail domains.",
      highlights: [
        "Mentored and guided 15+ mobile engineers across iOS and cross-platform stacks",
        "Architected the P&G Pampers Rewards loyalty platform scaling to hundreds of thousands of active parents",
        "Delivered secure healthcare and telemedicine products including Nonsulin, Elaaj, and NYE Health",
        "Built robust eCommerce and consumer apps with seamless payment integrations and offline sync"
      ],
      tags: ["iOS", "Swift", "React Native", "Leadership", "Healthcare", "eCommerce"]
    },
    {
      company: "Aplos Innovations",
      role: "Mobile App Developer",
      period: "Sep 2015 – Apr 2016",
      location: "United Kingdom",
      description: "Designed and built custom native and hybrid mobile applications with bespoke UI components and cross-device plugins.",
      highlights: [
        "Developed high-performance iOS and Android applications from scratch",
        "Implemented custom native UI animations and Apache Cordova plugins for device hardware bridging"
      ],
      tags: ["iOS", "Android", "Cordova", "Custom UI", "JavaScript"]
    }
  ];

  const projects = [
    {
      title: "Capital One Mobile Banking Platform",
      platform: "iOS (Swift / UIKit / SwiftUI)",
      company: "Capital One (Europe)",
      description: "Mission-critical banking application serving 6M+ customers across Europe. Owns core authentication, registration, card-linking flows, and the Keystone shared SDK infrastructure.",
      tags: ["Swift", "SwiftUI", "Objective-C", "Swift Testing", "Keystone SDK", "Security"],
      metrics: "6M+ Active Customers • 675+ SDK Commits • 15k+ Lines Legacy Code Modernised"
    },
    {
      title: "Careem Captain App",
      platform: "iOS (Swift / Combine / UIKit)",
      company: "Careem (An Uber Subsidiary)",
      description: "High-volume operational app for regional captains. Features real-time dispatch telemetry, resilient background refresh, and an integrated in-app Help Center with voice recording.",
      tags: ["Swift", "Combine", "Background Refresh", "Voice Recording", "APNs"],
      metrics: "High-Volume Ride-Hailing • Zero-Latency Alerts • Real-Time Telemetry"
    },
    {
      title: "P&G Pampers Rewards Platform",
      platform: "iOS & Android (Enterprise Mobile)",
      company: "Next Generation Innovations",
      description: "Large-scale loyalty and rewards platform for Procter & Gamble (P&G Pampers). Enabled millions of parents to scan codes, earn rewards, and redeem perks securely.",
      tags: ["Mobile Architecture", "REST APIs", "Analytics", "Security", "Push Notifications"],
      metrics: "Enterprise Scale • Hundreds of Thousands of Active Parents"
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
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-lg shadow-lg shadow-cyan-500/30">
              SIB
            </div>
            <span className="font-semibold text-lg tracking-tight">SHAHZAIB I. BHATTI</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm transition-all shadow-lg shadow-cyan-600/20"
          >
            Let's Talk
          </a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden"
        id="about"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950/0 to-slate-950/0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              variants={heroVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Senior Software Engineer | iOS | Swift | Mobile Architecture</span>
              </div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>United Kingdom</span>
              </div>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              SHAHZAIB I. BHATTI
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-cyan-300 mb-6">
              Senior Software Engineer & Mobile Architect
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-3xl">
              11+ years designing and delivering scalable mobile applications in Swift, SwiftUI, UIKit and Objective-C. Owns end-to-end identity, authentication and card-linking capabilities for a 6M+ customer mobile banking platform, with deep expertise across mobile architecture, SDK development, legacy modernisation, automated testing and CI/CD.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-slate-400">
              <a href="mailto:shahzaib.si@gmail.com" className="flex items-center space-x-2 hover:text-cyan-400 transition-colors bg-slate-900/80 px-3.5 py-2 rounded-lg border border-slate-800">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>shahzaib.si@gmail.com</span>
              </a>
              <span className="text-slate-700">|</span>
              <span className="flex items-center space-x-2 bg-slate-900/80 px-3.5 py-2 rounded-lg border border-slate-800 text-slate-300">
                <span>+44 7940-198774</span>
              </span>
              <span className="text-slate-700">|</span>
              <a href="https://linkedin.com/in/itsMeSIB" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-cyan-400 transition-colors bg-slate-900/80 px-3.5 py-2 rounded-lg border border-slate-800 text-slate-300">
                <Globe className="w-4 h-4 text-cyan-400" />
                <span>LinkedIn: itsMeSIB</span>
              </a>
              <span className="text-slate-700">|</span>
              <a href="https://github.com/itsMeSIB" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-cyan-400 transition-colors bg-slate-900/80 px-3.5 py-2 rounded-lg border border-slate-800 text-slate-300">
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>GitHub: itsMeSIB</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold flex items-center space-x-2 transition-all shadow-xl shadow-cyan-600/25"
              >
                <span>View Featured Work</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#experience"
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold flex items-center space-x-2 transition-all"
              >
                <Briefcase className="w-4 h-4 text-cyan-400" />
                <span>Career History</span>
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        id="experience"
        className="py-20 bg-slate-900/30 border-y border-slate-900"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Professional Experience</h2>
            <p className="text-slate-400">11+ years of engineering leadership, mobile architecture, and mission-grade software delivery.</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-8">
            {experience.map((exp, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 transition-all shadow-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-cyan-400 font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {exp.period}
                    </span>
                    <p className="text-xs text-slate-400 mt-1">{exp.location}</p>
                  </div>
                </div>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                  {exp.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                  {exp.tags.map((tag, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        id="skills"
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Technical Expertise</h2>
            <p className="text-slate-400">Core competencies in native mobile ecosystems, architecture patterns, SDK engineering, and AI-assisted workflows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((group, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4">
                  {group.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-4">{group.category}</h3>
                <ul className="space-y-2.5 flex-1">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        id="projects"
        className="py-20 bg-slate-900/30 border-y border-slate-900"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">High-Scale Featured Projects</h2>
            <p className="text-slate-400">Production systems serving millions of users across banking, ride-hailing, and enterprise platforms.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((proj, idx) => (
              <div key={idx} className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10">
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {proj.company}
                    </span>
                    <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-cyan-400 font-medium mb-4">{proj.platform}</p>
                  <p className="text-slate-300 text-sm mb-6 flex-1 leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="mb-6 pt-4 border-t border-slate-800/80">
                    <p className="text-xs font-semibold text-cyan-300">{proj.metrics}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Education & Awards Section */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Education & Recognition</h2>
            <p className="text-slate-400">Academic foundation and industry accolades.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {educationAwards.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4">
                  {idx === 0 ? <GraduationCap className="w-6 h-6" /> : idx === 1 ? <Cpu className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                </div>
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">{item.type}</span>
                <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        id="contact"
        className="py-20 bg-slate-900/40 border-t border-slate-900"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Let's Build Something Exceptional</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Whether you need a senior mobile engineer, an architect for your next app, or just want to connect—my inbox is always open.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="mailto:shahzaib.si@gmail.com"
              className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold flex items-center space-x-2 transition-all shadow-lg shadow-cyan-600/25"
            >
              <Send className="w-4 h-4" />
              <span>shahzaib.si@gmail.com</span>
            </a>
            <a
              href="https://github.com/itsMeSIB"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold flex items-center space-x-2 transition-all"
            >
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span>GitHub (itsMeSIB)</span>
            </a>
            <a
              href="https://linkedin.com/in/itsMeSIB"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold flex items-center space-x-2 transition-all"
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>LinkedIn (itsMeSIB)</span>
            </a>
          </div>
          <p className="text-xs text-slate-600">
            © 2026 SHAHZAIB I. BHATTI. All rights reserved. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </motion.section>
    </div>
  );
}
