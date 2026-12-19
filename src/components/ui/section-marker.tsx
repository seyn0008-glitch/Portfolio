type SectionMarkerProps = {
  className?: string;
};

export function SectionMarker({ className }: SectionMarkerProps) {
  return (
    <span
      aria-hidden="true"
      className={["section-marker", className].filter(Boolean).join(" ")}
    />
  );
}
