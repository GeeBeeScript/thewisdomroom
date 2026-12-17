"use client";

import { getTeacherTeachings } from "@/actions/teaching-actions";
import { paths } from "@/app/paths";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import TeachingCard from "./TeachingCard";
import { selectClassName } from "./TeacherUi";
import { SELECTOPTIONS } from "../new-question/page";

export type TeachingRecord = Awaited<ReturnType<typeof getTeacherTeachings>>[number];

const PAGE_SIZE = 9;

const SORTS = {
  priority: "Priority",
  newest: "Recently updated",
  oldest: "Oldest updated",
  title: "Title (A–Z)",
} as const;

type SortKey = keyof typeof SORTS;

const sortTeachings = (items: TeachingRecord[], sort: SortKey) => {
  const copy = [...items];
  const time = (item: TeachingRecord) => new Date(item.updatedAt).getTime();
  if (sort === "newest") return copy.sort((a, b) => time(b) - time(a));
  if (sort === "oldest") return copy.sort((a, b) => time(a) - time(b));
  if (sort === "title") return copy.sort((a, b) => a.title.localeCompare(b.title));
  return copy.sort(
    (a, b) => (a.priorityRank ?? 99) - (b.priorityRank ?? 99) || time(b) - time(a),
  );
};

const DisplayTeachings = ({
  allTeachings,
  isLoading,
  onDeleted,
}: {
  allTeachings: TeachingRecord[];
  isLoading: boolean;
  onDeleted: (id: string) => void;
}) => {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("priority");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = allTeachings.filter((item) => {
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      const matchesPriority =
        priorityFilter === "all" ||
        (priorityFilter === "none"
          ? item.priorityRank === null
          : item.priorityRank === Number(priorityFilter));
      return matchesQuery && matchesPriority;
    });
    return sortTeachings(matches, sort);
  }, [allTeachings, query, sort, priorityFilter]);

  const shown = filtered.slice(0, visible);
  const hasFilters = query !== "" || priorityFilter !== "all";

  return (
    <section className="w-full bg-gray-100 rounded-xl px-4 py-5 sm:px-6 sm:py-6 flex flex-col gap-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <h2 className="font-hanken font-bold text-xl text-[#222]">Your Teachings</h2>
          {!isLoading && (
            <span className="text-sm font-semibold text-[#666] bg-white border border-gray-200 rounded-full px-2.5 py-0.5">
              {hasFilters ? `${filtered.length} of ${allTeachings.length}` : allTeachings.length}
            </span>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
          <div className="relative sm:flex-1 lg:w-72">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none"
            />
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              placeholder="Search title or description"
              aria-label="Search teachings"
              className="bg-white pl-9 pr-9"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#888] hover:text-[#222] cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <select
              value={priorityFilter}
              onChange={(e) => {
                setPriorityFilter(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              aria-label="Filter by priority"
              className={`${selectClassName} bg-white sm:w-40`}
            >
              <option value="all">All priorities</option>
              {SELECTOPTIONS.map(({ priority, priorityRank }) => (
                <option key={priorityRank} value={priorityRank}>
                  {priority}
                </option>
              ))}
              <option value="none">Unranked</option>
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort teachings"
              className={`${selectClassName} bg-white sm:w-44`}
            >
              {Object.entries(SORTS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="bg-white rounded-xl border overflow-hidden">
              <Skeleton className="h-16 w-full rounded-none" />
              <div className="p-5 space-y-3">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-8 w-full mt-4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && allTeachings.length === 0 && (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 py-14 px-6 flex flex-col items-center text-center gap-3">
          <BookOpen className="text-[#999]" size={32} />
          <p className="font-hanken font-bold text-lg text-[#333]">No teachings yet</p>
          <p className="text-sm text-[#777] max-w-sm">
            Teachings you add will show up here, ready to view, edit or remove.
          </p>
          <Button asChild className="mt-2 px-5">
            <Link href={paths.teacher.newTeachingPage()}>
              <Plus />
              <span>Add your first teaching</span>
            </Link>
          </Button>
        </div>
      )}

      {!isLoading && allTeachings.length > 0 && filtered.length === 0 && (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 py-10 px-6 flex flex-col items-center text-center gap-2">
          <p className="font-semibold text-[#333]">No teachings match your filters</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setQuery("");
              setPriorityFilter("all");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}

      {!isLoading && shown.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map((teaching) => (
            <TeachingCard key={teaching.id} teaching={teaching} onDeleted={onDeleted} />
          ))}
        </div>
      )}

      {!isLoading && filtered.length > PAGE_SIZE && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs text-[#777]">
            Showing {shown.length} of {filtered.length}
          </p>
          {visible < filtered.length ? (
            <Button
              variant="outline"
              className="bg-white px-6"
              onClick={() => setVisible((prev) => prev + PAGE_SIZE)}
            >
              Show more
            </Button>
          ) : (
            <Button
              variant="outline"
              className="bg-white px-6"
              onClick={() => setVisible(PAGE_SIZE)}
            >
              Show less
            </Button>
          )}
        </div>
      )}
    </section>
  );
};

export default DisplayTeachings;
