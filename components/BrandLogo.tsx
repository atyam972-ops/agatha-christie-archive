type BrandLogoProps = {
  variant?: 'ink' | 'light';
  className?: string;
};

export function BrandLogo({ variant = 'ink', className = '' }: BrandLogoProps) {
  return (
    <svg
      className={`brand-logo brand-logo-${variant}${className ? ` ${className}` : ''}`}
      viewBox="0 0 180 64"
      role="img"
      aria-label="Agatha Christie — Book Archive"
    >
      <text x="90" y="24" textAnchor="middle" className="brand-logo-name">
        AGATHA
      </text>
      <text x="90" y="47" textAnchor="middle" className="brand-logo-name">
        CHRISTIE
      </text>
      <text x="90" y="60" textAnchor="middle" className="brand-logo-sub">
        BOOK ARCHIVE
      </text>
    </svg>
  );
}
