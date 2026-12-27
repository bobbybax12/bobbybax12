"use client";

import { useState } from "react";

export function ShareButton() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="ghost-btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {}
      }}
    >
      {done ? "Link copied" : "Copy link"}
    </button>
  );
}
