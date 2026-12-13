import { projectCardOrder } from "@/lib/project-highlights";
import Index from "./Index";
import { getSupabaseServer } from "@/lib/supabase-server";
import { buildPageMetadata } from "@/lib/metadata";
import { getPublicSiteShellData } from "@/lib/site-data";

export const revalidate = 120;

export const metadata = buildPageMetadata({
  title: "Essa Ahmed",
  description:
    "Explore workflow automation, supply chain S&OP demand planning, and executive decision analytics case studies by Essa Ahmed.",
  path: "/",
});

export default async function Page() {
  const supabase = getSupabaseServer();

  // Keep the primary project query independent of optional relationship
  // embedding. Tags already live on projects.tags in the current database.
  const [
    { profile },
    { data: projectsData, error: projectsError },
    { data: categoriesData, error: categoriesError },
    { data: articlesData, error: articlesError },
  ] = await Promise.all([
    getPublicSiteShellData(),
    supabase
      .from("projects")
      .select(
        "id,title,description,image_url,featured,views,likes,comments,demo_url,github_url,created_at,tags,category_id"
      )
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(6),
    supabase.from("categories").select("id,name").order("name"),
    supabase
      .from("blog_posts")
      .select(
        "id,slug,title,excerpt,created_at,reading_time,is_external,external_url,platform,video_type,video_url"
      )
      .eq("published", true)
      .eq("unlisted", false)
      .order("created_at", { ascending: false })
      .limit(3),
  ]);

  if (projectsError) {
    console.error("[home] Failed to load projects from Supabase", {
      code: projectsError.code,
      message: projectsError.message,
      hint: projectsError.hint,
    });
  }
  if (categoriesError) {
    console.warn("[home] Failed to load project categories", {
      code: categoriesError.code,
      message: categoriesError.message,
    });
  }
  if (articlesError) {
    console.warn("[home] Failed to load articles", {
      code: articlesError.code,
      message: articlesError.message,
    });
  }

  const categoryNames = new Map(
    (categoriesData ?? []).map((category) => [category.id, category.name])
  );

  const formattedProjects = (projectsData ?? [])
    .slice()
    .sort((a, b) => projectCardOrder(a) - projectCardOrder(b))
    .map((project) => ({
      ...project,
      category:
        categoryNames.get(project.category_id ?? "") ?? "Uncategorized",
      tags: Array.isArray(project.tags) ? project.tags : [],
    }));

  const formattedCategories = (categoriesData ?? []).map((category) => category.name);

  return (
    <Index
      profile={profile}
      initialProjects={formattedProjects}
      initialProjectCategories={formattedCategories}
      initialArticles={articlesData ?? []}
    />
  );
}
