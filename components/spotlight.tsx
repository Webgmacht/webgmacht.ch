"use client";

import type { ComponentPropsWithoutRef, PointerEvent } from "react";

// Card whose border and surface light up under the cursor. Styling lives in `.spotlight` (globals.css).
export function Spotlight({ className = "", children, ...props }: ComponentPropsWithoutRef<"div">) {
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }
  return (
    <div
      {...props}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.currentTarget.style.setProperty("--spot-o", "1")}
      onPointerLeave={(e) => e.currentTarget.style.setProperty("--spot-o", "0")}
      className={`spotlight ${className}`}
    >
      {children}
    </div>
  );
}
