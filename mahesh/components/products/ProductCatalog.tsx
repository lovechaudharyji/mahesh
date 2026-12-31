"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Factory, Grid2x2, Heart, LayoutGrid, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/content/catalog";

const ALL = "All";
const PAGE_SIZE = 12;

type Sort = "featured" | "az" | "za" | "category";

const SORT_OPTIONS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "az", label: "Name: A – Z" },
  { value: "za", label: "Name: Z – A" },
  { value: "category", label: "Category" },
];

export function ProductCatalog({ items }: { items: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const [sort, setSort] = useState<Sort>("featured");
  const [dense, setDense] = useState(false);
  const [page, setPage] = useState(1);
  const [enquiry, setEnquiry] = useState<string[]>([]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => counts.set(item.category, (counts.get(item.category) ?? 0) + 1));
    return [...counts.entries()].map(([name, count]) => ({ name, count }));
  }, [items]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const filtered = items.filter((item) => {
      if (category !== ALL && item.category !== category) return false;
      if (!needle) return true;

      const haystack = [
        item.name,
        item.category,
        item.tag,
        item.summary,
        ...item.body,
        ...item.bullets,
        ...item.specs.map((spec) => `${spec.label} ${spec.value}`),
        ...item.tables.flatMap((table) => [...table.columns, ...table.rows.flat()]),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(needle);
    });

    if (sort === "az") return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "category") {
      return [...filtered].sort(
        (a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name),
      );
    }
    return filtered;
  }, [items, query, category, sort]);

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const rangeStart = visible.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, visible.length);

  const savedItems = items.filter((item) => enquiry.includes(item.slug));
  const toggleEnquiry = (slug: string) =>
    setEnquiry((current) =>
      current.includes(slug) ? current.filter((entry) => entry !== slug) : [...current, slug],
    );

  const clearFilters = () => {
    setQuery("");
    setCategory(ALL);
    setPage(1);
  };

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,258px)_minmax(0,1fr)] lg:gap-7">
        {/* ---------- sidebar ---------- */}
        <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
          <div className="sm:rounded-3xl sm:border sm:border-line sm:bg-white sm:p-5 sm:shadow-[0_30px_80px_-70px_rgba(16,46,74,0.5)]">
            <p className="hidden items-center gap-2.5 text-[15px] font-bold tracking-tight text-navy sm:flex">
              <LayoutGrid className="h-[18px] w-[18px] text-green" />
              Categories
            </p>

            <ul className="flex min-w-0 snap-x gap-5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-4 sm:grid sm:grid-cols-2 sm:gap-1 sm:overflow-visible sm:pb-0 lg:grid-cols-1">
              {[{ name: ALL, count: items.length }, ...categories].map((entry) => {
                const selected = category === entry.name;
                return (
                  <li key={entry.name} className="shrink-0 snap-start">
                    <button
                      type="button"
                      onClick={() => {
                        setCategory(entry.name);
                        setPage(1);
                      }}
                      aria-pressed={selected}
                      className={`flex items-center gap-3 border-b-2 pb-2.5 text-left text-[13.5px] font-medium whitespace-nowrap transition-colors duration-300 sm:w-full sm:rounded-xl sm:border-b-0 sm:px-3 sm:py-2.5 ${
                        selected
                          ? "border-green text-green sm:bg-green-light sm:text-green"
                          : "border-transparent text-muted sm:text-ink sm:hover:bg-page sm:hover:text-navy"
                      }`}
                    >
                      <span
                        className={`hidden h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-300 sm:grid ${
                          selected ? "bg-white text-green" : "bg-page text-muted"
                        }`}
                      >
                        <Factory className="h-4 w-4" />
                      </span>
                      <span className="leading-snug sm:flex-1">{entry.name}</span>
                      <span
                        className={`hidden text-[11.5px] font-semibold sm:inline ${
                          selected ? "text-green" : "text-muted"
                        }`}
                      >
                        {entry.count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative hidden overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy-dark to-navy-dark p-6 sm:block">
            <span className="bg-grid-dark absolute inset-0 opacity-20" />
            <span className="absolute -top-12 -right-10 h-32 w-32 rounded-full bg-green/25 blur-[70px]" />
            <div className="relative">
              <p className="text-[10.5px] font-semibold tracking-[0.18em] text-green-2 uppercase">
                Complete plant
              </p>
              <p className="mt-2.5 text-[17px] leading-snug font-semibold text-white">
                Line up a full plant, get one quotation.
              </p>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-white/70">
                Save products and pathways to your enquiry list as you browse, then send the whole list
                to our engineers in a single go.
              </p>
              <Button
                href="/contact#enquiry"
                className="mt-5"
                icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
              >
                Talk to an engineer
              </Button>
            </div>
          </div>
        </aside>

        {/* ---------- results ---------- */}
        <div>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <p className="text-[13px] text-muted">
              Showing{" "}
              <span className="font-semibold text-navy">
                {rangeStart}–{rangeEnd}
              </span>{" "}
              of <span className="font-semibold text-navy">{visible.length}</span> products
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-60">
                <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search products…"
                  aria-label="Search products"
                  className="w-full rounded-full border border-line bg-white py-2.5 pr-4 pl-11 text-[13px] text-navy placeholder:text-muted/70 transition-all duration-300 outline-none focus:border-green/60 focus:ring-2 focus:ring-green/20"
                />
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="catalog-sort" className="text-[12.5px] text-muted">
                  Sort by:
                </label>
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value as Sort);
                    setPage(1);
                  }}
                  className="rounded-full border border-line bg-white px-4 py-2.5 text-[12.5px] font-medium text-ink transition-all duration-300 outline-none focus:border-green/60 focus:ring-2 focus:ring-green/20"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="hidden items-center gap-1 rounded-full border border-line bg-white p-1 sm:flex">
                <button
                  type="button"
                  onClick={() => setDense(false)}
                  aria-pressed={!dense}
                  aria-label="Three products per row"
                  className={`grid h-8 w-8 place-items-center rounded-full transition-colors duration-300 ${
                    !dense ? "bg-gradient-to-br from-green to-green-2 text-white" : "text-muted hover:text-green"
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDense(true)}
                  aria-pressed={dense}
                  aria-label="Four products per row"
                  className={`grid h-8 w-8 place-items-center rounded-full transition-colors duration-300 ${
                    dense ? "bg-gradient-to-br from-green to-green-2 text-white" : "text-muted hover:text-green"
                  }`}
                >
                  <Grid2x2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {pageItems.length > 0 ? (
            <div
              className={`mt-6 grid gap-5 sm:grid-cols-2 ${
                dense ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {pageItems.map((product, i) => {
                const saved = enquiry.includes(product.slug);

                return (
                  <Reveal key={product.slug} delay={(i % 3) * 60} className="h-full">
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_-70px_rgba(16,46,74,0.5)] transition-all duration-500 hover:-translate-y-1 hover:border-green/40 hover:shadow-[0_36px_80px_-52px_rgba(36,134,90,0.5)]">
                      <div className="relative aspect-[4/3] shrink-0 overflow-hidden border-b border-line bg-gradient-to-br from-green-light via-white to-blue-light">
                        <Link
                          href={`/products/${product.slug}`}
                          aria-label={product.name}
                          className="absolute inset-0 z-10"
                        />
                        <span className="bg-grid absolute inset-0 opacity-40" />
                        <span className="absolute inset-0 grid place-items-center">
                          {product.image ? (
                            <Img
                              src={product.image}
                              alt={product.name}
                              className="transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <Factory className="h-14 w-14 text-navy/20 transition-transform duration-500 group-hover:scale-110" />
                          )}
                        </span>
                        <span className="absolute top-3 left-3 rounded-full bg-gradient-to-r from-green to-green-2 px-3 py-1 text-[10px] font-bold tracking-[0.1em] text-white uppercase shadow-[0_8px_20px_-10px_rgba(36,134,90,0.9)]">
                          {product.tag}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleEnquiry(product.slug)}
                          aria-pressed={saved}
                          aria-label={
                            saved
                              ? `Remove ${product.name} from enquiry list`
                              : `Save ${product.name} to enquiry list`
                          }
                          className={`absolute top-3 right-3 z-20 grid h-9 w-9 place-items-center rounded-full border bg-white/85 backdrop-blur-sm transition-colors duration-300 ${
                            saved
                              ? "border-green/50 text-green"
                              : "border-line text-muted hover:border-green/40 hover:text-green"
                          }`}
                        >
                          <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
                        </button>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <span className="text-[10.5px] font-semibold tracking-[0.14em] text-green-2 uppercase">
                          {product.category}
                        </span>

                        <h3 className="mt-2 text-[15px] leading-snug font-bold tracking-tight text-navy">
                          <Link
                            href={`/products/${product.slug}`}
                            className="transition-colors duration-300 hover:text-green"
                          >
                            {product.name}
                          </Link>
                        </h3>

                        <p className="mt-2 text-[13px] leading-relaxed text-muted">{product.summary}</p>

                        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
                          <Button href={`/products/${product.slug}`} variant="outline" size="sm">
                            View details
                          </Button>
                          <Button href="/contact#enquiry" size="sm">
                            Get quote
                          </Button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-dashed border-line bg-white p-12 text-center">
              <p className="text-[15px] font-semibold text-navy">No products match your search</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Try another keyword, or clear the filters to see the full catalogue.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green to-green-2 px-5 py-2.5 text-[13px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                Clear filters
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-muted transition-colors duration-300 hover:border-green/50 hover:text-green disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4 rotate-180" />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setPage(number)}
                  aria-current={number === currentPage ? "page" : undefined}
                  className={`h-9 min-w-9 rounded-full px-3 text-[13px] font-semibold transition-colors duration-300 ${
                    number === currentPage
                      ? "bg-gradient-to-r from-green to-green-2 text-white"
                      : "border border-line bg-white text-muted hover:border-green/50 hover:text-green"
                  }`}
                >
                  {number}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-muted transition-colors duration-300 hover:border-green/50 hover:text-green disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ---------- enquiry list ---------- */}
      {savedItems.length > 0 && (
        <div className="fixed bottom-5 left-1/2 z-[55] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-2xl border border-green/30 bg-navy-dark/95 px-4 py-3 shadow-[0_30px_70px_-25px_rgba(16,46,74,0.85)] backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-green to-green-2 text-[13px] font-bold text-white">
              {savedItems.length}
            </span>
            <p className="min-w-0 flex-1 truncate text-[12.5px] text-white/75">
              <span className="font-semibold text-white">
                {savedItems.length} product{savedItems.length > 1 ? "s" : ""} in your enquiry list
              </span>
              {" · "}
              {savedItems.map((item) => item.name).join(", ")}
            </p>
            <button
              type="button"
              onClick={() => setEnquiry([])}
              className="shrink-0 text-[12px] font-medium text-white/55 transition-colors duration-300 hover:text-white"
            >
              Clear
            </button>
            <Button href="/contact#enquiry" className="shrink-0">
              Request quote
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
