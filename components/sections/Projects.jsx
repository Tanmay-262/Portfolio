"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ExternalLink,
  Search,
  X,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { projects, projectFilters, projectAccents } from "@/data/projects";

function ProjectPreview({ project, accent }) {
  if (project.image) {
    return (
      <div className="relative h-52 w-full bg-[#080D18] overflow-hidden border-b border-border/70">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D18]/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#080D18]/80 backdrop-blur-md text-foreground border border-border/80">
          Real Screenshot
        </span>
      </div>
    );
  }

  return (
    <div className="relative min-h-[13rem] w-full p-5 flex flex-col justify-between bg-[#080D18]/90 bg-noir-grid border-b border-border/70 overflow-hidden">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow}`} />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${accent.badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${accent.dot} animate-pulse`} />
          {project.status}
        </span>
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
          Architecture
        </span>
      </div>

      {project.previewPipeline && (
        <div className="relative z-10 grid grid-cols-2 gap-2 my-3">
          {project.previewPipeline.map((node) => (
            <div
              key={node.step + node.label}
              className="p-2.5 rounded-xl bg-[#111827]/85 border border-border/80 backdrop-blur-sm"
            >
              <span className={`text-[10px] font-mono font-bold ${accent.text}`}>
                {node.step}
              </span>
              <p className="text-xs font-semibold text-foreground truncate">
                {node.label}
              </p>
              <p className="text-[11px] font-mono text-muted-foreground truncate">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const accent = projectAccents[project.accent] || projectAccents.blue;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ y: -5 }}
      className={`group flex flex-col rounded-2xl glass-card overflow-hidden ${accent.borderHover}`}
    >
      <ProjectPreview project={project} accent={accent} />

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground leading-snug">
            {project.categoryLabel}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={`${project.title} GitHub`}
              >
                <GithubIcon size={18} />
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-cyan transition-colors"
                aria-label={`${project.title} Live Demo`}
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-ice transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {project.summary}
        </p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden mb-4"
            >
              <div className="p-3.5 rounded-xl bg-secondary/50 border border-border/80 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-cyan">
                  Key Features
                </p>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  {project.features.slice(0, 4).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${accent.dot}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-secondary/80 text-muted-foreground border border-border"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 5 && (
            <span className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-secondary/50 text-muted-foreground border border-border">
              +{project.tags.length - 5}
            </span>
          )}
        </div>

        <div className="pt-3.5 border-t border-border/70 flex items-center justify-between gap-2">
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {expanded ? (
              <>
                Hide Details <ChevronUp size={14} />
              </>
            ) : (
              <>
                Quick Details <ChevronDown size={14} />
              </>
            )}
          </button>

          <Link
            href={`/projects/${project.id}`}
            className={`inline-flex items-center gap-1 text-xs font-mono font-semibold ${accent.text} hover:underline`}
          >
            Case Study <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [showModal, setShowModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Show only top 3 projects on the main page to keep layout concise
  const displayedProjects = projects.slice(0, 3);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showModal]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return projects.filter((project) => {
      const matchesFilter =
        activeFilter === "All" || project.filterCategory === activeFilter;
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.categoryLabel.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const filterCounts = useMemo(() => {
    const counts = { All: projects.length };
    projectFilters.slice(1).forEach((cat) => {
      counts[cat] = projects.filter((p) => p.filterCategory === cat).length;
    });
    return counts;
  }, []);

  return (
    <>
      <section id="projects" className="py-10 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-cyan mb-2">
            02 // ENGINEERING SHOWCASE
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Selected AI products, explainable ML systems, and full-stack software. Open the full tray to filter and explore all {projects.length} projects.
          </p>
        </motion.div>

        {/* Top 3 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Show All Projects Tray Button */}
        {projects.length > 3 && (
          <motion.div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-6 py-3 glass-panel text-foreground font-medium rounded-full hover:border-cyan/50 transition-all cursor-pointer"
            >
              Show All Projects ({projects.length}) <ChevronDown size={18} />
            </button>
          </motion.div>
        )}
      </section>

      {/* All Projects Tray Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
              onClick={() => setShowModal(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-6xl max-h-[90vh] glass-panel rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex flex-col gap-4 p-6 border-b border-border bg-card/85 backdrop-blur-md sticky top-0 z-30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-widest text-cyan">
                      Full Archive ({projects.length} Projects)
                    </p>
                    <h2 className="text-2xl font-bold text-foreground">
                      All Projects
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-2 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    aria-label="Close projects tray"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Filter & Search inside Tray */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {projectFilters.map((filter) => {
                      const isActive = activeFilter === filter;
                      return (
                        <button
                          key={filter}
                          onClick={() => setActiveFilter(filter)}
                          className={`relative px-3 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                            isActive
                              ? "text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground bg-secondary/50"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="modalProjectFilter"
                              transition={{ type: "spring", stiffness: 320, damping: 28 }}
                              className="absolute inset-0 rounded-xl bg-primary"
                            />
                          )}
                          <span className="relative z-10 flex items-center gap-1">
                            {filter}
                            <span className="text-[10px] opacity-80">
                              ({filterCounts[filter] ?? 0})
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full lg:w-64">
                    <Search
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name or tech..."
                      className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-secondary/70 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-cyan"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                        aria-label="Clear search"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 overflow-y-auto">
                {filteredProjects.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {filteredProjects.map((project, index) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center flex flex-col items-center gap-3">
                    <Layers size={28} className="text-muted-foreground" />
                    <p className="text-base font-medium text-foreground">
                      No projects match &ldquo;{searchQuery || activeFilter}&rdquo;.
                    </p>
                    <button
                      onClick={() => {
                        setActiveFilter("All");
                        setSearchQuery("");
                      }}
                      className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-mono cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
