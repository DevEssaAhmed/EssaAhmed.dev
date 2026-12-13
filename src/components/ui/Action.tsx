"use client";

import { Slot } from "@radix-ui/react-slot";
import type { PointerEvent, ReactElement } from "react";

function followPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" ||
    !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches
  ) return;

  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const dx = (event.clientX - rect.left) / rect.width - 0.5;
  const dy = (event.clientY - rect.top) / rect.height - 0.5;
  target.style.setProperty("--pull-x", `${dx * 8}px`);
  target.style.setProperty("--pull-y", `${dy * 5}px`);
}

export function Action({ children, variant = "primary" }: {
  children: ReactElement;
  variant?: "primary" | "secondary" | "inverse";
}) {
  return (
    <Slot className={`action-link ${variant}-action`} onPointerMove={followPointer}>
      {children}
    </Slot>
  );
}
