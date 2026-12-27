"use client";

import { toggleFollow, useFollowing } from "@/lib/follow";

export function FollowButton({ slug, size = "md" }: { slug: string; size?: "sm" | "md" }) {
  const on = useFollowing().includes(slug);
  return (
    <button type="button" className={`follow follow-${size} ${on ? "is-on" : ""}`} aria-pressed={on} onClick={() => toggleFollow(slug)}>
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
        {on ? (
          <path d="M2 6.3 4.8 9 10 3.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        )}
      </svg>
      {on ? "Following" : "Follow story"}
    </button>
  );
}
