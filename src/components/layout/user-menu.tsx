import type { User } from "@supabase/supabase-js"
import { LogOutIcon } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/features/auth/context/use-auth"
import { getFullName, getInitials } from "@/features/auth/utils"

export function UserMenu({ user }: { user: User }) {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    // Navigate off any protected route first so ProtectedRoute's own
    // redirect-to-/sign-in can't race the auth state change and win.
    navigate("/", { replace: true })
    try {
      await signOut()
      toast.success("Signed out — see you soon!")
    } catch {
      toast.error("We couldn't sign you out. Please try again.")
    }
  }

  const fullName = getFullName(user)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <Avatar>
          <AvatarFallback className="bg-primary/10 text-primary">
            {getInitials(user)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col gap-0.5">
              {fullName && (
                <span className="text-sm font-medium text-foreground">
                  {fullName}
                </span>
              )}
              <span className="truncate text-xs text-muted-foreground">
                {user.email}
              </span>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={handleSignOut}>
          <LogOutIcon />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
