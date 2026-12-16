import * as React from "react"
import { cn } from "@/lib/utils"

function Input({
  className,
  type,
  ...props
}) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 py-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "rounded-xl border border-white/10 bg-ink-900/80 px-4 text-[0.95rem] text-fg shadow-none transition-[color,box-shadow,border-color] outline-none placeholder:text-fg-subtle hover:border-white/18 focus-visible:border-electric-500 focus-visible:ring-4 focus-visible:ring-electric-500/15 aria-invalid:border-red-400/70 aria-invalid:ring-red-400/15",
        className
      )}
      {...props}
    />
  )
}

export { Input }
