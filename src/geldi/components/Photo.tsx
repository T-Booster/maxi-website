import Image from "next/image";
import { cn } from "@/geldi/lib/cn";

type Props = {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: string;
  /** Which part of the photo to keep when it is cropped to the slot. */
  position?: "center" | "top";
};

/**
 * Renders a real photo when `src` is set, otherwise a flat placeholder.
 * The parent sets the size / aspect ratio and should be `relative`.
 */
export default function Photo({
  src,
  alt,
  className,
  sizes = "100vw",
  priority,
  label = "Photo coming soon",
  position = "center",
}: Props) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden border border-ink/10 bg-paper-100", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", position === "top" ? "object-top" : "object-center")}
        />
      ) : (
        <div role="img" aria-label={`${alt} (placeholder)`} className="absolute inset-0 flex items-end">
          <div className="relative m-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/60 sm:text-[11px] sm:tracking-[0.18em]">
            <span className="size-1.5 shrink-0 rounded-full bg-accent" />
            <span className="truncate">{label}</span>
          </div>
        </div>
      )}
    </div>
  );
}
