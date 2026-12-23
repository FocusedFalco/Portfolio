"use client";

import { motion } from "framer-motion";
import { Download, FileText, Briefcase, GraduationCap, Trophy, Award, Code, UserCheck } from "lucide-react";

export default function ResumeSection() {
  return (
    <section id="resume" className="bg-black py-24 md:py-32 px-4 md:px-6 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="bg-[#101010] rounded-2xl md:rounded-[2.5rem] p-8 sm:p-12 md:p-14 border border-white/5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-left">
            <span className="text-primary text-[10px] sm:text-xs tracking-widest uppercase block font-medium">
              OFFICIAL CURRICULUM VITAE
            </span>
            <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight flex items-center gap-3">
              <FileText className="w-6 h-6 text-primary" />
              Rakshit Raj — Resume &amp; Qualifications
            </h3>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              B.Tech student at <strong className="text-white font-semibold">IIT (ISM) Dhanbad</strong>. Product Management Intern at Sherlock Studio, 3rd Place Inter-IIT Product Competition, and Top 4 ProdBlitz-3 finalist.
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="w-full md:w-auto bg-primary text-black hover:bg-primary/90 font-medium text-sm uppercase py-4 px-8 rounded-full flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:scale-105"
            >
              <Download className="w-4 h-4" />
              <span>Download Official Resume (PDF)</span>
            </a>
          </div>
        </div>

        {/* Continuous Scrollable Resume Container */}
        <div className="bg-[#101010] rounded-2xl md:rounded-[2rem] border border-white/5 p-6 sm:p-10 md:p-12 shadow-2xl space-y-12 text-left">
          {/* 1. Experience & Projects */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="space-y-8"
          >
            <h4 className="text-xs text-primary font-mono uppercase tracking-widest flex items-center gap-2 font-medium">
              <Briefcase className="w-4 h-4 text-primary" />
              Experience &amp; Projects
            </h4>

            {/* Work Experience */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-white/5 pb-3">
                <div>
                  <h5 className="text-xl font-medium text-white">Sherlock Studio</h5>
                  <p className="text-xs text-primary font-medium">Product Management Intern (Remote)</p>
                </div>
                <span className="text-xs text-gray-500 font-mono">Jul 2025 – Sept 2025</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300 font-light list-disc pl-5 leading-relaxed">
                <li>
                  Benchmarked <strong>10+ horror RPGs</strong> and analyzed player expectations to identify product gaps, strengthening game differentiation through <strong>3 roadmap feature recommendations</strong>.
                </li>
                <li>
                  Evaluated pricing across <strong>20+ comparable Steam titles</strong> to define an India-focused launch strategy, enabling data-backed pricing decisions for market entry.
                </li>
                <li>
                  Coordinated daily stand-ups across a <strong>10-member cross-functional team</strong> of designers, developers, and sound artists to improve sprint alignment and milestone execution.
                </li>
              </ul>
            </div>

            {/* Resume Highlights Projects */}
            <div className="space-y-5 pt-2">
              <h5 className="text-lg font-medium text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-primary" />
                Key Featured Case Competitions
              </h5>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Zepto */}
                <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-primary font-mono uppercase font-semibold">
                      Zepto | Inter IIT Product Competition
                    </span>
                    <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 shrink-0">
                      3rd Place
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                    Diagnosed a 10% drop in Search-to-Add-to-Cart conversion (3.6–3.8 Cr/day leakage). Proposed <strong>ZeptoReserve</strong>, urgency cues, and fairness stock allocation to recover <strong>72–90 Cr monthly revenue</strong>.
                  </p>
                </div>

                {/* CareerPath AI */}
                <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-primary font-mono uppercase font-semibold">
                      CareerPath AI | ProdBlitz-3 Competition
                    </span>
                    <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 shrink-0">
                      Top 4 Rank
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                    Validated an AI career guidance platform identifying a <strong>$548B+ market opportunity</strong>. Designed GTM roadmap and monetization model targeting 50,000 users and $500K MRR.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. Education & Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="space-y-8 pt-10 border-t border-white/5"
          >
            <h4 className="text-xs text-primary font-mono uppercase tracking-widest flex items-center gap-2 font-medium">
              <GraduationCap className="w-4 h-4 text-primary" />
              Education &amp; Achievements
            </h4>

            {/* Academic Degree */}
            <div className="p-6 rounded-xl bg-black/40 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs text-primary uppercase tracking-widest font-mono font-medium">
                  INSTITUTION &amp; DEGREE
                </span>
                <h5 className="text-xl font-medium text-white">
                  Indian Institute of Technology (Indian School of Mines), Dhanbad
                </h5>
                <p className="text-xs sm:text-sm text-gray-300 font-light">
                  Bachelor of Technology in Mineral and Metallurgical Engineering
                </p>
              </div>
              <div className="text-left md:text-right shrink-0">
                <span className="text-2xl font-bold text-primary block">GPA: 9.10 / 10</span>
                <span className="text-xs text-gray-400 font-mono">Expected May 2028 | Dhanbad, Jharkhand</span>
              </div>
            </div>

            {/* National Competitions & Honors */}
            <div className="space-y-4">
              <h5 className="text-lg font-medium text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                National Competitions &amp; Achievements
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-2">
                  <span className="text-xs text-primary font-mono block">NATIONAL AWARD — 3RD PLACE</span>
                  <h6 className="text-base font-semibold text-white">The Product Sprints Competition</h6>
                  <p className="text-xs text-gray-300 font-light leading-relaxed">
                    Secured 3rd position out of 60+ submissions across 5 IITs in a national product case study challenge.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-2">
                  <span className="text-xs text-primary font-mono block">NATIONAL FINALIST — TOP 4 RANK</span>
                  <h6 className="text-base font-semibold text-white">ProdBlitz-3 Competition</h6>
                  <p className="text-xs text-gray-300 font-light leading-relaxed">
                    Ranked in Top 4 among 1,300+ participants in a flagship national product competition hosted by IIT (ISM) Dhanbad.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. Technical Skills & Tools */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="space-y-6 pt-10 border-t border-white/5"
          >
            <h4 className="text-xs text-primary font-mono uppercase tracking-widest flex items-center gap-2 font-medium">
              <Code className="w-4 h-4 text-primary" />
              Technical Skills &amp; Tools
            </h4>

            {/* Languages */}
            <div className="space-y-3">
              <span className="text-xs text-gray-400 font-mono uppercase tracking-widest block font-medium">
                PROGRAMMING LANGUAGES
              </span>
              <div className="flex flex-wrap gap-2">
                {["C", "SQL", "Python"].map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-black/60 border border-white/10 text-white text-xs sm:text-sm px-4 py-2 rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Software & Analytics Stack */}
            <div className="space-y-3">
              <span className="text-xs text-gray-400 font-mono uppercase tracking-widest block font-medium">
                SOFTWARE &amp; ANALYTICS STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  "Figma",
                  "Jira",
                  "Mixpanel",
                  "Notion",
                  "PowerBI",
                  "Tableau",
                  "Antigravity",
                  "Stitch",
                  "Excel",
                  "Slack",
                  "Whimsical",
                  "Canva",
                ].map((tool, idx) => (
                  <span
                    key={idx}
                    className="bg-black/60 border border-white/10 text-gray-300 text-xs sm:text-sm px-3.5 py-1.5 rounded-full font-light"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Core PM Competencies */}
            <div className="space-y-3">
              <span className="text-xs text-gray-400 font-mono uppercase tracking-widest block font-medium">
                CORE PRODUCT MANAGEMENT COMPETENCIES
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  "Product Discovery",
                  "Wireframing & Prototyping",
                  "Agile & Scrum Methodologies",
                  "Product Design",
                  "Data Analytics",
                  "Competitive Benchmarking",
                  "Market Research",
                  "Roadmap Development",
                  "PRD Writing",
                  "GTM Strategy",
                  "Product Lifecycle Management",
                ].map((comp, idx) => (
                  <span
                    key={idx}
                    className="bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm px-3.5 py-1.5 rounded-full font-medium"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 4. Positions of Responsibility */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="space-y-6 pt-10 border-t border-white/5"
          >
            <h4 className="text-xs text-primary font-mono uppercase tracking-widest flex items-center gap-2 font-medium">
              <UserCheck className="w-4 h-4 text-primary" />
              Positions of Responsibility
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <span className="text-xs text-primary font-mono block">DEPARTMENT LEADERSHIP</span>
                <h5 className="text-base font-semibold text-white">Student Internship Representative</h5>
                <p className="text-xs text-gray-400 font-light">
                  FMME Department for B.Tech 2024–2028 Batch at IIT (ISM) Dhanbad.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <span className="text-xs text-primary font-mono block">SOCIETY HEAD</span>
                <h5 className="text-base font-semibold text-white">Outreach Division Head</h5>
                <p className="text-xs text-gray-400 font-light">
                  METAFUMIN — Official Mineral and Metallurgical Society of IIT (ISM) Dhanbad.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <span className="text-xs text-primary font-mono block">CLUB EXECUTIVE</span>
                <h5 className="text-base font-semibold text-white">Vice President Education</h5>
                <p className="text-xs text-gray-400 font-light">
                  Mic. Drop — Official Public Speaking Club of IIT Dhanbad.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <span className="text-xs text-primary font-mono block">PRODUCT MANAGEMENT CLUB</span>
                <h5 className="text-base font-semibold text-white">Senior Associate</h5>
                <p className="text-xs text-gray-400 font-light">
                  Product Management Club of IIT (ISM) Dhanbad.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
