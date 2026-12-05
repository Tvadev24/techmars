import { cn } from "@/app/core/lib/cn";

export function Logo({
  height = 44,
  priority = false,
  className,
  light = false,
}: {
  /** Rendered height of the wordmark in pixels. */
  height?: number;
  priority?: boolean;
  className?: string;
  light?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center shrink-0 select-none",
        light
          ? "relative rounded-xl bg-white px-3.5 py-2 shadow-md border border-white/20"
          : "bg-transparent mix-blend-multiply",
        className,
      )}
      style={{ height: light ? height + 16 : height }}
    >
      <img
        src="/logo.jpeg"
        alt="Techmars"
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "h-full w-auto object-contain",
          !light && "brightness-[1.03] contrast-[1.04]",
        )}
      />
    </span>
  );
}
