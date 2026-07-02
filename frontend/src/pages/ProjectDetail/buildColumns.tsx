import type { Project, Columns } from "./types";

export const buildColumns = (project: Project): Columns => {
  const riskMap: Record<string, number> = {};

  project.risks?.forEach((r) => {
    if (r.deliverableId) {
      riskMap[r.deliverableId] = (riskMap[r.deliverableId] || 0) + 1;
    }
  });

  const result: Columns = {};

  project.stages?.forEach((stage) => {
    result[stage.id] = {
      // ✅ FIXED
      name: stage.name, // ✅ FIXED
      items:
        stage.deliverables?.map((d) => ({
          id: d.id, // ✅ FIXED
          title: d.name, // ✅ FIXED
          status: d.status,
          riskCount: riskMap[d.id] || 0,
        })) || [],
    };
  });

  return result;
};
