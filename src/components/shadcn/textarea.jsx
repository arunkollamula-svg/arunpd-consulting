import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({
  className,
  ...props
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-32 w-full py-3 disabled:cursor-not-allowed disabled:opacity-50",
        "rounded-xl border border-white/10 bg-ink-900/80 px-4 text-[0.95rem] text-fg shadow-none transition-[color,box-shadow,border-color] outline-none placeholder:text-fg-subtle hover:border-white/18 focus-visible:border-electric-500 focus-visible:ring-4 focus-visible:ring-electric-500/15 aria-invalid:border-red-400/70 aria-invalid:ring-red-400/15",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
