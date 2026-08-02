import { CheckIcon } from "lucide-react"
import { Link } from "react-router-dom"

import { cn } from "@/lib/utils"

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn(
        "inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md",
        className,
      )}
    >
      <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <CheckIcon className="size-4" strokeWidth={3} />
      </span>
      <span className="font-mono text-sm font-medium tracking-tight text-foreground">
        quizme
      </span>
    </Link>
  )
}
