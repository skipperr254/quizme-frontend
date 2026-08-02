import { Link } from "react-router-dom"

import { AuthPageShell } from "../components/auth-page-shell"
import { SignUpForm } from "../components/sign-up-form"

export function SignUpPage() {
  return (
    <AuthPageShell
      title="Create your account"
      description="Start turning what you're learning into quizzes you can test yourself with."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/sign-in"
            className="font-medium text-primary hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthPageShell>
  )
}
