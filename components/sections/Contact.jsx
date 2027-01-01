"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { Mail, Send, CheckCircle2, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, success
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");

  const buildMailtoUrl = () => {
    const subject = `Portfolio Inquiry from ${formData.name || "Visitor"}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = buildMailtoUrl();
    setLastMailtoUrl(mailtoUrl);
    setStatus("success");
    window.location.href = mailtoUrl;
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 8000);
  };

  return (
    <section id="contact" className="py-10 md:py-16 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
        {/* Left Side: Text and Socials */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-cyan">
            08 // CONTACT
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Let&apos;s Work Together
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
            I&apos;m currently looking for new opportunities, AI/ML engineering roles, and exciting projects. Send a message below to open your mail client directly!
          </p>

          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 text-lg font-medium text-foreground hover:text-cyan transition-colors mt-2 w-fit"
          >
            <Mail size={20} className="text-cyan" />
            {siteConfig.email}
          </a>

          <div className="flex items-center gap-4 mt-4">
            {siteConfig.social.github && (
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-3 bg-secondary/60 rounded-full border border-border hover:border-cyan/50"
                aria-label="GitHub"
              >
                <GithubIcon size={22} />
              </a>
            )}
            {siteConfig.social.linkedin && (
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-3 bg-secondary/60 rounded-full border border-border hover:border-cyan/50"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={22} />
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Side: Direct-to-Mail Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 p-8 rounded-3xl glass-panel"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-muted-foreground ml-1">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className="px-4 py-3 rounded-xl bg-background/80 border border-border focus:outline-none focus:ring-2 focus:ring-cyan/50 transition-all text-foreground"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-muted-foreground ml-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
                className="px-4 py-3 rounded-xl bg-background/80 border border-border focus:outline-none focus:ring-2 focus:ring-cyan/50 transition-all text-foreground"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-muted-foreground ml-1">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can I help you?"
                className="px-4 py-3 rounded-xl bg-background/80 border border-border focus:outline-none focus:ring-2 focus:ring-cyan/50 transition-all text-foreground resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 flex items-center justify-center gap-2 w-full px-6 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all cursor-pointer"
            >
              {status === "success" ? (
                <>
                  <CheckCircle2 size={20} /> Opening Mail App...
                </>
              ) : (
                <>
                  <Send size={20} /> Send via Email
                </>
              )}
            </button>

            {status === "success" && lastMailtoUrl && (
              <p className="text-xs font-mono text-center text-muted-foreground mt-1">
                Mail client didn&apos;t open?{" "}
                <a
                  href={lastMailtoUrl}
                  className="text-cyan hover:underline inline-flex items-center gap-1"
                >
                  Click here to compose <ExternalLink size={11} />
                </a>
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
