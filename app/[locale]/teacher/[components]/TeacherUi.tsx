import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const SELECTOPTIONS = [
  { priority: "Very high", priorityRank: 1 },
  { priority: "High", priorityRank: 2 },
  { priority: "Moderate", priorityRank: 3 },
  { priority: "Low", priorityRank: 4 },
];

export const FEATURED_OPTIONS = [
  { value: "", label: "Not featured" },
  { value: "1", label: "Slot 1 (main card)" },
  { value: "2", label: "Slot 2" },
  { value: "3", label: "Slot 3" },
];

export const selectClassName =
  "border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] cursor-pointer";

const PRIORITY_STYLES: Record<number, string> = {
  1: "bg-gray-800 text-white",
  2: "bg-gray-400 text-[#333]",
  3: "bg-gray-300 text-[#444]",
  4: "bg-gray-200 text-[#555]",
};

export const PriorityChip = ({
  priority,
  priorityRank,
  className,
}: {
  priority: string | null | undefined;
  priorityRank: number | null | undefined;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-flex items-center font-chivo font-bold text-[0.7rem] uppercase tracking-wider px-2 py-0.5",
      priorityRank ? PRIORITY_STYLES[priorityRank] : "bg-white text-[#666] border border-gray-300",
      className,
    )}
  >
    {priority ?? "Unranked"}
  </span>
);

export const formatDate = (value: Date | string) =>
  new Date(value).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const TeacherPageHeader = ({
  backHref,
  backLabel = "Dashboard",
  eyebrow,
  title,
  description,
  actions,
}: {
  backHref?: string;
  backLabel?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}) => (
  <header className="w-full flex flex-col gap-4">
    {backHref && (
      <Link
        href={backHref}
        className="w-fit flex items-center gap-1.5 text-sm font-semibold text-[#666] hover:text-[#222] transition-colors"
      >
        <ArrowLeft size={16} />
        <span>{backLabel}</span>
      </Link>
    )}
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-1.5 min-w-0">
        {eyebrow && (
          <p className="font-chivo text-xs font-bold uppercase tracking-widest text-[#777]">
            {eyebrow}
          </p>
        )}
        <h1 className="font-hanken font-bold text-2xl sm:text-3xl text-[#222] text-balance">
          {title}
        </h1>
        {description && (
          <p className="text-sm sm:text-base text-[#666] max-w-2xl">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-2 shrink-0">{actions}</div>}
    </div>
  </header>
);

export const FormCard = ({
  title,
  description,
  children,
  className,
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) => (
  <section
    className={cn(
      "w-full bg-white border border-gray-200 rounded-xl shadow-sm p-5 sm:p-8",
      className,
    )}
  >
    {(title || description) && (
      <div className="mb-6 pb-4 border-b border-gray-200 space-y-1">
        {title && <h2 className="font-hanken font-bold text-lg text-[#333]">{title}</h2>}
        {description && <p className="text-sm text-[#777]">{description}</p>}
      </div>
    )}
    {children}
  </section>
);
