"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Product demonstrations own their entire canvas, including their interaction sounds.
export default function Environment({ children }: { children: ReactNode }) {
  const path = usePathname();
  return path.startsWith("/labs/cybit-") ? null : children;
}
