"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { ArrowRight, Briefcase, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import Link from "next/link";

const titles = [
  "AI & ML Engineer",
  "LLM & Agent Developer",
  "Full-Stack Builder",
];

const TypewriterText = () => {
  const [displayText, setDisplayText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let typingSpeed = isDeleting ? 40 : 90;

    if (!isDeleting && displayText === currentTitle) {
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        currentTitle.substring(0, displayText.length + (isDeleting ? -1 : 1))
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <span className="inline-block min-w-[20px]">
      {displayText}
      <span className="animate-pulse border-r-2 border-primary ml-[2px]" />
    </span>
  );
};

export function Hero() {
  const openChatbot = () => {
    window.dispatchEvent(new CustomEvent("open-portfolio-chat"));
  };

  return (
    <section id="home" className="min-h-[78vh] flex flex-col justify-center py-8 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Text Content */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.03 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
            <span className="text-xs font-mono uppercase tracking-wider text-cyan">
              Available for Jobs &amp; Internships
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-sm font-mono uppercase tracking-widest text-cyan mb-2">
              00 // INTRODUCTION
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-4">
              {siteConfig.name}
              <span className="text-bright">.</span>
            </h1>
            <h3 className="text-2xl md:text-3xl font-semibold text-ice h-9 md:h-11 font-mono">
              <TypewriterText />
            </h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3.5 mt-2"
          >
            <Link
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              View My Work <ArrowRight size={18} />
            </Link>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 bg-secondary hover:bg-secondary/80 text-ice font-semibold rounded-lg border border-border hover:border-ice/50 transition-all"
            >
              <Briefcase size={18} /> Hire Me
            </a>

            <button
              onClick={openChatbot}
              className="flex items-center gap-2 px-5 py-3 bg-card hover:bg-secondary text-foreground font-medium rounded-lg border border-border hover:border-cyan/50 transition-all cursor-pointer"
            >
              <Sparkles size={17} className="text-cyan" /> Ask My AI
            </button>

            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 bg-secondary/70 text-foreground font-medium rounded-lg hover:bg-secondary border border-border transition-all"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-mono text-muted-foreground mt-6"
          >
            <span className="text-cyan">[</span>
            <span>langgraph-agents</span>
            <span className="text-bright">&bull;</span>
            <span>semantic-rag</span>
            <span className="text-bright">&bull;</span>
            <span>full-stack-ai</span>
            <span className="text-cyan">]</span>
          </motion.div>
        </div>

        {/* Graphic Area: Photo + Terminal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-4 flex flex-col items-center justify-center order-first lg:order-none mb-12 lg:mb-0 relative lg:-mt-12"
        >
          {/* Emerald & Amber Glow behind shoulder */}
          <div className="absolute top-[40%] left-[60%] -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-80 md:h-80 bg-primary/25 rounded-full blur-[90px] z-[-1] animate-pulse" />

          {/* Profile Photo */}
          <div className="relative z-0 w-full max-w-[260px] md:max-w-[320px] flex justify-center -mb-6 pointer-events-none">
            <img
              src="/profile.png"
              alt={siteConfig.name}
              className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            />
          </div>

          {/* Glassmorphic Floating Terminal Box */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.02 }}
            className="w-full max-w-sm rounded-2xl glass-panel overflow-hidden font-mono text-xs md:text-sm relative z-20"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/70 bg-secondary/45">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-cyan/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-bright/80" />
              </div>
              <span className="text-[11px] text-muted-foreground">whoami.sh</span>
            </div>
            <div className="p-4 flex flex-col gap-2 text-muted-foreground">
              <p>
                <span className="text-cyan">$</span> whoami
              </p>
              <p className="text-foreground font-medium">{siteConfig.name}</p>
              <p>
                <span className="text-cyan">$</span> focus
              </p>
              <p className="text-foreground">LLMs, Agents, RAG &amp; ML</p>
              <p>
                <span className="text-cyan">$</span> latest_role
              </p>
              <p className="text-ice flex items-center gap-1.5">
                AI ML R&amp;D Intern @ Kraftstack
                <span className="inline-block w-1.5 h-3.5 bg-cyan animate-pulse" />
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
