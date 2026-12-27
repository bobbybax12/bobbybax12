"use client";

import { useSyncExternalStore } from "react";
import { defaultFollowing } from "@/data/mock";

// Demo-only follow store kept in localStorage. Replaced by the API later.
const KEY = "tomorrow.following.v1";
const listeners = new Set<() => void>();
let cache: string[] | null = null;
const SERVER = defaultFollowing;

function read(): string[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? (JSON.parse(raw) as string[]) : defaultFollowing;
  } catch {
    cache = defaultFollowing;
  }
  return cache;
}

export function toggleFollow(slug: string) {
  const cur = read();
  cache = cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug];
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {}
  listeners.forEach((l) => l());
}

export function useFollowing(): string[] {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => SERVER,
  );
}
