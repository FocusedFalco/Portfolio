"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import WordsPullUpMultiStyle, { MultiStyleSegment } from "./WordsPullUpMultiStyle";

interface VibecodedProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  domainLabel: string;
  tags: string[];
  preview: React.ReactNode;
}

const vibecodedProjects: VibecodedProject[] = [
  {
    id: "echo",
    title: "Echo",
    subtitle: "India Crowd Map & 7-Day Forecast",
    description:
      "A crowd-forecasting web app that lets travelers check today's peak crowd score and the next 7 days across India. When a destination hits 75 or above, Echo flags the spike so you can pick a quieter match.",
    url: "https://echo-nu-rouge-41.vercel.app/",
    domainLabel: "echo-nu-rouge-41.vercel.app",
    tags: ["7-Day Forecast", "Crowd Scoring", "Travel Planning"],
    preview: (
      <div className="rounded-xl bg-[#0e0e0e] border border-white/10 p-5 space-y-4 overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-bold tracking-[0.2em] text-[#f4f4f0] uppercase">
            ECHO
          </span>
          <span className="text-[10px] font-mono text-[#ff4d12] uppercase tracking-wider">
            Right now in India
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-xs">
          {[
            { city: "Manali", now: "66", peak: "100", high: true },
            { city: "Agra", now: "45", peak: "78", high: true },
            { city: "Jaipur", now: "45", peak: "73", high: false },
            { city: "Goa", now: "48", peak: "71", high: false },
          ].map((row) => (
            <div
              key={row.city}
              className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0 last:pb-0"
            >
              <span className="text-[#f4f4f0]/90 font-sans font-medium">
                {row.city}
              </span>
              <span className="tabular-nums text-gray-400">
                {row.now} <span className="mx-1 text-gray-600">→</span>
                <span className={row.high ? "text-[#ff4d12] font-semibold" : "text-[#f4f4f0]"}>
                  {row.peak}
                </span>
              </span>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-gray-500 pt-1">
          Now → Day +X · Peaks ≥ 75 flagged in orange
        </p>
      </div>
    ),
  },
  {
    id: "contentpulse",
    title: "ContentPulse",
    subtitle: "Editorial Intelligence & Performance Analytics",
    description:
      "Unifies Web (GA4), YouTube, Substack, and Search Console into one reasoning engine. Uses Gemini 1.5 Flash for zero-manual taxonomy tagging and SQL percentile scoring to output CONTINUE, STOP, and CREATE directives.",
    url: "https://contentpulse-rho.vercel.app/",
    domainLabel: "contentpulse-rho.vercel.app",
    tags: ["Gemini 1.5 Flash", "Omnichannel Analytics", "PERCENT_RANK Scoring"],
    preview: (
      <div className="rounded-xl bg-[#050505] border border-white/10 p-5 space-y-4 overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff2a4b]" />
            <span className="text-xs font-bold tracking-[0.16em] text-white uppercase">
              CONTENTPULSE
            </span>
          </div>
          <span className="text-[10px] font-mono text-gray-500 uppercase">
            &lt; 1.5s sync
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/15">
            CONTINUE
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#ff2a4b]/15 text-[#ff5c74] border border-[#ff2a4b]/30">
            STOP
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
            CREATE
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-[11px]">
          {[
            { topic: "AI Engineering & Models", score: 94, bar: "w-[94%]", accent: true },
            { topic: "Full-Stack Architecture", score: 78, bar: "w-[78%]", accent: false },
            { topic: "Gaming & Tech Hardware", score: 56, bar: "w-[56%]", accent: false },
            { topic: "Generic SaaS Marketing", score: 22, bar: "w-[22%]", accent: false },
          ].map((item) => (
            <div key={item.topic} className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-300 truncate">{item.topic}</span>
                <span className={item.accent ? "text-[#ff5c74] shrink-0" : "text-gray-400 shrink-0"}>
                  {item.score}/100
                </span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${item.bar} ${
                    item.accent ? "bg-[#ff2a4b]" : "bg-white/30"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function VibecodedProjectsSection() {
  const headerSegments: MultiStyleSegment[] = [
    { text: "Vibecoded Products & Live Builds.", className: "text-[#E1E0CC]" },
    {
      text: "Working web apps shipped from zero to production.",
      className: "text-gray-500 mt-1 sm:mt-2",
    },
  ];

  return (
    <section
      id="builds"
      className="bg-black py-16 md:py-24 px-4 md:px-6 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <span className="text-primary text-[10px] sm:text-xs tracking-widest uppercase mb-4 flex items-center justify-center gap-2 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VIBECODED PROJECTS ({vibecodedProjects.length} LIVE APPS)</span>
          </span>
          <WordsPullUpMultiStyle
            segments={headerSegments}
            containerClassName="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight"
          />
        </div>

        {/* Two-Column Grid of Live Builds */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {vibecodedProjects.map((project, idx) => (
            <motion.a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="bg-[#101010] rounded-2xl md:rounded-[1.8rem] p-6 sm:p-8 border border-white/5 hover:border-primary/40 flex flex-col justify-between gap-6 transition-all duration-300 group shadow-xl hover:-translate-y-1"
            >
              <div className="space-y-6">
                {/* Top Label + Live Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-primary uppercase tracking-widest font-medium">
                    00{idx + 1} {"// LIVE BUILD"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    Live on Vercel
                  </span>
                </div>

                {/* App Visual Preview */}
                {project.preview}

                {/* Title, Subtitle & Description */}
                <div className="space-y-2.5">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-medium text-white group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-primary/80 font-light mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Feature Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] text-gray-300 bg-black/50 border border-white/10 px-3 py-1 rounded-full font-light"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="flex items-center justify-between pt-5 border-t border-white/5">
                <span className="text-xs font-mono text-gray-500 truncate pr-4">
                  {project.domainLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-primary font-medium shrink-0 group-hover:gap-2.5 transition-all duration-300">
                  <span>Open Live App</span>
                  <ArrowUpRight className="w-4 h-4 text-primary" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
