import { Link } from "react-router-dom"

import { AuthPageShell } from "../components/auth-page-shell"
import { ResetPasswordForm } from "../components/reset-password-form"

export function ResetPasswordPage() {
  return (
    <AuthPageShell
      title="Set a new password"
      description="Choose a new password for your account."
      footer={
        <>
          Back to{" "}
          <Link
            to="/sign-in"
            className="font-medium text-primary hover:underline"
          >
            sign in
          </Link>
        </>
      }
    >
      <ResetPasswordForm />
    </AuthPageShell>
  )
}
