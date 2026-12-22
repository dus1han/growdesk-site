import { Fragment } from "react";

/**
 * Splits text into masked words so PageMotion can slide them up. Each word is
 * aria-hidden; the heading carries the full sentence as its aria-label.
 * The space goes BETWEEN the masks: inside an inline-block it would collapse.
 */
export function Words({ text, className }: { text: string; className?: string }) {
  return text
    .split(" ")
    .filter(Boolean)
    .map((word, i) => (
      <Fragment key={i}>
        <span className="w" aria-hidden="true">
          <span data-word className={className}>
            {word}
          </span>
        </span>{" "}
      </Fragment>
    ));
}
