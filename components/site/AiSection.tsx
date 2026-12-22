import { SectionHead } from "./SectionHead";

const ticks = [
  ["Find the right people in seconds", "Ask in plain language and get a list from past customers and recent chats."],
  ["Re-engage leads who didn't book", "The AI checks what each lead asked about in chat and suggests a follow-up that fits them."],
  ["Win back customers who've gone quiet", "See who is due to return and who hasn't been in touch."],
];

export function AiSection() {
  return (
    <section id="ai">
      <div className="wrap split">
        <div>
          <SectionHead
            center={false}
            eyebrow="GrowDesk AI"
            title="Turn past customers and cold leads into your next bookings."
            lead="The AI agent reads your customer history and chat summaries, then suggests who to follow up with and how, so leads who didn't book get a personal message instead of silence."
          />
          <ul className="ticks">
            {ticks.map(([b, s]) => (
              <li key={b} data-reveal>
                <b>{b}</b>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="aipanel" aria-label="Example of what GrowDesk AI does (sample data)">
          <div className="step">
            <span className="sn">1</span>You ask in plain language
          </div>
          <div className="aq">
            <span className="spark">✦</span> Who hasn&apos;t booked in the last 3 months?
          </div>

          <div className="step">
            <span className="sn">2</span>AI reads your records and chat summaries
          </div>
          <div className="aread">
            <span className="src">Customer history</span>
            <span className="src">Chat summaries</span>
            <span className="src">Booking dates</span>
          </div>

          <div className="step">
            <span className="sn">3</span>It lists who to reach, and why
          </div>
          <div className="alist">
            <div className="arow">
              <i className="av" />
              <b>Sara</b>
              <em>Quiet for 3 months</em>
            </div>
            <div className="arow sel">
              <i className="av" />
              <b>Layla</b>
              <em>Asked about pricing, didn&apos;t book</em>
            </div>
            <div className="arow">
              <i className="av" />
              <b>Noor</b>
              <em>Due to return</em>
            </div>
          </div>

          <div className="step">
            <span className="sn">4</span>And suggests what to say
          </div>
          <div className="asug">
            <small>Suggested follow-up for Layla · from her chat summary</small>
            <p>&quot;Hi Layla, you asked about pricing last week. We have a few slots open this week. Would you like me to book one for you?&quot;</p>
            <span className="ause">Use this message</span>
          </div>
          <div className="anote">Sample data for illustration</div>
        </div>
      </div>
    </section>
  );
}
