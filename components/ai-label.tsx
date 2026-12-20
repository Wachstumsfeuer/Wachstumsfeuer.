export function AiLabel({compact = false}: {compact?: boolean}) {
  // The full disclosure is also in the image alt text or the button's name.
  return (
    <span aria-hidden="true" className={compact
      ? "pointer-events-none absolute bottom-0.5 left-0.5 rounded bg-black/90 px-1 text-[11px] font-bold leading-4 text-white"
      : "pointer-events-none absolute bottom-4 left-3 rounded-full bg-black/90 px-3 py-1.5 text-xs font-bold tracking-wide text-white ring-1 ring-white/40"
    }>
      {compact ? "KI" : "KI-generiert"}
    </span>
  );
}
