import { SectionHead } from "./SectionHead";

const steps = [
  ["Bring in your customers", "Add your contacts and build their profiles."],
  ["Connect Growchat", "Chat bookings flow into your calendar, and reminders go out."],
  ["Follow up and grow", "Use AI lists and follow-up sequences to keep customers coming back."],
];

export function HowItWorks() {
  return (
    <section id="how">
      <div className="wrap">
        <SectionHead eyebrow="How it works" title="Up and running in three steps." />
        <div className="flow">
          {steps.map(([title, body], i) => (
            <div className="card" key={title}>
              <div className="ico">{i + 1}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
