"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Fields = { name: string; business: string; email: string; whatsapp: string };

/** Lenis listens for these to pause smooth scrolling behind the dialog. */
const setScrollLocked = (locked: boolean) => window.dispatchEvent(new Event(locked ? "growdesk:lock" : "growdesk:unlock"));

/**
 * Free-trial dialog. Any element with `data-trial` opens it; clicks are caught
 * in the capture phase so neither the browser nor Lenis also scrolls to #trial.
 */
export function TrialModal() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [fallback, setFallback] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ who: string; viaWhatsapp: boolean } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setError("");
    setFallback("");
    setSent(null);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as Element | null)?.closest?.("[data-trial]");
      if (!trigger) return;
      e.preventDefault();
      e.stopPropagation();
      show();
    };
    document.addEventListener("click", onClick, true);
    if (location.hash === "#start") show();
    return () => document.removeEventListener("click", onClick, true);
  }, [show]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    setScrollLocked(true);
    const t = window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      setScrollLocked(false);
    };
  }, [open, close]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError("");
    setFallback("");
    const f = new FormData(e.currentTarget);
    if (f.get("company_website")) return; // spam trap
    const d: Fields = {
      name: String(f.get("name") ?? "").trim(),
      business: String(f.get("business") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      whatsapp: String(f.get("whatsapp") ?? "").trim(),
    };
    if (!d.name || !d.business || !d.email || !d.whatsapp) return setError("Please fill in all the fields.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return setError("Please enter a valid email address.");
    if (d.whatsapp.replace(/\D/g, "").length < 7) return setError("Please enter a valid phone or WhatsApp number.");

    const who = d.name.split(" ")[0];
    const msg = `Hi, I'd like to start a GrowDesk free trial.\nName: ${d.name}\nBusiness: ${d.business}\nEmail: ${d.email}\nPhone/WhatsApp: ${d.whatsapp}`;
    const url = `https://wa.me/${site.trial.whatsapp}?text=${encodeURIComponent(msg)}`;

    if (!site.trial.formEndpoint) {
      const w = window.open(url, "_blank");
      if (w) w.opener = null;
      else location.href = url;
      setSent({ who, viaWhatsapp: true });
      e.currentTarget.reset();
      return;
    }

    const form = e.currentTarget;
    setSending(true);
    try {
      const r = await fetch(site.trial.formEndpoint, {
        method: "POST",
        // Accept: JSON makes Formspree answer with a status instead of redirecting to its own page.
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, _subject: `GrowDesk free trial: ${d.business}` }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setSent({ who, viaWhatsapp: false });
      form.reset();
    } catch {
      // Don't lose the lead: offer WhatsApp with the details already filled in.
      setError("We couldn't send your details just now.");
      setFallback(url);
    } finally {
      setSending(false);
    }
  }

  if (!open) return null;

  return (
    <div className="modal" id="trial-modal" role="dialog" aria-modal="true" aria-labelledby="tm-title" data-lenis-prevent>
      <div className="mback" onClick={close} />
      <div className="mcard">
        <button className="mclose" type="button" aria-label="Close" onClick={close}>
          &times;
        </button>
        {sent ? (
          <div className="mthanks">
            <div className="tick">✓</div>
            <h2 id="tm-title">Thank you, {sent.who}!</h2>
            <p className="msub">
              {sent.viaWhatsapp
                ? "WhatsApp has opened with your details. Press send and we'll set up your free trial."
                : "We've received your details and will be in touch soon to set up your free trial."}
            </p>
            <button className="btn" type="button" onClick={close}>
              Done
            </button>
          </div>
        ) : (
          <div className="mform">
            <span className="pbadge2">1-week free trial</span>
            <h2 id="tm-title">Start your free trial</h2>
            <p className="msub">Tell us a little about you and your business, and we&apos;ll get your trial set up.</p>
            <form id="trial-form" ref={formRef} noValidate onSubmit={submit}>
              <div className="frow">
                <label>
                  Your name
                  <input name="name" type="text" autoComplete="name" placeholder="Full name" required />
                </label>
                <label>
                  Business name
                  <input name="business" type="text" autoComplete="organization" placeholder="Your business" required />
                </label>
              </div>
              <label>
                Work email
                <input name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
              </label>
              <label>
                Phone / WhatsApp number
                <input name="whatsapp" type="tel" autoComplete="tel" placeholder="+971 50 000 0000" required />
              </label>
              <input className="hp" name="company_website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {error ? (
                <div className="ferr" role="alert">
                  {error}
                  {fallback ? (
                    <>
                      {" "}
                      <a href={fallback} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 600 }}>
                        Send them on WhatsApp instead
                      </a>
                    </>
                  ) : null}
                </div>
              ) : null}
              <button className="btn fsubmit" type="submit" disabled={sending} aria-busy={sending}>
                {sending ? "Sending…" : "Start free trial →"}
              </button>
              <p className="fine">
                1-week free trial · Card required.
                {site.trial.formEndpoint ? null : " Your details open in WhatsApp so you can send them to us."}
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
