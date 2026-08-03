import { useEffect, useId, useRef, useState } from "react";
import { getGlossaryTerm } from "../content/glossaryTerms.js";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function TechnicalTerm({ id, term, children, context }) {
  const entry = getGlossaryTerm(id);
  const generatedId = useId();
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0, placement: "below" });

  useEffect(() => {
    if (!open || !buttonRef.current) return undefined;

    function updatePosition() {
      const rect = buttonRef.current.getBoundingClientRect();
      const tooltipWidth = Math.min(320, window.innerWidth - 32);
      const left = clamp(rect.left + rect.width / 2, 16 + tooltipWidth / 2, window.innerWidth - 16 - tooltipWidth / 2);
      const spaceBelow = window.innerHeight - rect.bottom;
      const placement = spaceBelow > 180 || rect.top < spaceBelow ? "below" : "above";
      const top = placement === "below" ? rect.bottom + 10 : Math.max(12, rect.top - 10);
      setPosition({ left, top, placement });
    }

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    function onPointerDown(event) {
      if (wrapperRef.current?.contains(event.target)) return;
      setOpen(false);
      setPinned(false);
    }

    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      setOpen(false);
      setPinned(false);
      buttonRef.current?.focus();
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!entry) return children || term || null;

  const label = children || term || entry.label;
  const tooltipId = `${generatedId}-definition`;
  const projectContext = context || entry.projectContext;

  function showTransient() {
    setOpen(true);
  }

  function hideTransient() {
    if (!pinned && !wrapperRef.current?.contains(document.activeElement)) {
      setOpen(false);
    }
  }

  function togglePinned() {
    setOpen((current) => !current || !pinned);
    setPinned((current) => !current);
  }

  return (
    <span
      className="technical-term-wrap"
      ref={wrapperRef}
      onMouseEnter={showTransient}
      onMouseLeave={hideTransient}
      onBlur={(event) => {
        if (!pinned && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="technical-term"
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onFocus={showTransient}
        onClick={togglePinned}
      >
        {label}
      </button>
      {open ? (
        <span
          id={tooltipId}
          role="tooltip"
          className={`technical-term-popover technical-term-popover-${position.placement}`}
          style={{ left: `${position.left}px`, top: `${position.top}px` }}
        >
          <span className="technical-term-popover-title">{entry.label}</span>
          <span>{entry.definition}</span>
          {projectContext ? <span className="technical-term-context">{projectContext}</span> : null}
          <button
            type="button"
            className="technical-term-close"
            onClick={() => {
              setOpen(false);
              setPinned(false);
              buttonRef.current?.focus();
            }}
          >
            Close
          </button>
        </span>
      ) : null}
    </span>
  );
}
