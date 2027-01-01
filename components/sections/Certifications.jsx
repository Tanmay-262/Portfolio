"use client";

import { motion } from "framer-motion";
import { certifications } from "@/data/certifications";
import { Award, ExternalLink } from "lucide-react";

export function Certifications() {
  const duplicatedCerts = [...certifications, ...certifications];

  return (
    <section id="certifications" className="py-10 md:py-16 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-xs font-mono uppercase tracking-widest text-cyan mb-2">
          06 // CREDENTIALS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
          Certifications
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Verified credentials in Generative AI, Data Analytics, Systems Programming, and Cybersecurity.
        </p>
      </motion.div>

      {/* Moving Certifications Tray */}
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <motion.div
          className="flex gap-6 py-2"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            ease: "linear",
            duration: 42,
            repeat: Infinity,
          }}
          style={{ width: "max-content" }}
        >
          {duplicatedCerts.map((cert, index) => {
            const hasLink = cert.link && cert.link !== "#";
            const Wrapper = hasLink ? "a" : "div";
            const linkProps = hasLink
              ? { href: cert.link, target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <Wrapper
                key={`${cert.id}-${index}`}
                {...linkProps}
                className={`w-72 md:w-80 shrink-0 group flex items-start gap-4 p-5 rounded-2xl glass-card relative ${
                  hasLink ? "cursor-pointer hover:border-cyan/50" : "cursor-default"
                }`}
              >
                <div className="mt-0.5 p-2.5 rounded-xl bg-primary/15 text-cyan border border-border group-hover:scale-105 transition-transform shrink-0">
                  <Award size={22} />
                </div>
                <div className="flex-1 pr-5 min-w-0">
                  <h3 className="font-semibold text-foreground mb-1 leading-snug group-hover:text-ice transition-colors line-clamp-2">
                    {cert.name}
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground truncate">
                    {cert.issuer}
                  </p>
                </div>
                {hasLink && (
                  <ExternalLink
                    size={15}
                    className="absolute right-4 top-5 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-cyan transition-all"
                  />
                )}
              </Wrapper>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
