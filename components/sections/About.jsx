"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";

export function About() {
  return (
    <section id="about" className="py-10 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
            01 // PROFILE
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
            About Me
          </h2>
          <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed text-base md:text-lg">
            <p>
              I am an AI &amp; Machine Learning engineer and B.Tech CSE undergraduate at{" "}
              <span className="text-foreground font-medium">IILM University</span> (CGPA: 7.68/10),
              focused on building agentic AI workflows, semantic retrieval systems, and full-stack products.
            </p>
            <p>
              Across three internships — at{" "}
              <span className="text-foreground font-medium">Kraftstack Technologies</span>,{" "}
              <span className="text-foreground font-medium">FlyrankAI</span>, and{" "}
              <span className="text-foreground font-medium">Edunet Foundation (IBM SkillsBuild)</span>{" "}
              — I have worked on system-level task automation agents, ranking/Precision@50 ML pipelines, and predictive modeling.
            </p>
            <p>
              Beyond engineering, I have led campus tech &amp; placement initiatives as{" "}
              <span className="text-foreground font-medium">ACM Treasurer</span>,{" "}
              <span className="text-foreground font-medium">SCOP Member</span>, and{" "}
              <span className="text-foreground font-medium">GDG Marketing &amp; Sponsorship Lead</span>.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {Object.entries(siteConfig.stats).map(([key, value], index) => (
            <motion.div
              key={key}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="p-6 rounded-2xl glass-card flex flex-col items-start justify-center gap-2 relative overflow-hidden group"
            >
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="text-[10px] font-mono text-muted-foreground/70 uppercase tracking-widest">
                0{index + 1} // METRIC
              </span>
              <h4 className="text-3xl md:text-4xl font-bold font-mono text-ice group-hover:text-cyan transition-colors">
                {value}
              </h4>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                {key.replace(/([A-Z])/g, " $1").trim()}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
