"use client";

import { useCallback, useState, type ReactNode } from "react";
import { CaseStudyModal, type CaseStudyId } from "./CaseStudyModal";

/** A button that opens a case study over the page (for use outside the projects deck). */
export function OpenCaseStudy({ id, className, children }: { id: CaseStudyId; className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open && <CaseStudyModal id={id} onClose={close} />}
    </>
  );
}
