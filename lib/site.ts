/**
 * Public origin, baked in at build time from the SITE_URL build arg / repository
 * variable (see docs/deployment.md). Only a real https hostname is indexable —
 * an IP preview must never compete with the real domain in search.
 */
const origin = (process.env.SITE_URL ?? "").replace(/\/+$/, "");
export const siteUrl = origin || undefined;
export const indexable = /^https:\/\/[^/]+\.[^/]+/.test(origin) && !/^https:\/\/\d{1,3}(\.\d{1,3}){3}(:|\/|$)/.test(origin);

/** Site-wide copy and settings. Change destinations here, not in the components. */
export const site = {
  title: "GrowDesk CRM — The AI-powered CRM that manages every customer touchpoint and grows lifetime value",
  shareTitle: "GrowDesk CRM — the AI-powered CRM that grows customer lifetime value",
  description:
    "GrowDesk is an AI-powered CRM that keeps customer data, follow-ups, bookings and payments in one place, connected with Growchat.",
  tagline: "The AI-powered CRM that manages every customer touchpoint and grows lifetime value.",

  nav: [
    { label: "Modules", href: "#modules" },
    { label: "GrowDesk AI", href: "#ai" },
    { label: "Why GrowDesk", href: "#why" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],

  /**
   * Videos: a YouTube link, a Vimeo link, or a direct .mp4/.webm URL.
   * Empty keeps the placeholder. "hero" sits next to the headline; "demo" is the product tour.
   */
  videos: { hero: "https://youtu.be/BYFhlwrsMDg", demo: "https://youtu.be/BYFhlwrsMDg" },

  trial: {
    /**
     * Where trial signups go: a URL that accepts a JSON POST (name, business,
     * email, whatsapp). Currently Formspree, which emails each signup. If this
     * is emptied, the form falls back to opening WhatsApp with the details.
     */
    formEndpoint: "https://formspree.io/f/mwlbrgpb",
    /** WhatsApp number (digits only, with country code): fallback when the endpoint fails or is unset. */
    whatsapp: "971508836296",
  },
} as const;
