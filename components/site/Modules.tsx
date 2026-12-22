import Image from "next/image";
import { SectionHead } from "./SectionHead";

const modules = [
  {
    img: "/img/customers.webp",
    alt: "GrowDesk customer profile with activity timeline and payment summary",
    title: "Every customer, one complete profile",
    body: "Keep contact details, history, notes, bookings and payments together, so your whole team sees the full story.",
    cta: "Explore customer profiles",
  },
  {
    img: "/img/follow-ups.webp",
    alt: "GrowDesk follow-ups dashboard showing who is due today",
    title: "Never miss a follow-up",
    body: "Create sequences, follow up on WhatsApp and Growchat, and see what's due or overdue in your dashboard.",
    cta: "Explore follow-ups",
  },
  {
    img: "/img/calendar.webp",
    alt: "GrowDesk booking calendar with a new booking from the WhatsApp bot",
    title: "Bookings without the back-and-forth",
    body: "One shared calendar that checks availability first, with Growchat bookings added automatically.",
    cta: "Explore the booking calendar",
  },
  {
    img: "/img/payments.webp",
    alt: "GrowDesk payments overview with collected and outstanding amounts",
    title: "Know exactly who has paid",
    body: "Payment details are recorded on every booking and customer profile, with no spreadsheet needed.",
    cta: "Explore payments",
  },
];

export function Modules() {
  return (
    <section id="modules">
      <div className="wrap">
        <SectionHead
          eyebrow="Modules"
          title="How can a CRM help your business?"
          lead="Four modules that work together, so every customer, follow-up, booking and payment lives in one place."
        />
        <div className="mods">
          {modules.map((m) => (
            <a className="mod" href="#modules" key={m.img}>
              <div className="mimg">
                <span className="mpar">
                  <Image src={m.img} alt={m.alt} width={1440} height={900} sizes="(max-width: 820px) 100vw, 540px" />
                </span>
              </div>
              <div className="mbody">
                <h3>{m.title}</h3>
                <p>{m.body}</p>
                <span className="mcta">{m.cta}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
