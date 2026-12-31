import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-12 min-h-12 w-full min-w-0 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-[16px] leading-6 text-fg transition-[background-color,border-color] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-[16px] file:font-medium file:text-foreground placeholder:text-fg-secondary hover:border-white/25 hover:bg-white/[0.07] focus-visible:border-sky focus-visible:ring-3 focus-visible:ring-sky/40 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:h-10 md:min-h-10",
        className
      )}
      {...props}
    />
  )
}

export { Input }
