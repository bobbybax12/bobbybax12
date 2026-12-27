// DEMO EDITION — every company, product, source, event and market below is
// fictional and exists only to exercise the design. Nothing here is real news
// or real market data.

import { buildSeries, changeOver, current, type Anchor, type Point } from "@/lib/series";

export type Category = "Technology" | "Business" | "Economy" | "Science" | "Space" | "Entertainment";

export type PlateKind = "window" | "launch" | "wafer" | "roofline" | "screen" | "ocean" | "runway" | "fold";

export type Market = {
  id: string;
  question: string;
  label: string; // plain-language description of what the number means
  provider: string;
  resolves: string;
  volume: string;
  quality: "good" | "thin";
  series: Point[];
  now: number;
  d1: number;
  d7: number;
  d30: number;
};

export type Source = { org: string; title: string; date: string; type: string; supports: string };
export type TimelineItem = { date: string; title: string; detail?: string; kind: "fact" | "market" | "upcoming" };
export type Milestone = { date: string; title: string };

export type Story = {
  slug: string;
  category: Category;
  headline: string;
  dek: string;
  published: string;
  updated: string;
  ago: string;
  readMins: number;
  plate: PlateKind;
  plateCaption: string;
  market?: Market;
  marketNote?: string; // one-line, cause-aware explanation of the movement
  body: string[];
  glance: string[];
  verified: string[];
  expectations: string[];
  uncertain: string[];
  timeline: TimelineItem[];
  milestones: Milestone[];
  sources: Source[];
  risk: "Low" | "Medium";
};

function market(
  id: string,
  seed: number,
  anchors: Anchor[],
  m: Pick<Market, "question" | "label" | "resolves" | "volume"> & Partial<Pick<Market, "provider" | "quality">>,
): Market {
  const series = buildSeries(seed, anchors);
  return {
    id,
    provider: "Northline Markets (synthetic)",
    quality: "good",
    ...m,
    series,
    now: current(series),
    d1: changeOver(series, 24),
    d7: changeOver(series, 168),
    d30: changeOver(series, 720),
  };
}

export const stories: Story[] = [
  {
    slug: "emberline-release-window",
    category: "Technology",
    headline: "Halden Interactive quietly drops the release window for Emberline II",
    dek: "The publisher’s latest investor deck no longer says “spring.” It hasn’t announced a delay, but expectations of one have tripled since morning.",
    published: "December 27, 2026",
    updated: "Updated 38 minutes ago",
    ago: "38 min ago",
    readMins: 5,
    plate: "window",
    plateCaption: "Illustration · Tomorrow",
    market: market(
      "mkt-emberline",
      11,
      [
        [720, 19], [520, 22], [300, 21], [72, 25], [24, 24], [7, 24], [5, 58], [3, 69], [1, 74], [0, 76],
      ],
      {
        question: "Will Halden Interactive delay Emberline II beyond June 30, 2027?",
        label: "Market-implied likelihood of a delay",
        resolves: "Resolves June 30, 2027",
        volume: "$1.8M traded",
      },
    ),
    marketNote:
      "Rose after Halden’s investor presentation omitted the spring release window. Halden has not announced a delay.",
    body: [
      "For thirteen months, every public document Halden Interactive produced about Emberline II carried the same two words: “Spring 2027.” The presentation the company posted for investors on Sunday morning carries neither of them.",
      "The slide that previously listed the sequel’s release window now describes the game as “in final production,” with no season or date attached. Halden made no announcement about the change and did not address it in the materials. A company spokesperson, asked whether the window still stands, said Halden “will share timing when we are ready to.”",
      "That is not a delay. Publishers revise investor materials for many reasons, and Halden has moved dates into and out of its decks before without changing its plans. In 2024 the company removed a launch month for a different title and then shipped it on schedule.",
      "But the omission was noticed. Within six hours of the deck appearing, the market-implied likelihood that Emberline II slips past June 30 rose from 24% to 76%, the largest single-day move the contract has seen. Trading volume over the same period was roughly eleven times its daily average.",
      "The timing matches; the cause is not established. No other verified development about the game was published today, which makes the presentation the most plausible explanation for the move, but market participants do not report their reasoning and a single document rarely tells the whole story.",
      "What would settle it is an explicit statement. Halden is scheduled to brief investors on Monday, and executives typically take questions on the release slate. The company’s fiscal-year guidance, which assumed Emberline II would ship before the end of June, was left unchanged in Sunday’s presentation.",
      "Emberline, released in 2022, sold more than fourteen million copies and accounts for a significant share of Halden’s catalogue revenue. A sequel that moves out of the fiscal year would shift when that revenue arrives, though not necessarily how much of it there is.",
    ],
    glance: [
      "Halden’s new investor presentation no longer lists a “Spring 2027” window for Emberline II.",
      "The market-implied likelihood of a delay past June 30 rose from 24% to 76% in six hours.",
      "Halden has not announced a delay and left its fiscal-year guidance unchanged.",
      "An investor briefing on Monday is the next scheduled opportunity for clarity.",
    ],
    verified: [
      "The December 27 investor presentation describes Emberline II as “in final production” with no release window.",
      "Halden’s November presentation listed the window as “Spring 2027.”",
      "Fiscal-year guidance was unchanged in the new presentation.",
    ],
    expectations: [
      "The delay contract moved from 24% to 76% between 7:00 and 13:00 UTC.",
      "Volume in that period was about eleven times the contract’s daily average.",
    ],
    uncertain: [
      "Whether the release window has actually changed.",
      "Whether the presentation caused the market move, or only coincided with it.",
      "Whether Halden will address timing at Monday’s briefing.",
    ],
    timeline: [
      { date: "Nov 10, 2025", title: "Halden announces Emberline II for Spring 2027", kind: "fact" },
      { date: "Nov 18, 2026", title: "Quarterly presentation repeats the Spring 2027 window", kind: "fact" },
      { date: "Dec 27, 07:10", title: "New investor presentation omits the release window", detail: "The game is described as “in final production.”", kind: "fact" },
      { date: "Dec 27, 13:00", title: "Market-implied likelihood of a delay reaches 76%", detail: "Up from 24% at the start of the day.", kind: "market" },
      { date: "Dec 28", title: "Halden investor briefing", kind: "upcoming" },
    ],
    milestones: [
      { date: "Mon, Dec 28 · 16:00 UTC", title: "Halden investor briefing and Q&A" },
      { date: "Feb 9, 2027", title: "Halden third-quarter results" },
      { date: "Jun 30, 2027", title: "Delay contract resolves" },
    ],
    sources: [
      { org: "Halden Interactive", title: "Investor presentation, December 2026", date: "Dec 27, 2026", type: "Primary document", supports: "Current description of Emberline II; unchanged guidance" },
      { org: "Halden Interactive", title: "Investor presentation, Q2 FY27", date: "Nov 18, 2026", type: "Primary document", supports: "Previous “Spring 2027” window" },
      { org: "Halden Interactive", title: "Emberline II announcement", date: "Nov 10, 2025", type: "Press release", supports: "Original release window" },
      { org: "Northline Markets", title: "Contract rules and price history", date: "Dec 27, 2026", type: "Market data", supports: "Probability history, volume and resolution terms" },
    ],
    risk: "Low",
  },
  {
    slug: "aster-3-fueling-test",
    category: "Space",
    headline: "Aster-3 clears its final fueling test, keeping a January launch in reach",
    dek: "The lunar lander’s last major ground rehearsal ended without the valve fault that halted the previous attempt.",
    published: "December 27, 2026",
    updated: "Updated 2 hours ago",
    ago: "2 hr ago",
    readMins: 4,
    plate: "launch",
    plateCaption: "Illustration · Tomorrow",
    market: market("mkt-aster", 23, [[720, 49], [400, 52], [170, 58], [60, 60], [20, 63], [3, 70], [0, 71]], {
      question: "Will Aster-3 launch on or before January 31, 2027?",
      label: "Market-implied likelihood of a launch by Jan 31",
      resolves: "Resolves January 31, 2027",
      volume: "$640K traded",
    }),
    marketNote: "Edged higher after Meridian Orbital confirmed the rehearsal met all of its objectives.",
    body: [
      "Meridian Orbital said on Sunday that its Aster-3 lunar lander completed a full fueling rehearsal overnight, the last major ground test standing between the spacecraft and a launch attempt in January.",
      "The rehearsal loaded and drained both propellants on the pad and ran the countdown to T-minus 33 seconds. An earlier attempt on December 11 was stopped when a ground-side valve reported inconsistent pressure; the company replaced the valve and two sensors before trying again.",
      "A launch readiness review is scheduled for Wednesday. Meridian has not set a date, and has said only that it is “working toward the January window,” which opens on the 14th and closes on the 31st.",
      "Aster-3 carries four science instruments and a small rover. If it launches in January it would attempt a landing near the lunar south pole roughly five weeks later.",
    ],
    glance: [
      "Aster-3 completed its full fueling rehearsal with no faults reported.",
      "A launch readiness review is set for Wednesday, December 30.",
      "No launch date has been set; the window runs January 14–31.",
    ],
    verified: [
      "Meridian Orbital confirmed the rehearsal met all objectives.",
      "The December 11 attempt was halted by a ground valve fault that has since been replaced.",
    ],
    expectations: ["The likelihood of a launch by January 31 rose from 58% to 71% over the past week."],
    uncertain: ["Whether the readiness review will set a firm date.", "Weather and range availability inside the window."],
    timeline: [
      { date: "Dec 11", title: "First fueling rehearsal halted by valve fault", kind: "fact" },
      { date: "Dec 19", title: "Valve and two sensors replaced", kind: "fact" },
      { date: "Dec 27", title: "Second rehearsal completes all objectives", kind: "fact" },
      { date: "Dec 30", title: "Launch readiness review", kind: "upcoming" },
    ],
    milestones: [
      { date: "Wed, Dec 30", title: "Launch readiness review" },
      { date: "Jan 14, 2027", title: "Launch window opens" },
    ],
    sources: [
      { org: "Meridian Orbital", title: "Aster-3 mission update no. 41", date: "Dec 27, 2026", type: "Primary statement", supports: "Rehearsal outcome and review date" },
      { org: "Meridian Orbital", title: "Aster-3 mission update no. 38", date: "Dec 12, 2026", type: "Primary statement", supports: "Cause of the first halt" },
    ],
    risk: "Low",
  },
  {
    slug: "orchard-fold-filing",
    category: "Technology",
    headline: "A folding Orchard handset appears in a regulatory filing",
    dek: "The certification covers radio hardware, not a launch date, but it is the first official document to describe the device.",
    published: "December 26, 2026",
    updated: "Updated 5 hours ago",
    ago: "5 hr ago",
    readMins: 3,
    plate: "fold",
    plateCaption: "Illustration · Tomorrow",
    market: market("mkt-orchard", 37, [[720, 38], [300, 41], [100, 43], [24, 44], [20, 62], [8, 69], [0, 71]], {
      question: "Will Orchard release a folding phone before September 30, 2027?",
      label: "Market-implied likelihood of a release by Sept 30",
      resolves: "Resolves September 30, 2027",
      volume: "$2.4M traded",
    }),
    marketNote: "Rose after the certification filing was published. Orchard has not confirmed the product.",
    body: [
      "A radio-equipment certification published on Saturday lists a handset from Orchard with two display dimensions, the first time a folding device from the company has appeared in an official document.",
      "Filings of this kind confirm that hardware exists and has been tested. They do not say when, or whether, a product will be sold. Orchard declined to comment.",
      "Devices typically reach certification between three and seven months before release, though the range is wide and some certified products never ship.",
    ],
    glance: [
      "A certification filing describes an Orchard handset with two display sizes.",
      "The filing does not include a release date. Orchard declined to comment.",
    ],
    verified: ["The filing is published in the regulator’s public database under Orchard’s registrant code."],
    expectations: ["The likelihood of a release by September 30 rose from 44% to 71% in a day."],
    uncertain: ["Whether the device will be sold, and when."],
    timeline: [
      { date: "Dec 26", title: "Certification filing published", kind: "fact" },
      { date: "Dec 26", title: "Market-implied likelihood of release rises to 71%", kind: "market" },
    ],
    milestones: [{ date: "March 2027", title: "Orchard’s usual spring product event (unconfirmed)" }],
    sources: [
      { org: "Radio Equipment Authority", title: "Certification record ORC-2291", date: "Dec 26, 2026", type: "Regulatory filing", supports: "Device description and test dates" },
    ],
    risk: "Low",
  },
  {
    slug: "corvane-two-nanometer",
    category: "Business",
    headline: "Corvane says its two-nanometer line is on schedule. Its suppliers sound less sure",
    dek: "Two equipment makers pushed delivery guidance into the second half, complicating the chipmaker’s June target.",
    published: "December 26, 2026",
    updated: "Updated yesterday",
    ago: "Yesterday",
    readMins: 6,
    plate: "wafer",
    plateCaption: "Illustration · Tomorrow",
    market: market("mkt-corvane", 51, [[720, 66], [400, 64], [170, 61], [80, 60], [40, 56], [0, 54]], {
      question: "Will Corvane begin 2nm volume production by June 30, 2027?",
      label: "Market-implied likelihood of volume production by June 30",
      resolves: "Resolves June 30, 2027",
      volume: "$910K traded",
    }),
    marketNote: "Drifted lower over the week as two suppliers revised delivery guidance.",
    body: [
      "Corvane repeated on Friday that volume production on its two-nanometer process will begin by the end of June. In the same week, two of the companies that build its lithography and deposition tools told their own investors that some deliveries would move into the second half of the year.",
      "Neither supplier named Corvane, and both serve several chipmakers. Corvane said its schedule “does not depend on any single shipment.”",
      "The company is due to report fourth-quarter results on January 2, when it normally updates its process roadmap.",
    ],
    glance: [
      "Corvane reaffirmed a June 30 target for two-nanometer volume production.",
      "Two equipment suppliers moved some deliveries into the second half of 2027.",
      "Neither supplier identified which customers are affected.",
    ],
    verified: ["Corvane’s statement of December 25.", "Supplier guidance changes, as published in their investor updates."],
    expectations: ["The likelihood of volume production by June 30 fell from 61% to 54% over the week."],
    uncertain: ["Whether the delayed deliveries affect Corvane’s line."],
    timeline: [
      { date: "Dec 22", title: "First supplier revises delivery guidance", kind: "fact" },
      { date: "Dec 24", title: "Second supplier revises delivery guidance", kind: "fact" },
      { date: "Dec 25", title: "Corvane reaffirms June target", kind: "fact" },
      { date: "Jan 2", title: "Corvane fourth-quarter results", kind: "upcoming" },
    ],
    milestones: [{ date: "Sat, Jan 2", title: "Corvane fourth-quarter results" }],
    sources: [
      { org: "Corvane", title: "Statement on N2 schedule", date: "Dec 25, 2026", type: "Company statement", supports: "Reaffirmed target" },
      { org: "Lathe Systems", title: "Mid-quarter investor update", date: "Dec 22, 2026", type: "Primary document", supports: "Revised delivery timing" },
    ],
    risk: "Medium",
  },
  {
    slug: "housing-survey-rates",
    category: "Economy",
    headline: "Mortgage rates ease for a third week as lenders price in a January cut",
    dek: "The weekly lender survey put the average thirty-year fixed rate at its lowest level since spring.",
    published: "December 24, 2026",
    updated: "Updated 2 days ago",
    ago: "2 days ago",
    readMins: 4,
    plate: "roofline",
    plateCaption: "Illustration · Tomorrow",
    market: market("mkt-rates", 67, [[720, 44], [400, 51], [170, 60], [60, 63], [0, 64]], {
      question: "Will the central bank lower its policy rate at the January 27 meeting?",
      label: "Market-implied likelihood of a January rate cut",
      resolves: "Resolves January 27, 2027",
      volume: "$5.1M traded",
    }),
    marketNote: "Little changed today. Tuesday’s consumer price report is the next scheduled input.",
    body: [
      "The average rate on a thirty-year fixed mortgage fell for a third consecutive week, according to the national lender survey published on Thursday, reaching its lowest level since April.",
      "Lenders set mortgage rates partly on where they expect policy rates to go. The survey’s authors attributed the decline to “firmer expectations of a reduction in January.”",
      "The consumer price report on Tuesday is the last major data release before the central bank meets.",
    ],
    glance: [
      "Average thirty-year fixed rates fell for a third straight week.",
      "The market-implied likelihood of a January rate cut stands at 64%.",
      "Tuesday’s consumer price report is the next scheduled data point.",
    ],
    verified: ["The weekly survey figures, as published."],
    expectations: ["A January cut is priced at 64%, up from 44% a month ago."],
    uncertain: ["How Tuesday’s inflation data will land."],
    timeline: [
      { date: "Dec 10", title: "Survey shows first weekly decline", kind: "fact" },
      { date: "Dec 24", title: "Third consecutive weekly decline", kind: "fact" },
      { date: "Dec 29", title: "Consumer price report", kind: "upcoming" },
      { date: "Jan 27", title: "Central bank decision", kind: "upcoming" },
    ],
    milestones: [
      { date: "Tue, Dec 29", title: "Consumer price report" },
      { date: "Jan 27, 2027", title: "Central bank rate decision" },
    ],
    sources: [
      { org: "National Lender Survey", title: "Weekly mortgage rate survey", date: "Dec 24, 2026", type: "Dataset", supports: "Rate figures and commentary" },
    ],
    risk: "Medium",
  },
  {
    slug: "lumen-pacifica-review",
    category: "Business",
    headline: "Regulators open an in-depth review of the Lumen Air–Pacifica merger",
    dek: "The second-phase review extends the timeline by up to ninety working days.",
    published: "December 26, 2026",
    updated: "Updated yesterday",
    ago: "Yesterday",
    readMins: 3,
    plate: "runway",
    plateCaption: "Illustration · Tomorrow",
    market: market("mkt-lumen", 83, [[720, 55], [300, 52], [100, 47], [24, 46], [20, 40], [0, 39]], {
      question: "Will the Lumen Air–Pacifica merger be approved by September 30, 2027?",
      label: "Market-implied likelihood of approval by Sept 30",
      resolves: "Resolves September 30, 2027",
      volume: "$420K traded",
    }),
    marketNote: "Fell after the competition authority announced a second-phase review.",
    body: [
      "The competition authority said on Saturday it would open a second-phase review of Lumen Air’s proposed merger with Pacifica Regional, citing overlapping routes at four airports.",
      "A second phase is not a rejection. Roughly half of the transactions that enter one are approved, often with conditions. Both airlines said they would cooperate.",
    ],
    glance: [
      "The merger enters a second-phase review of up to ninety working days.",
      "The authority cited route overlap at four airports.",
    ],
    verified: ["The authority’s published decision to open a second phase."],
    expectations: ["Approval by September 30 is priced at 39%, down from 46%."],
    uncertain: ["Whether the airlines will offer route divestments."],
    timeline: [
      { date: "Sep 3", title: "Merger announced", kind: "fact" },
      { date: "Dec 26", title: "Second-phase review opened", kind: "fact" },
    ],
    milestones: [{ date: "Jan 18, 2027", title: "Deadline for the airlines’ initial submission" }],
    sources: [
      { org: "Competition Authority", title: "Decision to open phase two, case M.4471", date: "Dec 26, 2026", type: "Regulatory decision", supports: "Scope and timeline of the review" },
    ],
    risk: "Medium",
  },
  {
    slug: "long-meridian-july",
    category: "Entertainment",
    headline: "The Long Meridian sequel moves to July, trading places with a rival studio’s release",
    dek: "Two of next summer’s largest films will now open three weeks apart rather than on the same weekend.",
    published: "December 26, 2026",
    updated: "Updated yesterday",
    ago: "Yesterday",
    readMins: 2,
    plate: "screen",
    plateCaption: "Illustration · Tomorrow",
    body: [
      "Arclight Pictures has moved The Long Meridian: Second Light from June 18 to July 9, the studio confirmed, avoiding a shared opening weekend with a competing release.",
      "The studio gave no reason beyond “a stronger corridor.” Production wrapped in October and the change is not related to the film’s completion, a spokesperson said.",
    ],
    glance: ["The sequel now opens July 9, three weeks later than planned.", "The studio says the film is complete."],
    verified: ["Arclight’s updated release calendar."],
    expectations: [],
    uncertain: [],
    timeline: [
      { date: "Dec 26", title: "Release date moved to July 9", kind: "fact" },
      { date: "Jul 9", title: "Theatrical release", kind: "upcoming" },
    ],
    milestones: [{ date: "Jul 9, 2027", title: "Theatrical release" }],
    sources: [{ org: "Arclight Pictures", title: "2027 theatrical calendar", date: "Dec 26, 2026", type: "Company statement", supports: "New release date" }],
    risk: "Low",
  },
  {
    slug: "vent-field-survey",
    category: "Science",
    headline: "A survey vessel maps a hydrothermal vent field larger than any previously charted",
    dek: "Researchers aboard the Calliope spent nineteen days imaging the site, which spans more than six square kilometers.",
    published: "December 25, 2026",
    updated: "Updated 2 days ago",
    ago: "2 days ago",
    readMins: 5,
    plate: "ocean",
    plateCaption: "Illustration · Tomorrow",
    body: [
      "A research expedition has charted a field of hydrothermal vents covering more than six square kilometers of seafloor, the team said in a preliminary cruise report published this week.",
      "The findings have not yet been peer reviewed. The team plans to return with a sampling vehicle in the spring.",
    ],
    glance: ["The vent field covers more than six square kilometers.", "The results are preliminary and not yet peer reviewed."],
    verified: ["The cruise report’s survey extent and imaging dates."],
    expectations: [],
    uncertain: ["Biological findings, pending sampling."],
    timeline: [{ date: "Dec 23", title: "Preliminary cruise report published", kind: "fact" }],
    milestones: [{ date: "April 2027", title: "Planned return expedition" }],
    sources: [{ org: "Calliope Expedition", title: "Preliminary cruise report", date: "Dec 23, 2026", type: "Research report", supports: "Survey extent and methods" }],
    risk: "Low",
  },
];

export const bySlug = (slug: string) => stories.find((s) => s.slug === slug);
export const lead = stories[0];

export const edition = {
  dateLong: "Sunday, December 27",
  greeting: "Good morning",
  summary: "Five developments, three shifting expectations and four events to watch.",
  readMins: 3,
  items: [
    { slug: "emberline-release-window", text: "Halden removes Emberline II’s spring window from its investor deck" },
    { slug: "aster-3-fueling-test", text: "Aster-3 passes its last fueling rehearsal ahead of a January launch" },
    { slug: "orchard-fold-filing", text: "A folding Orchard phone surfaces in a certification filing" },
    { slug: "lumen-pacifica-review", text: "The Lumen–Pacifica merger heads to a second-phase review" },
    { slug: "housing-survey-rates", text: "Mortgage rates fall for a third week" },
  ],
};

export type UpcomingEvent = { day: string; date: string; time: string; title: string; category: Category; slug?: string };

export const upcoming: UpcomingEvent[] = [
  { day: "Mon", date: "28", time: "16:00", title: "Halden investor briefing", category: "Technology", slug: "emberline-release-window" },
  { day: "Tue", date: "29", time: "13:30", title: "Consumer price report", category: "Economy", slug: "housing-survey-rates" },
  { day: "Wed", date: "30", time: "15:00", title: "Aster-3 launch readiness review", category: "Space", slug: "aster-3-fueling-test" },
  { day: "Sat", date: "2", time: "21:00", title: "Corvane fourth-quarter results", category: "Business", slug: "corvane-two-nanometer" },
];

export const week = [
  { day: "Sun", date: "27", today: true },
  { day: "Mon", date: "28" },
  { day: "Tue", date: "29" },
  { day: "Wed", date: "30" },
  { day: "Thu", date: "31" },
  { day: "Fri", date: "1" },
  { day: "Sat", date: "2" },
];

export const defaultFollowing = ["emberline-release-window", "aster-3-fueling-test", "housing-survey-rates"];

export const followUpdates: Record<string, string> = {
  "emberline-release-window": "Release window removed from investor deck",
  "aster-3-fueling-test": "Fueling rehearsal completed",
  "housing-survey-rates": "No new developments since Thursday",
};

export const monitors = [
  {
    objective: "I’m buying a home next year. Tell me what’s moving mortgage rates.",
    status: "1 new development this week",
    latest: "Rates eased for a third week; Tuesday’s price report is next.",
    slug: "housing-survey-rates",
  },
  {
    objective: "Credible evidence about next-generation consoles.",
    status: "Nothing new in 12 days",
    latest: "No verified developments. Two unconfirmed reports were set aside.",
    slug: undefined,
  },
];

export const categories: Category[] = ["Technology", "Business", "Economy", "Science", "Space", "Entertainment"];
