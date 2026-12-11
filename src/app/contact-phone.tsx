"use client";

import { useRef, useState } from "react";

export default function ContactPhone({ phone }: { phone: string }) {
  const [result, setResult] = useState<"copied" | "error">();
  const numberRef = useRef<HTMLSpanElement>(null);

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(phone);
      setResult("copied");
    } catch {
      if (numberRef.current) window.getSelection()?.selectAllChildren(numberRef.current);
      setResult("error");
    }
  }

  return (
    <div>
      <button className="text-link phone-copy" type="button" onClick={copyPhone}>
        <span>Phone: <span ref={numberRef}>{phone}</span></span>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          {result === "copied" ? <path d="m5 12 4 4L19 6" /> : <>
            <rect x="8" y="8" width="12" height="12" rx="2" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </>}
        </svg>
        <span className="sr-only"> (Copy phone number)</span>
      </button>
      <p className={result === "error" ? "copy-error" : "sr-only"} role="status">
        {result === "copied" ? "Phone number copied." : result === "error" ? "Couldn’t copy. Use your device’s copy command on the selected number." : ""}
      </p>
    </div>
  );
}
