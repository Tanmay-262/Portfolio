"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@/components/ui/icons";
import {
  Home,
  User,
  Briefcase,
  Code,
  Layers,
  FileText,
  Mail,
  Download,
  Menu,
  X,
  Award,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const navItems = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Projects", href: "#projects", icon: Briefcase },
  { name: "Experience", href: "#experience", icon: Layers },
  { name: "Skills", href: "#skills", icon: Code },
  { name: "Badges", href: "#badges", icon: ShieldCheck },
  { name: "Certifications", href: "#certifications", icon: Award },
  { name: "Blog", href: "#blog", icon: FileText },
  { name: "Contact", href: "#contact", icon: Mail },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openChatbot = () => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent("open-portfolio-chat"));
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-card/90 backdrop-blur-md border-b border-border z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs px-2 py-0.5 rounded bg-primary/15 text-primary border border-primary/30">
            TJ
          </span>
          <span className="font-bold text-base tracking-tight">{siteConfig.name}</span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-secondary rounded-md border border-border"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-card/65 backdrop-blur-2xl border-r border-border/80 transform transition-transform duration-300 ease-in-out md:translate-x-0 pt-16 md:pt-0 flex flex-col shadow-2xl",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 border-b border-border/70">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold tracking-tighter text-ice font-mono">
              TJ<span className="text-cyan">_</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/15 text-cyan border border-cyan/30">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              Online
            </span>
          </div>
          <p className="text-sm font-semibold text-foreground">{siteConfig.name}</p>
          <p className="text-xs font-mono text-muted-foreground mt-0.5">
            {siteConfig.title}
          </p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all"
              >
                <span className="flex items-center gap-3">
                  <Icon
                    size={16}
                    className="text-muted-foreground group-hover:text-primary transition-colors"
                  />
                  {item.name}
                </span>
                <span className="text-[10px] font-mono text-muted-foreground/50 group-hover:text-primary/80">
                  0{idx + 1}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border/70 flex flex-col gap-2.5">
          <button
            onClick={openChatbot}
            className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-cyan/10 text-cyan border border-cyan/30 rounded-lg transition-all text-sm font-medium hover:bg-cyan/20 cursor-pointer"
          >
            <Sparkles size={15} />
            Ask Journey AI
          </button>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex items-center justify-between w-full px-4 py-2 bg-secondary text-foreground rounded-lg transition-colors text-sm font-medium hover:bg-secondary/80 border border-border cursor-pointer"
            >
              <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
              {theme === "dark" ? <SunIcon size={16} /> : <MoonIcon size={16} />}
            </button>
          )}

          <a
            href={siteConfig.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg transition-colors text-sm font-semibold hover:bg-primary/90"
          >
            <Download size={16} />
            Resume
          </a>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
