import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Official Spekka Technologies lockup.
 *
 * The artwork is the supplied brand asset with only its transparent margin
 * trimmed. It is never recoloured, redrawn or stretched: width and height
 * always follow the native 270:76 ratio. Because the lockup is designed for
 * light surfaces, dark sections present it on a white plate (`plate`).
 */
export function Logo({
  className,
  plate = false,
  priority = false,
  height = 34,
}: {
  className?: string;
  plate?: boolean;
  priority?: boolean;
  height?: number;
}) {
  const width = Math.round((height * 270) / 76);
  const image = (
    <Image
      src="/brand/spekka-logo.png"
      alt="Spekka Technologies"
      width={width}
      height={height}
      priority={priority}
      unoptimized
      className={cn("block h-auto select-none", !plate && className)}
      style={{ width, height }}
      draggable={false}
    />
  );

  if (!plate) return image;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-2xl bg-white px-4 py-3 shadow-[0_1px_0_rgb(255_255_255/0.6)_inset,0_18px_40px_-18px_rgb(30_94_255/0.55)]",
        className,
      )}
    >
      {image}
    </span>
  );
}
