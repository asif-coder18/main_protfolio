"use client";

import { useEffect } from "react";

function hasDirectText(element: HTMLElement) {
  return Array.from(element.childNodes).some(
    (node) => node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.trim())
  );
}

function shouldAnimate(element: HTMLElement) {
  if (
    !element.textContent?.trim() ||
    element.matches(
      "script, style, noscript, svg, path, input, textarea, select, option, [aria-hidden='true'], [data-no-text-animation]"
    ) ||
    element.closest("[data-no-text-animation]")
  ) {
    return false;
  }

  // Parent containers with only nested text elements are handled by their leaves.
  return hasDirectText(element) || element.children.length === 0;
}

function scan(root: ParentNode, previousText: WeakMap<HTMLElement, string>) {
  const candidates: HTMLElement[] = [];
  if (root instanceof HTMLElement && shouldAnimate(root)) candidates.push(root);
  candidates.push(
    ...Array.from(root.querySelectorAll<HTMLElement>("body *")).filter(shouldAnimate)
  );

  candidates.forEach((element, index) => {
    const text = element.textContent?.trim() || "";
    if (previousText.get(element) === text) return;
    previousText.set(element, text);

    const tag = element.tagName.toLowerCase();
    const direction =
      tag === "h1" || tag === "h2" ? "down" :
      tag === "h3" || tag === "h4" || tag === "label" ? "left" :
      tag === "a" || tag === "button" ? "right" :
      index % 2 === 0 ? "up" : "left";

    element.style.setProperty("--global-text-x", direction === "left" ? "-18px" : direction === "right" ? "18px" : "0px");
    element.style.setProperty("--global-text-y", direction === "down" ? "-14px" : direction === "up" ? "14px" : "0px");
    element.style.setProperty("--global-text-delay", `${Math.min(index * 18, 180)}ms`);
    element.classList.remove("global-text-reveal");
    // Force a new animation when CMS content is updated in the same element.
    void element.offsetWidth;
    element.classList.add("global-text-reveal");
  });
}

export function GlobalTextAnimation() {
  useEffect(() => {
    const previousText = new WeakMap<HTMLElement, string>();
    scan(document.body, previousText);

    const observer = new MutationObserver((records) => {
      const roots = new Set<ParentNode>();
      records.forEach((record) => {
        if (record.type === "characterData" && record.target.parentElement) {
          roots.add(record.target.parentElement);
        }
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) roots.add(node as ParentNode);
        });
      });
      roots.forEach((root) => scan(root, previousText));
    });

    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
