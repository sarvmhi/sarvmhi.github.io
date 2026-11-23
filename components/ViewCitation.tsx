"use client";

import { useState, type ReactNode } from "react";

/**
 * A "View publication" pill that shows the full citation under the buttons. Other buttons
 * (children) sit in the same row, to its right.
 */
export function ViewCitation({
  citation,
  buttonClass,
  children,
}: {
  citation: string;
  buttonClass: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={buttonClass}>
          {open ? "Hide publication" : "View publication"}
        </button>
        {children}
      </div>
      {open && <p className="mt-4 select-text text-[14px] font-medium leading-[1.55] text-ink/75">{citation}</p>}
    </div>
  );
}
