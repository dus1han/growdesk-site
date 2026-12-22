import { site } from "@/lib/site";
import { VideoBox } from "./VideoBox";
import { Words } from "./Words";

const headline = "The AI-powered CRM that manages every customer touchpoint and grows lifetime value.";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <span className="pill">
            <i />
            Connected with Growchat
          </span>
          <h1 aria-label={headline}>
            <Words text="The" />
            <Words text="AI-powered CRM" className="grad" />
            <Words text="that manages every customer touchpoint and grows lifetime value." />
          </h1>
          <p className="sub">
            Create customer profiles, manage follow-ups, bookings and payments in one place, and let AI show you who to reach next.
          </p>
          <div className="cta-row">
            <a className="btn" href="#trial" data-trial>
              Start for free →
            </a>
            <a className="btn ghost" href="#demo">
              ▶ Watch demo
            </a>
          </div>
        </div>
        <div className="hero-media">
          <VideoBox id="hero-video" className="hero-video" url={site.videos.hero} placeholder="Intro video: CRM and AI agents" eager />
        </div>
      </div>
    </section>
  );
}
