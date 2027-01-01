"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="py-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
          04 // STACK
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
          Skills &amp; Technologies
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Tools, frameworks, and architectures I use across LLMs, semantic retrieval, backend systems, and full-stack development.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skillGroup, index) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="p-6 rounded-2xl glass-card"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">
                {skillGroup.category}
              </h3>
              <span className="text-xs font-mono text-cyan">
                0{index + 1}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ scale: 1.06, y: -2 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="px-3 py-1.5 text-xs md:text-sm font-mono font-medium rounded-lg bg-secondary/80 text-foreground border border-border hover:border-cyan/60 hover:text-cyan transition-colors cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
