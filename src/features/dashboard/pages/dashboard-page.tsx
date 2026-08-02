import { HammerIcon } from "lucide-react"

import { useAuth } from "@/features/auth/context/use-auth"
import { getFirstName } from "@/features/auth/utils"

export function DashboardPage() {
  const { user } = useAuth()
  const firstName = user ? getFirstName(user) : undefined

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium tracking-wide text-accent-foreground">
        <HammerIcon className="size-3.5" />
        IN PROGRESS
      </span>
      <h1 className="font-heading text-3xl font-semibold">
        {firstName ? `Good to see you, ${firstName}.` : "Good to see you."}
      </h1>
      <p className="max-w-sm text-muted-foreground">
        Your dashboard is coming soon — this is where your quizzes and progress
        will live.
      </p>
    </div>
  )
}
