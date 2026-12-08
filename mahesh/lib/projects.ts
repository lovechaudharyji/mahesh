import { plasmaProjects, internationalProjects } from "@/content/projects";
import type { ProjectRecord } from "@/components/sections/ProjectsExplorer";

export const plasmaProjectRecords: ProjectRecord[] = plasmaProjects.map((p) => ({
  id: p.id,
  name: p.client,
  location: p.location,
  capacity: p.capacity,
  feedstock: p.feedstock,
  purpose: p.purpose,
  status: p.status,
  category: p.category,
}));

export const internationalProjectRecords: ProjectRecord[] = internationalProjects.map((p) => ({
  id: p.id,
  name: p.location,
  capacity: p.capacity,
  feedstock: p.feedstock,
  purpose: p.purpose,
  status: p.status,
  category: "International",
  funding: p.funding,
}));

export const allProjectRecords: ProjectRecord[] = [
  ...plasmaProjectRecords,
  ...internationalProjectRecords,
];
