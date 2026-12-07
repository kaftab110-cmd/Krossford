"use client";
import { ReactNode } from "react";
import { RegionProvider, RegionBar } from "./region";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <RegionProvider>
      <RegionBar />
      {children}
    </RegionProvider>
  );
}