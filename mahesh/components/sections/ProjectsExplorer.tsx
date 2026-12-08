"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock } from "lucide-react";

export type ProjectCategory = "Industrial" | "Municipal" | "Research" | "International";

export type ProjectRecord = {
  id: string;
  name: string;
  location?: string;
  capacity: string;
  feedstock: string;
  purpose: string;
  status: "Completed" | "Under Execution";
  category: ProjectCategory;
  funding?: string;
};

const filters: Array<"All" | ProjectCategory> = [
  "All",
  "Industrial",
  "Municipal",
  "Research",
  "International",
];

export function ProjectsExplorer({
  projects,
  showFilters = true,
  className,
}: {
  projects: ProjectRecord[];
  showFilters?: boolean;
  className?: string;
}) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const available = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return filters.filter((f) => f === "All" || present.has(f));
  }, [projects]);

  const rows = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active, projects],
  );

  return (
    <div className={className}>
      {showFilters && available.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {available.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active === filter}
              onClick={() => setActive(filter)}
              className={cn(
                "rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors",
                active === filter
                  ? "border-green bg-green text-white"
                  : "border-line bg-white text-navy hover:border-green hover:text-green",
              )}
            >
              {filter === "All" ? "All Projects" : filter}
            </button>
          ))}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-line bg-white shadow-sm">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <caption className="sr-only">Plasma gasification project implementation references</caption>
          <thead>
            <tr className="bg-navy text-white">
              <th scope="col" className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-wide">
                Client / Location
              </th>
              <th scope="col" className="px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wide">
                Capacity
              </th>
              <th scope="col" className="px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wide">
                Feedstock
              </th>
              <th scope="col" className="px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wide">
                Purpose
              </th>
              <th scope="col" className="px-4 py-3.5 text-[12px] font-semibold uppercase tracking-wide">
                Category
              </th>
              <th scope="col" className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-wide">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((p, i) => (
              <tr key={p.id} className={cn("transition-colors hover:bg-blue-light/60", i % 2 === 1 && "bg-page/60")}>
                <td className="px-5 py-4 align-top">
                  <span className="block font-semibold text-navy">{p.name}</span>
                  {p.location && <span className="mt-0.5 block text-[12px] text-muted">{p.location}</span>}
                  {p.funding && (
                    <span className="mt-1 inline-block rounded border border-green/25 bg-green-light px-1.5 py-0.5 text-[10.5px] font-semibold text-green">
                      {p.funding}
                    </span>
                  )}
                </td>
                <td className="px-4 py-4 align-top text-ink">{p.capacity}</td>
                <td className="px-4 py-4 align-top text-muted">{p.feedstock}</td>
                <td className="px-4 py-4 align-top text-muted">{p.purpose}</td>
                <td className="px-4 py-4 align-top">
                  <span className="rounded-md border border-line bg-page px-2 py-1 text-[11.5px] font-medium text-ink">
                    {p.category}
                  </span>
                </td>
                <td className="px-5 py-4 align-top">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold",
                      p.status === "Completed" ? "bg-green-light text-green" : "bg-amber-100 text-amber-700",
                    )}
                  >
                    {p.status === "Completed" ? (
                      <CheckCircle2 className="size-3.5" aria-hidden />
                    ) : (
                      <Clock className="size-3.5" aria-hidden />
                    )}
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 && (
        <p className="mt-6 text-center text-sm text-muted">No projects in this category.</p>
      )}
    </div>
  );
}
