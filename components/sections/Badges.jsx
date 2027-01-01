"use client";

import { motion } from "framer-motion";
import { badges } from "@/data/badges";
import { ExternalLink, ShieldCheck } from "lucide-react";
import Image from "next/image";

export function Badges() {
  const duplicatedBadges = [...badges, ...badges];

  return (
    <section id="badges" className="py-10 md:py-16 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-xs font-mono uppercase tracking-widest text-cyan mb-2">
          05 // VERIFIED BADGES
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
          Verifiable Digital Badges
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Verified credentials and skill achievements from leading tech platforms. Click any badge to inspect the official verification record.
        </p>
      </motion.div>

      {/* Moving Badge Tray */}
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <motion.div
          className="flex gap-6 py-2"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 45,
            repeat: Infinity,
          }}
          style={{ width: "max-content" }}
        >
          {duplicatedBadges.map((badge, index) => (
            <div
              key={`${badge.id}-${index}`}
              style={{ "--glow-color": badge.glowColor }}
              className="w-72 md:w-80 shrink-0 flex flex-col group rounded-2xl glass-card overflow-hidden hover:border-cyan/50 transition-all duration-300"
            >
              {/* Top: Verification Seal + Badge Image */}
              <div className="relative p-5 flex flex-col items-center justify-center bg-[#080D18]/70 h-44 border-b border-border/70">
                <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-mono tracking-wider uppercase rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Verifiable
                </div>

                <div className="relative w-28 h-28 drop-shadow-[0_10px_15px_rgba(0,0,0,0.35)] group-hover:scale-110 transition-transform duration-500">
                  <Image
                    src={badge.badgeImage}
                    alt={badge.title}
                    fill
                    sizes="112px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-grow p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-primary/15 text-ice border border-primary/25">
                    {badge.issuer}
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground truncate">
                    via {badge.platform}
                  </span>
                </div>

                <h3 className="text-base font-bold text-foreground mb-1 leading-snug group-hover:text-ice transition-colors line-clamp-2">
                  {badge.title}
                </h3>

                <span className="text-xs font-mono text-muted-foreground mb-3">
                  Earned {badge.issueDate}
                </span>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {badge.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-secondary/80 text-muted-foreground border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                    <ShieldCheck size={13} className="text-emerald-400" />
                    Verified
                  </span>

                  {badge.verificationUrl !== "#" ? (
                    <a
                      href={badge.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground text-xs font-mono font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      Verify <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-muted-foreground px-2 py-0.5 bg-secondary rounded">
                      In-Platform
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
