import type { Session, User } from "@supabase/supabase-js"
import { type ReactNode, useEffect, useState } from "react"

import { supabase } from "@/lib/supabase"

import { signOut as signOutRequest } from "../api/auth-service"
import type { AuthContextValue } from "../types"
import { AuthContext } from "./context"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setUser(data.session?.user ?? null)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setUser(nextSession?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const value: AuthContextValue = {
    user,
    session,
    loading,
    signOut: signOutRequest,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
