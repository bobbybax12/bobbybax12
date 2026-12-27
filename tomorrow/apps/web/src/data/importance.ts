// Public importance is an editorial judgment, not something a price feed
// can supply. Until the research and review steps exist, each question gets a
// provisional score from its topic, and an editor can override any of them
// here. Every override carries a reason, which is shown to readers.

export type Topic = "World affairs" | "Economy" | "Politics" | "Technology" | "Science" | "Business" | "Culture" | "Other";

/** Feed tags mapped to our topics, checked in this order. */
export const TOPIC_RULES: [Topic, string[]][] = [
  ["Economy", ["Economy", "Fed", "Fed Rates", "Macro Indicators", "Economic Policy", "Inflation", "Global Rates", "Jobs"]],
  ["World affairs", ["Geopolitics", "World", "Middle East", "Ukraine", "Russia", "China", "Israel", "Iran", "Military Strikes"]],
  ["Politics", ["Politics", "Elections", "US Election", "World Elections", "Global Elections", "Congress", "Courts", "Trump"]],
  ["Technology", ["Tech", "AI", "Big Tech", "OpenAI"]],
  ["Science", ["Science", "Space", "Climate", "Health", "Weather"]],
  ["Business", ["Business", "Finance", "Earnings", "IPOs", "Stocks", "Companies"]],
  ["Culture", ["Culture", "Pop Culture", "Movies", "Music", "Awards", "Celebrities", "Mentions", "Tweet Markets"]],
];

/** Provisional importance by topic, 0–100. Deliberately coarse. */
export const TOPIC_IMPORTANCE: Record<Topic, number> = {
  "World affairs": 80,
  Economy: 80,
  Politics: 70,
  Science: 65,
  Technology: 60,
  Business: 55,
  Culture: 30,
  Other: 35,
};

/** Tags that keep a question off the front page altogether. */
export const EXCLUDED_TAGS = ["Sports", "Esports", "Games", "Crypto Prices", "Up or Down", "Hide From New", "Tweet Markets", "Mentions"];

/**
 * Question patterns that are activity without public importance: counts of
 * posts, gossip about private conduct, and similar. They stay off the front page.
 */
export const EXCLUDED_PATTERNS: RegExp[] = [/\b(tweets?|posts?)\b.*\b\d/i, /# ?tweets/i, /\baffairs?\b/i, /\bsay\b.*\bduring\b/i, /\bdivorce\b/i, /\bpregnan/i];

/** Editor overrides, keyed by event slug. */
export const IMPORTANCE_OVERRIDES: Record<string, { importance: number; reason: string }> = {
  // "fed-decision-in-january": { importance: 90, reason: "Sets borrowing costs for households and businesses." },
};
