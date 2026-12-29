"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export const MAX_LINKS = 10;

export interface LinkOption {
  groupId: string;
  title: string;
  published: boolean;
}

interface LinkPickerProps {
  id: string;
  label: string;
  options: LinkOption[] | null;
  selected: string[];
  blocked: string[];
  blockedLabel: string;
  onChange: (ids: string[]) => void;
  disabled?: boolean;
}

const LinkPicker = ({ id, label, options, selected, blocked, blockedLabel, onChange, disabled }: LinkPickerProps) => {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const list = options ?? [];
  const visible = search ? list.filter((option) => option.title.toLowerCase().includes(search)) : list;
  const full = selected.length >= MAX_LINKS;
  const titleOf = (groupId: string) => list.find((option) => option.groupId === groupId)?.title ?? "Unknown teaching";

  const toggle = (groupId: string, checked: boolean) =>
    onChange(checked ? [...selected, groupId] : selected.filter((item) => item !== groupId));

  return (
    <Field>
      <FieldLabel htmlFor={`${id}-search`}>{label}</FieldLabel>
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2" data-link-chips>
          {selected.map((groupId) => (
            <span
              key={groupId}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-gray-800 py-1 ps-3 pe-1.5 text-xs font-medium text-white"
            >
              <span className="truncate">{titleOf(groupId)}</span>
              <button
                type="button"
                disabled={disabled}
                onClick={() => toggle(groupId, false)}
                aria-label={`Remove ${titleOf(groupId)}`}
                className="rounded-full p-0.5 hover:bg-white/20 disabled:opacity-60"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
      <Input
        id={`${id}-search`}
        type="search"
        placeholder="Search teachings"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        disabled={disabled || !options}
        className="bg-white"
      />
      <div role="group" aria-label={label} className="max-h-48 overflow-y-auto rounded-md border bg-white divide-y">
        {!options ? (
          <p className="px-3 py-3 text-sm text-[#777]">Loading teachings...</p>
        ) : visible.length ? (
          visible.map((option) => {
            const checked = selected.includes(option.groupId);
            const isBlocked = blocked.includes(option.groupId);
            const unavailable = disabled || isBlocked || (full && !checked);
            return (
              <label
                key={option.groupId}
                className={`flex items-center gap-3 px-3 py-2 text-sm ${
                  unavailable ? "cursor-not-allowed text-[#999]" : "cursor-pointer hover:bg-gray-50 text-[#333]"
                }`}
              >
                <Checkbox
                  checked={checked}
                  disabled={unavailable}
                  onCheckedChange={(value) => toggle(option.groupId, value === true)}
                />
                <span className="min-w-0 flex-1 truncate">{option.title}</span>
                {isBlocked ? (
                  <span className="shrink-0 text-xs text-[#777]">{blockedLabel}</span>
                ) : !option.published ? (
                  <span className="shrink-0 rounded bg-gray-200 px-1.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-[#555]">
                    Draft
                  </span>
                ) : null}
              </label>
            );
          })
        ) : (
          <p className="px-3 py-3 text-sm text-[#777]">{list.length ? "No teachings match your search" : "No other teachings yet"}</p>
        )}
      </div>
    </Field>
  );
};

interface TeachingLinksFieldProps {
  id: string;
  options: LinkOption[] | null;
  previous: string[];
  next: string[];
  onChange: (previous: string[], next: string[]) => void;
  disabled?: boolean;
}

const TeachingLinksField = ({ id, options, previous, next, onChange, disabled }: TeachingLinksFieldProps) => (
  <div className="flex flex-col gap-4 rounded-lg bg-gray-200/40 p-4" data-links-field>
    <div className="flex flex-col gap-1">
      <p className="text-sm font-medium leading-snug">Linked parts (optional)</p>
      <FieldDescription>
        Link this teaching to the parts that come before or after it. The linked teachings show it as their next or
        previous part straight away; only the links change and nothing is re-translated.
      </FieldDescription>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <LinkPicker
        id={`${id}-previous`}
        label="Previous part(s)"
        options={options}
        selected={previous}
        blocked={next}
        blockedLabel="Chosen as next"
        onChange={(ids) => onChange(ids, next)}
        disabled={disabled}
      />
      <LinkPicker
        id={`${id}-next`}
        label="Next part(s)"
        options={options}
        selected={next}
        blocked={previous}
        blockedLabel="Chosen as previous"
        onChange={(ids) => onChange(previous, ids)}
        disabled={disabled}
      />
    </div>
  </div>
);

export default TeachingLinksField;
