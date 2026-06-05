interface SectionLabelProps {
  text: string;
  className?: string;
}

export function SectionLabel({ text, className = '' }: SectionLabelProps) {
  return (
    <span className={`section-label block mb-3 ${className}`}>{text}</span>
  );
}
