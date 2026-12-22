import { SectionHead } from "./SectionHead";

export function Why() {
  return (
    <section id="why" className="dark">
      <div className="wrap">
        <SectionHead
          eyebrow="Why GrowDesk"
          title="Why teams choose GrowDesk"
          lead="One platform that remembers every customer, tells you who to reach next, and keeps your whole team in step."
        />
        <div className="bento">
          <div className="bt ai">
            <span className="badge">AI</span>
            <h3>AI that tells you who to reach next</h3>
            <p>It reads customer history and chat summaries and suggests personal follow-ups.</p>
            <div className="aiui" aria-hidden="true">
              <div className="ask">
                <span className="typing">Who should I follow up with?</span>
              </div>
              <div className="res r1">
                <i className="av" />
                <span className="ln w1" />
                <em>Quiet 3 months</em>
              </div>
              <div className="res r2">
                <i className="av" />
                <span className="ln w2" />
                <em>Asked, didn&apos;t book</em>
              </div>
              <div className="res r3">
                <i className="av" />
                <span className="ln w3" />
                <em>Due to return</em>
              </div>
            </div>
          </div>
          <div className="bt chat">
            <h3>Built to work with Growchat</h3>
            <p>Chat bookings land in your calendar automatically, after a check that the time is free.</p>
            <div className="flowui" aria-hidden="true">
              <span className="bub">Can I book Thursday?</span>
              <span className="arr">→</span>
              <span className="slot">
                Thu 4:00 <b>✓ Booked</b>
              </span>
            </div>
          </div>
          <div className="bt prof">
            <h3>One profile per customer</h3>
            <p>Contact details, history, notes, bookings and payments, all together.</p>
            <div className="profui" aria-hidden="true">
              <i className="av big" />
              <span className="ln w2" />
              <span className="ln w3" />
            </div>
          </div>
          <div className="bt fu">
            <h3>Follow-ups where customers are</h3>
            <p>Sequences on WhatsApp and Growchat, with a dashboard of what&apos;s due and overdue.</p>
            <div className="fuui" aria-hidden="true">
              <span className="wa">Hi! Just checking in…</span>
              <span className="chip o">Due today</span>
            </div>
          </div>
          <div className="bt rem">
            <h3>Automatic booking reminders</h3>
            <p>A reminder goes out as soon as a booking is made, so fewer customers forget.</p>
            <div className="bell" aria-hidden="true">
              <span className="ring" />
              <span className="ring r2" />
              <b>🔔</b>
            </div>
          </div>
          <div className="bt team">
            <h3>Your whole team, one system</h3>
            <p>Give multiple employees their own access, so everyone works from the same customer data.</p>
            <div className="stack" aria-hidden="true">
              <i className="av a1" />
              <i className="av a2" />
              <i className="av a3" />
              <i className="av a4">+</i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
