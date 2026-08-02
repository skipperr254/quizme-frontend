import { Link } from "react-router-dom"

import { AuthPageShell } from "../components/auth-page-shell"
import { SignInForm } from "../components/sign-in-form"

export function SignInPage() {
  return (
    <AuthPageShell
      title="Welcome back"
      description="Sign in to pick up where you left off."
      footer={
        <>
          New here?{" "}
          <Link
            to="/sign-up"
            className="font-medium text-primary hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <SignInForm />
    </AuthPageShell>
  )
}
