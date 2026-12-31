import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-32 w-full rounded-lg border border-white/15 bg-white/[0.04] px-4 py-4 text-[16px] leading-6 text-fg transition-[background-color,border-color] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] outline-none placeholder:text-fg-secondary hover:border-white/25 hover:bg-white/[0.07] focus-visible:border-sky focus-visible:ring-3 focus-visible:ring-sky/40 disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
