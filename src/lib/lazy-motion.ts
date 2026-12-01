"use client";

import { useEffect, useState, type RefObject } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Section animations are built one at a time, when the browser is idle, and only after the palace
 * doors have opened. Building them all during hydration was one long task on phones.
 */
type Job = () => void;
const jobs: Job[] = [];
let open = false;
let busy = false;

const idle = (fn: () => void) =>
  "requestIdleCallback" in window
    ? void window.requestIdleCallback(fn, { timeout: 250 })
    : void setTimeout(fn, 30);

function pump() {
  if (!open || busy || !jobs.length) return;
  busy = true;
  idle(() => {
    jobs.shift()?.();
    busy = false;
    if (jobs.length) pump();
    else idle(() => ScrollTrigger.refresh());
  });
}
export function startMotion() {
  open = true;
  pump();
}

export function useLazyGSAP(fn: () => void, scope: RefObject<Element | null>) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const job = () => setGo(true);
    jobs.push(job);
    pump();
    return () => {
      const i = jobs.indexOf(job);
      if (i > -1) jobs.splice(i, 1);
    };
  }, []);
  useGSAP(
    () => {
      if (go) fn();
    },
    { scope, dependencies: [go] },
  );
}

/** Class "off" removes every loop, layer and repaint of a section while it is out of view */
export function pauseOffscreen(el: Element) {
  const st = ScrollTrigger.create({
    trigger: el,
    start: "top bottom+=15%",
    end: "bottom top-=15%",
    onToggle: (self) => el.classList.toggle("off", !self.isActive),
    onRefresh: (self) => el.classList.toggle("off", !self.isActive),
  });
  el.classList.toggle("off", !st.isActive);
  return st;
}
