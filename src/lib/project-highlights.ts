// Keep editorial summaries tied to statements in the published case studies.
// If the source text changes, fall back to the ordinary CMS excerpt.
const highlights: Record<string, { source: string; result: string }> = {
  "e51f2539-7631-435e-8f77-d560c5d7fc66": {
    source: "identify a spike in vendor defects in seconds rather than hours",
    result: "Quality managers could spot spikes in supplier defects in seconds, down from hours of spreadsheet checks.",
  },
  "0c806cae-9ceb-4249-90b6-332353ef771c": {
    source: "daily production against targets",
    result: "Managers could see which stitching lines fell behind daily production targets across AGI Denim units.",
  },
  "d17bf217-6beb-4b4b-8f52-7444d58c453a": {
    source: "Reduced analysis time by replacing manual compilation",
    result: "Replacing manual Excel compilation shortened analysis time and revealed which defects accounted for most rejections.",
  },
  "315cf60d-63e1-4473-873c-c5ca6a12cc29": {
    source: "Reduced report preparation from hours to instant updates",
    result: "Department leads could check overtime costs instantly after data updates, replacing hours of report preparation.",
  },
};

export function getReportedResult(project: { id: string; description?: string | null }) {
  const highlight = highlights[project.id];
  return highlight && project.description?.includes(highlight.source)
    ? highlight.result
    : undefined;
}

// Preserve featured status and recency within each group. The vendor review
// currently has two copies of the same title slide in its gallery.
export function projectCardOrder(project: { featured?: boolean | null; image_url?: string | null }) {
  const coverOnly = project.image_url?.includes("4W_Vendor_Defect_Analysis.jpg");
  return (project.featured ? 0 : 2) + (coverOnly ? 1 : 0);
}
