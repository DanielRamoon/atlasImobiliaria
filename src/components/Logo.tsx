type LogoProps = {
  className?: string;
  invert?: boolean;
};

export function Logo({ className = "", invert = false }: LogoProps) {
  const color = invert ? "text-white" : "text-ink";

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${color} ${className}`}
      aria-label="Atlas Imobiliária"
      role="img"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
        fill="none"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M6 34V12l14-8 14 8v22"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M15 34V20h10v14"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="13" r="1.6" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.25rem] tracking-[0.04em] sm:text-[1.35rem]">
          Atlas
        </span>
        <span className="mt-0.5 text-[0.65rem] font-medium uppercase tracking-[0.18em] opacity-80">
          Imobiliária
        </span>
      </span>
    </span>
  );
}
