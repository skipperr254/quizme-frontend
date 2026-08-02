import { Link } from "react-router-dom"

import { AuthPageShell } from "../components/auth-page-shell"
import { ForgotPasswordForm } from "../components/forgot-password-form"

export function ForgotPasswordPage() {
  return (
    <AuthPageShell
      title="Reset your password"
      description="Enter your email and we'll send you a link to reset it."
      footer={
        <>
          Remembered it after all?{" "}
          <Link
            to="/sign-in"
            className="font-medium text-primary hover:underline"
          >
            Back to sign in
          </Link>
        </>
      }
    >
      <ForgotPasswordForm />
    </AuthPageShell>
  )
}
