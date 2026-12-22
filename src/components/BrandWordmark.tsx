interface BrandWordmarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  accentTop?: boolean;
}

const sizeStyles: Record<
  NonNullable<BrandWordmarkProps["size"]>,
  { top: string; bottom: string; gap: string }
> = {
  sm: {
    top: "text-[10px] sm:text-[11px] tracking-[0.42em] pl-[0.42em]",
    bottom: "text-[18px] sm:text-[21px] leading-[1.05] tracking-[-0.01em]",
    gap: "gap-1",
  },
  md: {
    top: "text-[11px] sm:text-[12px] tracking-[0.42em] pl-[0.42em]",
    bottom: "text-[28px] sm:text-[34px] leading-[1.02] tracking-[-0.015em]",
    gap: "gap-2",
  },
  lg: {
    top: "text-[12px] sm:text-[13px] md:text-[14px] tracking-[0.42em] pl-[0.42em]",
    bottom:
      "text-[44px] sm:text-[64px] md:text-[80px] lg:text-[96px] leading-[0.98] tracking-[-0.02em]",
    gap: "gap-3 sm:gap-4",
  },
};

export function BrandWordmark({
  size = "md",
  className = "",
  accentTop = false,
}: BrandWordmarkProps) {
  const styles = sizeStyles[size];

  return (
    <span
      className={`inline-flex flex-col items-center text-center select-none ${styles.gap} ${className}`}
    >
      <span
        className={`font-sans font-light uppercase whitespace-nowrap ${styles.top} ${
          accentTop ? "text-[var(--accent)]" : "opacity-85"
        }`}
      >
        SAFEENA
      </span>
      <span
        className={`font-serif font-normal whitespace-nowrap ${styles.bottom}`}
      >
        The Pastry Chef
      </span>
    </span>
  );
}
