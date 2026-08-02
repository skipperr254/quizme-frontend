import { CompassIcon } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"

export function NotFoundPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <span className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <CompassIcon className="size-5" />
      </span>
      <h1 className="font-heading text-2xl font-semibold">Page not found</h1>
      <p className="max-w-sm text-muted-foreground">
        We couldn't find the page you were looking for. It may have moved, or
        the link might be wrong.
      </p>
      <Button nativeButton={false} render={<Link to="/" />}>
        Back to home
      </Button>
    </div>
  )
}
