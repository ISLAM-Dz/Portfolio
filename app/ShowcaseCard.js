"use client";
import { memo, useCallback } from "react";
import { Plus, ArrowUpRight } from "lucide-react";

/**
 * A project card that opens into a case-study summary.
 * Open state is owned by the parent so only one card is open at a time.
 * Height animation uses a CSS grid-rows transition (no JS measuring), and the
 * overview / chips / description sharpen out of a blur in a staggered sequence.
 */
function ShowcaseCard({ project, open, onToggle, children }) {
  const { number, title, type, category, status, overview, description, stack, href } = project;
  const panelId = `case-${number}`;
  const titleId = `case-title-${number}`;

  const toggle = useCallback(() => onToggle(number), [onToggle, number]);
  const onKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape" && open) {
        e.stopPropagation();
        onToggle(number);
      }
    },
    [open, onToggle, number]
  );

  return (
    <article className={`showcase${open ? " is-open" : ""}`} onKeyDown={onKeyDown}>
      <div className="sc-stage">
        <div className="sc-media" aria-hidden="true">
          <div className="sc-art">{children}</div>
          <div className="sc-shade" />
          <span className="sc-index">{number}</span>
          <span className="sc-status">{status}</span>
        </div>

        {/* Progressive blur under the title: stacked, masked backdrop blurs */}
        <div className="sc-foot" aria-hidden="true">
          <i /><i /><i /><i />
        </div>

        <div className="sc-head">
          <span className="sc-meta">{category}</span>
          <h3 className="sc-title" id={titleId}>{title}</h3>
          <span className="sc-type">{type}</span>
        </div>

        <span className="sc-cue" aria-hidden="true">
          <Plus size={16} strokeWidth={1.5} />
        </span>

        <button
          type="button"
          className="sc-trigger"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${title} — case study`}
          onClick={toggle}
        />
      </div>

      <div className="sc-panel" id={panelId} role="region" aria-labelledby={titleId}>
        <div className="sc-panel-inner" inert={!open}>
          <div className="sc-body">
            <div className="sc-rv" style={{ "--i": 0 }}>
              <span className="sc-label">OVERVIEW</span>
              <p className="sc-overview">{overview}</p>
            </div>
            <ul className="sc-chips sc-rv" style={{ "--i": 1 }} aria-label="Technologies">
              {stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="sc-rv" style={{ "--i": 2 }}>
              <span className="sc-label">DESCRIPTION</span>
              <p className="sc-desc">{description}</p>
            </div>
            {href && (
              <a className="sc-action sc-rv" style={{ "--i": 3 }} href={href} target="_blank" rel="noreferrer">
                Explore project <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default memo(ShowcaseCard);
