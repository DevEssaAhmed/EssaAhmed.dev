import assert from "node:assert/strict";
import test from "node:test";
import { getReportedResult, projectCardOrder } from "../../src/lib/project-highlights.ts";

test("outcomes only appear for the matching project and supporting text", () => {
  const project = {
    id: "e51f2539-7631-435e-8f77-d560c5d7fc66",
    description: "Managers can identify a spike in vendor defects in seconds rather than hours.",
  };
  assert.match(getReportedResult(project), /seconds/);
  assert.equal(getReportedResult({ ...project, description: "Updated analysis" }), undefined);
  assert.equal(getReportedResult({ ...project, id: "different" }), undefined);
  assert.equal(getReportedResult({ ...project, description: null }), undefined);
});

test("dashboard previews lead within a group without displacing featured work", () => {
  const cover = { featured: true, image_url: "/4W_Vendor_Defect_Analysis.jpg" };
  const dashboard = { featured: true, image_url: "/dashboard.png" };
  assert.ok(projectCardOrder(dashboard) < projectCardOrder(cover));
  assert.ok(projectCardOrder(cover) < projectCardOrder({ ...dashboard, featured: false }));
});
