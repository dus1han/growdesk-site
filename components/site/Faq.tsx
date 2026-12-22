import type { ReactNode } from "react";

const faqs: [string, ReactNode][] = [
  ["What is GrowDesk?", "GrowDesk is an AI-powered CRM that stores your customer data, profiles, follow-ups, bookings and payment details in one place, so you can build lasting customer relationships."],
  ["How does the AI work?", "GrowDesk's AI reads your past customer records and gives you lists on request. For example, ask for customers who haven't booked in the last 3 months and you get the list."],
  ["How does GrowDesk work with Growchat?", "When a customer books through your Growchat chatbot, GrowDesk checks that the time is free, creates the booking in your calendar and updates the payment details."],
  ["How are follow-ups sent?", "You create follow-up sequences, and your team sends them through WhatsApp and Growchat. Your dashboard shows what's due and what's overdue."],
  ["Will customers get booking reminders?", "Yes. Once a booking is made, a reminder goes out automatically."],
  ["Can my whole team use it?", "Yes. You can give multiple employees access."],
  ["How do I start the free trial?", 'Click "Book a free trial" to get started. The trial lasts one week and a card is required.'],
  ["How much does it cost?", <>See our <a href="#pricing">pricing page</a> for packages.</>],
  ["Is my customer data secure?", "Yes. We use advanced encryption tools to protect your data."],
];

export function Faq() {
  return (
    <section id="faq" className="alt">
      <div className="wrap">
        <div className="center">
          <div className="eyebrow" data-reveal>
            FAQ
          </div>
          <h2 data-reveal>Frequently asked questions</h2>
        </div>
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
