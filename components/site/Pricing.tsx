import { SectionHead } from "./SectionHead";

const included = [
  "Customer profiles and a central data store",
  "Follow-up sequences on WhatsApp and Growchat",
  "Dashboard of what's due and overdue",
  "Booking calendar that checks availability first",
  "Growchat auto-booking, with payment details updated",
  "Automatic booking reminders",
  "Payments recorded on every booking and profile",
  "GrowDesk AI: customer lists and personal follow-up suggestions",
  "Multi-user access for your employees",
];

export function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="wrap">
        <SectionHead
          eyebrow="Pricing"
          title="One plan. Everything included."
          lead="Start with a one-week free trial and see GrowDesk with your own customers."
        />
        <div className="pcard">
          <div className="pleft">
            <span className="pbadge">GrowDesk</span>
            <div className="price">
              <small>AED</small>
              <b data-count="449">449</b>
              <span>/ month</span>
            </div>
            <p>Every module, GrowDesk AI and your whole team, in one plan.</p>
            <a className="btn light" href="#trial" data-trial>
              Book a free trial →
            </a>
            <div className="pnote">1-week free trial · Card required</div>
          </div>
          <div className="pright">
            <h3>What&apos;s included</h3>
            <ul className="pfeat">
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
