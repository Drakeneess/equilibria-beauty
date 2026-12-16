"use client";

import { useEffect } from "react";

const SELECTOR = [
  ".hero-photo", ".bny-editorial", ".beauty-holiday-editorial", ".catalog-card",
  ".catalog-section__heading", ".brand-image", ".brand-story",
  ".manifesto", ".institutional-hero__visual", ".contact-visual",
  ".faq", ".beauty-holiday-signature--footer",
].join(",");

export function useBeautyHolidayMotion(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const observed = new Set<HTMLElement>();
    let current: HTMLElement | null = null;
    let pending: { node: HTMLElement; x: number; y: number } | null = null;
    let pointerFrame = 0;
    let scanFrame = 0;
    let pulse: HTMLElement | null = null;
    let pulseTimer = 0;
    const reset = (node: HTMLElement) => {
      node.style.removeProperty("--holiday-dx");
      node.style.removeProperty("--holiday-dy");
      node.style.removeProperty("--holiday-angle");
      delete node.dataset.holidayHover;
    };
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(entries => {
          for (const entry of entries) {
            const node = entry.target as HTMLElement;
            node.dataset.holidayVisible = entry.isIntersecting ? "true" : "false";
          }
        }, { threshold: 0, rootMargin: "40px" })
      : null;
    const scan = () => {
      scanFrame = 0;
      for (const node of observed) {
        if (!node.isConnected) {
          observer?.unobserve(node);
          observed.delete(node);
          if (current === node) { reset(node); current = null; }
        }
      }
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(node => {
        if (observed.has(node)) return;
        observed.add(node);
        observer?.observe(node);
      });
    };
    const mutation = new MutationObserver(() => {
      if (!scanFrame) scanFrame = requestAnimationFrame(scan);
    });
    scan();
    mutation.observe(document.body, { childList: true, subtree: true });
    const find = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>(SELECTOR) : null;
    const flush = () => {
      pointerFrame = 0;
      const point = pending;
      pending = null;
      if (!point || point.node !== current || !point.node.isConnected) return;
      const bounds = point.node.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(-1, Math.min(1, ((point.x - bounds.left) / bounds.width - .5) * 2));
      const y = Math.max(-1, Math.min(1, ((point.y - bounds.top) / bounds.height - .5) * 2));
      point.node.style.setProperty("--holiday-dx", (x * 7).toFixed(2) + "px");
      point.node.style.setProperty("--holiday-dy", (y * 5).toFixed(2) + "px");
      point.node.style.setProperty("--holiday-angle", (x * 5).toFixed(2) + "deg");
      point.node.dataset.holidayHover = "true";
    };
    const leave = () => {
      if (current) reset(current);
      current = null;
      pending = null;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || preference.matches) return;
      const node = find(event.target);
      if (node !== current) { leave(); current = node; }
      if (!node) return;
      pending = { node, x: event.clientX, y: event.clientY };
      if (!pointerFrame) pointerFrame = requestAnimationFrame(flush);
    };
    const out = (event: PointerEvent) => {
      if (current && find(event.relatedTarget) !== current) leave();
    };
    const clearPulse = () => {
      if (pulse) delete pulse.dataset.holidayPulse;
      pulse = null;
      window.clearTimeout(pulseTimer);
    };
    const tap = (event: PointerEvent) => {
      if (preference.matches || event.button !== 0) return;
      const node = find(event.target);
      if (!node) return;
      clearPulse();
      pulse = node;
      node.dataset.holidayPulse = "true";
      pulseTimer = window.setTimeout(clearPulse, 680);
    };
    const motionChange = () => {
      if (preference.matches) { leave(); clearPulse(); }
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out, { passive: true });
    document.addEventListener("pointerdown", tap, { passive: true });
    window.addEventListener("blur", leave);
    preference.addEventListener("change", motionChange);
    return () => {
      mutation.disconnect();
      observer?.disconnect();
      cancelAnimationFrame(pointerFrame);
      cancelAnimationFrame(scanFrame);
      leave();
      clearPulse();
      for (const node of observed) { reset(node); delete node.dataset.holidayVisible; }
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("pointerdown", tap);
      window.removeEventListener("blur", leave);
      preference.removeEventListener("change", motionChange);
    };
  }, [active]);
}
