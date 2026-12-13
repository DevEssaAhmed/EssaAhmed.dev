"use client";

import type { PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectPreview, ProjectSummary, ProjectTags } from "@/components/ProjectPreview";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  tags: string[];
  featured: boolean;
  demo_url?: string;
  github_url?: string;
  category?: string;
  categories?: {
    name: string;
  };
}

interface FeaturedWorkProps {
  initialProjects?: Project[];
  initialCategories?: string[];
}

function getCategoryName(project: Project): string | undefined {
  return (
    (project.category && project.category !== "Uncategorized"
      ? project.category
      : undefined) || project.categories?.name
  );
}

export default function FeaturedWork({ initialProjects = [] }: FeaturedWorkProps) {
  const displayedProjects = initialProjects.slice(0, 4);

  if (displayedProjects.length === 0) {
    return null;
  }

  return (
    <section className="home-section" id="projects">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 border-b border-outline-variant/30 mb-10 gap-4">
        <div>
          <span className="font-code text-xs uppercase tracking-[0.14em] text-outline block mb-2">
            01 / SELECTED WORK
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-on-surface tracking-tight">
            Selected Projects
          </h2>
          <p className="text-on-surface-variant font-body-md text-body-md mt-1.5">
            Case studies across workflow automation, supply chain demand planning, and analytics.
          </p>
        </div>
        <Link
          className="text-primary text-label-md font-label-md flex items-center gap-1.5 hover:underline shrink-0 font-semibold rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          href="/projects"
        >
          <span>View all projects</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Equal 2x2 Grid of Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayedProjects.map((project, index) => {
          const categoryName = getCategoryName(project);
          const indexLabel = String(index + 1).padStart(2, "0");
          const handleCardPointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
            const rect = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
          };

          return (
            <ScrollReveal key={project.id} delay={(index % 2) * 0.065} className="h-full">
              <Link
                href={`/projects/${project.id}`}
                onPointerMove={handleCardPointerMove}
                className="relative overflow-hidden h-full rounded-2xl card-elevated card-interactive border p-4 sm:p-6 flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 spotlight-surface"
                />
                <div className="relative z-10">
                  <div className="mb-5"><ProjectPreview project={project} /></div>
                  <div className="flex items-center gap-2 mb-2 text-[11px] font-code">
                    <span className="text-outline font-medium">{indexLabel}</span>
                    {categoryName && (
                      <>
                        <span className="text-outline-variant" aria-hidden="true">
                          ·
                        </span>
                        <span className="uppercase tracking-wider text-primary font-medium">
                          {categoryName}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-headline-sm font-display font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ProjectSummary project={project} />
                </div>
                <div className="relative z-10 pt-5 mt-5 border-t border-outline-variant/30 flex flex-col items-start sm:flex-row sm:items-center justify-between gap-3">
                  <ProjectTags project={project} />
                  <span className="text-xs font-semibold text-on-surface group-hover:text-primary shrink-0 inline-flex items-center gap-1 sm:ml-auto whitespace-nowrap transition-colors">
                    <span>Case study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
