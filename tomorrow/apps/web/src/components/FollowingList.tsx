"use client";

import Link from "next/link";
import { useFollowing } from "@/lib/follow";
import { bySlug, followUpdates } from "@/data/mock";
import { Plate } from "@/components/Plate";
import { FollowButton } from "@/components/FollowButton";

export function FollowingList() {
  const slugs = useFollowing();
  if (!slugs.length) {
    return (
      <p className="empty">
        You aren’t following anything yet. Open a story and choose “Follow story” — verified updates will collect
        here. <Link href="/" className="more">Go to Today</Link>
      </p>
    );
  }
  return (
    <ul className="fol-list">
      {slugs.map((slug) => {
        const s = bySlug(slug);
        if (!s) return null;
        const note = followUpdates[slug];
        const fresh = note !== undefined && !note.startsWith("No new");
        return (
          <li key={slug}>
            <Link href={`/story/${slug}`} tabIndex={-1} aria-hidden="true">
              <Plate kind={s.plate} />
            </Link>
            <div>
              <p className="kicker">
                {s.category} <span>· {s.ago}</span>
              </p>
              <h3>
                <Link href={`/story/${slug}`}>{s.headline}</Link>
              </h3>
              <p className="fol-note">
                {fresh ? <strong>New · </strong> : null}
                {note ?? "Followed just now"}
                {s.market ? ` · ${s.market.label}: ${s.market.now}%` : ""}
              </p>
            </div>
            <FollowButton slug={slug} />
          </li>
        );
      })}
    </ul>
  );
}
