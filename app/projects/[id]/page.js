import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Clock,
  Cpu,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { projects, projectAccents } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { id } = await params;
  const currentIndex = projects.findIndex((p) => p.id === id);
  if (currentIndex === -1) notFound();

  const project = projects[currentIndex];
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];
  const accent = projectAccents[project.accent] || projectAccents.blue;

  return (
    <div className="py-6 md:py-10 space-y-10">
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        <span className={`inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full border ${accent.badge}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
          {project.status}
        </span>
      </div>

      {/* Hero Header */}
      <header className="p-7 md:p-10 rounded-3xl glass-panel relative overflow-hidden">
        <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow}`} />
        <div className="relative z-10 space-y-5">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan">
            {project.categoryLabel}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                <GithubIcon size={17} /> View Repository
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-secondary border border-border text-ice font-semibold text-sm hover:border-cyan/50 transition-colors"
              >
                Live Demo <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Visual Preview: Real Screenshot or Architecture Pipeline */}
      {project.image ? (
        <div className="relative w-full h-72 md:h-[420px] rounded-3xl overflow-hidden glass-panel">
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        project.previewPipeline && (
          <section className="p-6 md:p-8 rounded-3xl glass-panel space-y-5">
            <div className="flex items-center gap-2">
              <Cpu size={18} className="text-cyan" />
              <h2 className="text-sm font-mono uppercase tracking-widest text-foreground">
                System Architecture Flow
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.previewPipeline.map((node) => (
                <div
                  key={node.step + node.label}
                  className="p-4 rounded-2xl bg-secondary/65 border border-border flex flex-col gap-1.5"
                >
                  <span className={`text-xs font-mono font-bold ${accent.text}`}>
                    STEP {node.step}
                  </span>
                  <h3 className="text-base font-bold text-foreground">
                    {node.label}
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )
      )}

      {/* Overview & Key Features */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-7 p-7 rounded-3xl glass-card space-y-5">
          <h2 className="text-2xl font-bold text-foreground">
            Overview &amp; Engineering Focus
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {project.summary}
          </p>
          {project.architectureNote && (
            <div className="p-4 rounded-2xl bg-secondary/60 border border-border text-sm text-foreground/90 leading-relaxed">
              {project.architectureNote}
            </div>
          )}

          {project.plannedCapabilities && (
            <div className="pt-2 space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-cyan flex items-center gap-2">
                <Clock size={15} /> Planned / Evolving Capabilities
              </h3>
              <ul className="space-y-2">
                {project.plannedCapabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan mt-2 shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="lg:col-span-5 p-7 rounded-3xl glass-card space-y-6">
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">
              Key Features
            </h2>
            <ul className="space-y-2.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <CheckCircle2
                    size={16}
                    className={`${accent.text} mt-0.5 shrink-0`}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-border/70">
            <h3 className="text-sm font-mono uppercase tracking-wider text-foreground mb-3">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-mono rounded-lg bg-secondary/80 text-foreground border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Previous / Next Project Navigation */}
      <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
        <Link
          href={`/projects/${prevProject.id}`}
          className="p-5 rounded-2xl glass-card flex items-center justify-between gap-4 group"
        >
          <div className="flex items-center gap-3">
            <ArrowLeft
              size={18}
              className="text-muted-foreground group-hover:text-cyan transition-colors"
            />
            <div>
              <p className="text-[11px] font-mono uppercase text-muted-foreground">
                Previous Project
              </p>
              <p className="text-base font-bold text-foreground group-hover:text-ice transition-colors">
                {prevProject.title}
              </p>
            </div>
          </div>
        </Link>

        <Link
          href={`/projects/${nextProject.id}`}
          className="p-5 rounded-2xl glass-card flex items-center justify-end gap-4 group text-right"
        >
          <div className="flex items-center gap-3">
            <div>
              <p className="text-[11px] font-mono uppercase text-muted-foreground">
                Next Project
              </p>
              <p className="text-base font-bold text-foreground group-hover:text-ice transition-colors">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight
              size={18}
              className="text-muted-foreground group-hover:text-cyan transition-colors"
            />
          </div>
        </Link>
      </nav>
    </div>
  );
}
