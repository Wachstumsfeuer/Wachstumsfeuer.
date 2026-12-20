export function AiLabel({compact = false}: {compact?: boolean}) {
  return (
    <span className="block text-center text-xs font-normal italic leading-5 text-[#555d58]">
      {compact ? "KI" : "KI-generierte Produktvisualisierung"}
    </span>
  );
}
