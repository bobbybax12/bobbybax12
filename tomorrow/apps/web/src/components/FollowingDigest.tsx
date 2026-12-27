"use client";

import Link from "next/link";
import { useFollowing } from "@/lib/follow";
import { bySlug, followUpdates } from "@/data/mock";

export function FollowingDigest() {
  const slugs = useFollowing();
  if (!slugs.length) {
    return (
      <p className="empty">
        You aren’t following any stories yet. Follow one and its verified updates will collect here.
      </p>
    );
  }
  return (
    <ul className="digest">
      {slugs.map((slug) => {
        const s = bySlug(slug);
        if (!s) return null;
        const note = followUpdates[slug] ?? "Followed just now";
        const fresh = !note.startsWith("No new") && followUpdates[slug] !== undefined;
        return (
          <li key={slug} className={fresh ? "is-fresh" : ""}>
            <span className="digest-dot" aria-hidden="true" />
            <div>
              <Link href={`/story/${slug}`}>{s.headline}</Link>
              <p>
                {fresh ? <strong>New · </strong> : null}
                {note} <span>· {s.ago}</span>
              </p>
            </div>
            {s.market ? <span className="digest-pct">{s.market.now}%</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
