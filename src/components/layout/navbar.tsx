import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/features/auth/context/use-auth"

import { BrandMark } from "./brand-mark"
import { UserMenu } from "./user-menu"

export function Navbar() {
  const { user, loading } = useAuth()

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <BrandMark />

        {!loading && (
          <nav className="flex items-center gap-2">
            {user ? (
              <UserMenu user={user} />
            ) : (
              <>
                <Button
                  variant="ghost"
                  nativeButton={false}
                  render={<Link to="/sign-in" />}
                >
                  Sign in
                </Button>
                <Button nativeButton={false} render={<Link to="/sign-up" />}>
                  Sign up
                </Button>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
