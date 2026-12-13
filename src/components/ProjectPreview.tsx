"use client";

import { useState } from "react";
import { OptimizedImage } from "@/components/OptimizedImage";
import { cleanMarkdownExcerpt, selectCardTags } from "@/lib/clean-markdown";
import { getReportedResult } from "@/lib/project-highlights";

interface PreviewProject {
  id: string;
  title: string;
  description: string;
  image_url?: string | null;
  tags: string[];
  category?: string;
}

export function ProjectPreview({ project, priority = false }: {
  project: PreviewProject;
  priority?: boolean;
}) {
  const src = project.image_url;
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = src && !src.includes("placeholder") && src !== failedSrc;
  return (
    <div className="project-preview relative grid aspect-video w-full place-items-center overflow-hidden rounded-xl border border-outline-variant/50 bg-surface-container-low">
      {showImage ? (
        <OptimizedImage
          src={src}
          alt={project.title}
          className="absolute inset-0 size-full object-cover object-center"
          priority={priority}
          sizes={priority ? "(max-width: 1023px) 100vw, 540px" : "(max-width: 767px) 100vw, 500px"}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <div className="bg-grid-pattern grid size-full place-content-center gap-2 px-5 text-center">
          <span className="font-code text-xs uppercase tracking-wider text-outline">
            {project.category || "Case study"}
          </span>
          <span className="line-clamp-2 font-display font-semibold">{project.title}</span>
        </div>
      )}
    </div>
  );
}

export function ProjectSummary({ project }: { project: PreviewProject }) {
  const result = getReportedResult(project);
  if (!result) {
    return (
      <p className="mt-2 line-clamp-3 text-body-md leading-relaxed text-on-surface-variant">
        {cleanMarkdownExcerpt(project.description, 190, project.title)}
      </p>
    );
  }
  return (
    <div className="mt-3 border-l-2 border-secondary/60 pl-3">
      <p className="mb-1 font-code text-[11px] uppercase tracking-wider text-secondary">Reported outcome</p>
      <p className="text-body-md leading-relaxed text-on-surface-variant">{result}</p>
    </div>
  );
}

export function ProjectTags({ project }: { project: PreviewProject }) {
  const { visibleTags } = selectCardTags(
    project.tags.filter((tag) => tag.toLowerCase() !== project.category?.toLowerCase()), 2
  );
  return visibleTags.length ? (
    <span className="block min-w-0 break-words font-code text-xs text-on-surface-variant">
      {visibleTags.join(" · ")}
    </span>
  ) : null;
}
