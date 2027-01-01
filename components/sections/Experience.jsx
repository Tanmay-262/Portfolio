"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/experience";

const typeBadgeStyles = {
  experience: "text-cyan bg-primary/15 border-border",
  education: "text-ice bg-secondary border-border",
  leadership: "text-bright bg-primary/10 border-primary/30",
  achievement: "text-cyan bg-cyan/10 border-cyan/30",
};

export function Experience() {
  return (
    <section id="experience" className="py-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
          03 // TIMELINE
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
          Experience, Education &amp; Leadership
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          My internships in AI/ML, academic foundation in Computer Science, and leadership roles across campus tech communities.
        </p>
      </motion.div>

      <div className="relative border-l border-border ml-3 md:ml-0 md:pl-0">
        <div className="flex flex-col gap-10">
          {experience.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative pl-8 md:pl-10"
            >
              {/* Animated Timeline marker */}
              <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan ring-4 ring-background shadow-[0_0_10px_rgba(56,189,248,0.8)]" />

              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="p-6 rounded-2xl glass-card"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold text-foreground">
                      {item.title}
                    </h3>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                        typeBadgeStyles[item.type] || typeBadgeStyles.experience
                      }`}
                    >
                      {item.type}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-medium text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full w-fit">
                    {item.date}
                  </span>
                </div>

                <h4 className="text-base font-medium text-ice mb-3">
                  {item.company}
                </h4>

                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
