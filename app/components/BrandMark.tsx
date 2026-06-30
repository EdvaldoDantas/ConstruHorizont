type BrandMarkProps = {
  className?: string;
  showSubtitle?: boolean;
};

export function BrandMark({
  className = "",
  showSubtitle = true,
}: BrandMarkProps) {
  return (
    <a href="#home" className={`flex items-center gap-3 ${className}`.trim()}>
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-secondary/10 text-brand-secondary">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M4 20V9.5L12 4l8 5.5V20"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 20v-5h6v5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <span className="block text-lg font-bold tracking-tighter text-brand-primary">
          CONSTRU<span className="text-brand-secondary">HORIZONT</span>
        </span>
        {showSubtitle ? (
          <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-500">
            Fiscalização e Arquitetura
          </span>
        ) : null}
      </div>
    </a>
  );
}
