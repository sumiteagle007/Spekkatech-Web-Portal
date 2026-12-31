import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Official Spekka Technologies lockup.
 *
 * The artwork is the supplied brand asset with only its transparent margin
 * trimmed. It is never recoloured, redrawn or stretched: width and height
 * always follow the native 270:76 ratio. Because the lockup is designed for
 * light surfaces, the dark canvas presents it on a white plate.
 */
export function Logo({
  className,
  plate = true,
  priority = false,
  height = 32,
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
        "inline-flex items-center rounded-lg bg-white px-2 py-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]",
        className,
      )}
    >
      {image}
    </span>
  );
}
