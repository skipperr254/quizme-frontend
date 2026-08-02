import { Loader2Icon } from "lucide-react"
import { Navigate, Outlet } from "react-router-dom"

import { useAuth } from "../context/use-auth"

/** Keeps signed-in users off the sign-in/sign-up forms. */
export function PublicOnlyRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center py-24">
        <Loader2Icon className="size-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
