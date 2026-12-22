import type { ReactNode } from "react";

/** Eyebrow, heading and lead, revealed together by PageMotion. */
export function SectionHead({ eyebrow, title, lead, center = true }: { eyebrow: string; title: string; lead?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "center" : undefined}>
      <div className="eyebrow" data-reveal>
        {eyebrow}
      </div>
      <h2 data-reveal>{title}</h2>
      {lead ? (
        <p className="lead" data-reveal>
          {lead}
        </p>
      ) : null}
    </div>
  );
}
