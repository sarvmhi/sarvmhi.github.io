"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import type { CaseStudyId } from "./CaseStudyModal";

const CaseStudyModal = dynamic(() => import("./CaseStudyModal").then((m) => m.CaseStudyModal));

const IDS: CaseStudyId[] = ["filmnet-tv", "filmnet-ds", "filmnet-ios", "research-game", "brain-bucks", "filio", "checkapp"];
const noop = () => () => {};
const fromUrl = () => new URLSearchParams(window.location.search).get("case");

/**
 * Opens a case study straight from a link such as /?case=filmnet-ios (the PDF portfolio uses these).
 * Closing it clears the link and leaves the visitor at the section the case study belongs to.
 */
export function CaseStudyLink() {
  const asked = useSyncExternalStore(noop, fromUrl, () => null);
  const [closed, setClosed] = useState(false);
  const id = IDS.find((x) => x === asked);
  const close = useCallback(() => {
    const section = id === "research-game" ? "research" : "projects";
    setClosed(true);
    window.history.replaceState(null, "", window.location.pathname);
    requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView());
  }, [id]);
  return id && !closed ? <CaseStudyModal id={id} onClose={close} /> : null;
}
