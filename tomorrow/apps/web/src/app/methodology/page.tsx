import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GATE, TRIGGER, WEIGHTS } from "@/lib/live/rank";
import { TOPIC_IMPORTANCE } from "@/data/importance";

export const metadata = { title: "How ranking works" };

export default function Methodology() {
  return (
    <>
      <div className="page-sky">
        <SiteHeader />
        <div className="wrap page-head">
          <p className="eyebrow">Methodology</p>
          <h1>How ranking works</h1>
          <p>What decides which questions reach the live front page, and in what order. These rules are a first version and will change as they are tested.</p>
        </div>
      </div>
      <main className="wrap page-body method">
        <section>
          <h2 className="section-h">1. The quality gate</h2>
          <p>A question is dropped before scoring if any of these is true. However far a thin market moves, it does not appear.</p>
          <ul>
            <li>Less than ${GATE.minLiquidity.toLocaleString("en-US")} resting in its order book.</li>
            <li>More than {GATE.maxSpread * 100} points between the best bid and ask.</li>
            <li>Less than ${GATE.minVolume24h.toLocaleString("en-US")} traded in the past day.</li>
            <li>
              A price below {GATE.minPrice * 100}% or above {GATE.maxPrice * 100}%, where the outcome is all but settled.
            </li>
            <li>It is past its resolution date.</li>
            <li>It is sports, esports, a crypto price bet, a count of someone’s posts, or gossip about private conduct.</li>
          </ul>
        </section>
        <section>
          <h2 className="section-h">2. The score</h2>
          <p>Each remaining question is scored out of 100 from five parts.</p>
          <table className="qtable method-table">
            <thead>
              <tr>
                <th scope="col">Part</th>
                <th scope="col" className="num">Weight</th>
                <th scope="col">How it is measured today</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Public importance</td>
                <td className="num">{WEIGHTS.importance}</td>
                <td>A provisional value from the question’s topic, which an editor can override with a stated reason. This is a judgment, and the weakest part of the current system.</td>
              </tr>
              <tr>
                <td>Verified evidence</td>
                <td className="num">{WEIGHTS.evidence}</td>
                <td>Always zero for now. Tomorrow does not yet research why a market moved, so no question can earn these points and the highest possible score is 75.</td>
              </tr>
              <tr>
                <td>Market movement</td>
                <td className="num">{WEIGHTS.movement}</td>
                <td>
                  Half is the size of today’s move ({TRIGGER.dayPts} points earns full marks). Half is that move compared with the market’s own typical day. A move the past hour has mostly undone counts for half. Unusually
                  heavy trading adds a little.
                </td>
              </tr>
              <tr>
                <td>Recency</td>
                <td className="num">{WEIGHTS.recency}</td>
                <td>Highest when the price changed in the past hour, lower for a move earlier today or this week, with a small addition when the question resolves within seven days.</td>
              </tr>
              <tr>
                <td>Market quality</td>
                <td className="num">{WEIGHTS.quality}</td>
                <td>How deep the order book is and how narrow the spread.</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section>
          <h2 className="section-h">3. Provisional importance by topic</h2>
          <ul className="method-topics">
            {Object.entries(TOPIC_IMPORTANCE)
              .sort((a, b) => b[1] - a[1])
              .map(([t, v]) => (
                <li key={t}>
                  <strong>{v}</strong> {t}
                </li>
              ))}
          </ul>
        </section>
        <section>
          <h2 className="section-h">4. Arranging the page</h2>
          <ul>
            <li>One question per event: the highest-scoring one.</li>
            <li>The top seven places hold at most two questions from any one topic.</li>
            <li>“Changing expectations” lists the largest sustained moves of three points or more, on markets that passed the gate.</li>
            <li>The page is the same for every reader. It is not personalized.</li>
          </ul>
        </section>
        <section>
          <h2 className="section-h">5. Research candidates</h2>
          <p>
            A question becomes a candidate for research when it moves {TRIGGER.hourPts} points in an hour or {TRIGGER.dayPts} in a day and holds, or trades at {TRIGGER.volumeMultiple} times its daily average. A candidate is a
            prompt to investigate. It is never published as a story on its own.
          </p>
        </section>
        <section>
          <h2 className="section-h">6. Known limits</h2>
          <ul>
            <li>One data provider. A second would allow cross-checking.</li>
            <li>“Typical day” is estimated from the provider’s weekly figure until Tomorrow has collected four days of its own price history for a market.</li>
            <li>Topic comes from the provider’s tags, which are sometimes wrong or missing.</li>
            <li>Important news that has no market does not appear here at all.</li>
            <li>The weights are starting assumptions. They have not been tested against editors’ or readers’ judgments.</li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
