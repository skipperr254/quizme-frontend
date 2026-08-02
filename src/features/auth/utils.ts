import type { User } from "@supabase/supabase-js"

export function getFullName(user: User): string | undefined {
  return (
    (user.user_metadata?.full_name as string | undefined)?.trim() || undefined
  )
}

export function getFirstName(user: User): string | undefined {
  return getFullName(user)?.split(" ")[0]
}

export function getInitials(user: User): string {
  const fullName = getFullName(user)
  if (fullName) {
    const parts = fullName.split(/\s+/)
    const first = parts[0]?.[0] ?? ""
    const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : ""
    const initials = `${first}${last}`.toUpperCase()
    if (initials) return initials
  }
  return user.email?.[0]?.toUpperCase() ?? "?"
}
