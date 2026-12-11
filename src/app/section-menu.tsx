"use client";

import { useRef } from "react";
import { sections } from "./portfolio-content";

export default function SectionMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  return (
    <details className="section-menu" ref={menuRef}>
      <summary aria-label="Open section navigation">☰</summary>
      <nav aria-label="Section navigation">
        {sections.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => { menuRef.current?.removeAttribute("open"); }}>
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
