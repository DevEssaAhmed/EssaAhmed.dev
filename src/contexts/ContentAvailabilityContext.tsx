"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { isPublicTravelHighlight } from "@/data/travelVisibility";
import {
  DEFAULT_CONTENT_AVAILABILITY_COUNTS,
  type AvailabilityCounts,
} from "@/lib/profile-defaults";

export interface ContentAvailability {
  hasProjects: boolean;
  hasArticles: boolean;
  hasTravel: boolean;
  projectsCount: number;
  articlesCount: number;
  travelCount: number;
  loading: boolean;
  refreshAvailability: () => Promise<void>;
}

const defaultAvailability: ContentAvailability = {
  hasProjects: true,
  hasArticles: true,
  hasTravel: false,
  projectsCount: DEFAULT_CONTENT_AVAILABILITY_COUNTS.projectsCount,
  articlesCount: DEFAULT_CONTENT_AVAILABILITY_COUNTS.articlesCount,
  travelCount: DEFAULT_CONTENT_AVAILABILITY_COUNTS.travelCount,
  loading: true,
  refreshAvailability: async () => {},
};

const ContentAvailabilityContext =
  createContext<ContentAvailability>(defaultAvailability);

interface ContentAvailabilityProviderProps {
  children: React.ReactNode;
  initialAvailability?: AvailabilityCounts;
}

export function ContentAvailabilityProvider({
  children,
  initialAvailability,
}: ContentAvailabilityProviderProps) {
  const hasInitial = initialAvailability !== undefined;
  const [counts, setCounts] = useState<AvailabilityCounts>(() =>
    initialAvailability ?? DEFAULT_CONTENT_AVAILABILITY_COUNTS
  );
  const [loading, setLoading] = useState(!hasInitial);

  const refreshAvailability = useCallback(async () => {
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const [projectsRes, blogsRes, travelRes] = await Promise.all([
        supabase.from("projects").select("id", { count: "exact", head: true }),
        supabase
          .from("blog_posts")
          .select("id", { count: "exact", head: true })
          .eq("published", true)
          .eq("unlisted", false),
        supabase
          .from("travel_highlights")
          .select(
            "city_name,country_name,lat,lng,cover_image_url,story_slides,is_published"
          )
          .eq("is_published", true),
      ]);

      setCounts((prev) => ({
        projectsCount: projectsRes.error
          ? prev.projectsCount
          : projectsRes.count ?? 0,
        articlesCount: blogsRes.error
          ? prev.articlesCount
          : blogsRes.count ?? 0,
        travelCount: travelRes.error
          ? prev.travelCount
          : (travelRes.data ?? []).filter(isPublicTravelHighlight).length,
      }));
    } catch {
      // Keep current counts on transient network error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasInitial) {
      refreshAvailability();
    }
  }, [hasInitial, refreshAvailability]);

  const value: ContentAvailability = {
    hasProjects: counts.projectsCount > 0,
    hasArticles: counts.articlesCount > 0,
    hasTravel: counts.travelCount > 0,
    projectsCount: counts.projectsCount,
    articlesCount: counts.articlesCount,
    travelCount: counts.travelCount,
    loading,
    refreshAvailability,
  };

  return (
    <ContentAvailabilityContext.Provider value={value}>
      {children}
    </ContentAvailabilityContext.Provider>
  );
}

export function useContentAvailability() {
  return useContext(ContentAvailabilityContext);
}
