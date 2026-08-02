import type { Session, User } from "@supabase/supabase-js"

export interface AuthContextValue {
  user: User | null
  session: Session | null
  loading: boolean
  signOut: () => Promise<void>
}

export interface SignUpResult {
  /** True when a session came back immediately (email confirmation is off). */
  confirmedImmediately: boolean
}
