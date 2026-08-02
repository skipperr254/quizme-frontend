import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2Icon, TriangleAlertIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { supabase } from "@/lib/supabase"

import { toFriendlyAuthMessage, updatePassword } from "../api/auth-service"
import { PasswordInput } from "./password-input"

const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(1, "Confirm your new password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match.",
    path: ["confirmPassword"],
  })

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>

type LinkStatus = "verifying" | "ready" | "invalid"

export function ResetPasswordForm() {
  const navigate = useNavigate()
  // Supabase encodes an expired/used recovery link as an error hash instead
  // of establishing a session, so we can catch that case immediately.
  const [linkStatus, setLinkStatus] = useState<LinkStatus>(() =>
    window.location.hash.includes("error=") ? "invalid" : "verifying",
  )
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
  })

  useEffect(() => {
    if (window.location.hash.includes("error=")) {
      return
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setLinkStatus("ready")
      }
    })

    const timeout = window.setTimeout(() => {
      setLinkStatus((current) =>
        current === "verifying" ? "invalid" : current,
      )
    }, 4000)

    return () => {
      subscription.unsubscribe()
      window.clearTimeout(timeout)
    }
  }, [])

  async function onSubmit(values: ResetPasswordValues) {
    setSubmitError(null)
    try {
      await updatePassword(values.password)
      toast.success("Password updated.")
      navigate("/dashboard", { replace: true })
    } catch (error) {
      setSubmitError(toFriendlyAuthMessage(error))
    }
  }

  if (linkStatus === "verifying") {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <Loader2Icon className="size-5 animate-spin text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Verifying your link…</p>
      </div>
    )
  }

  if (linkStatus === "invalid") {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <TriangleAlertIcon className="size-5" />
        </div>
        <div className="space-y-1">
          <p className="font-medium">This link is invalid or has expired</p>
          <p className="text-sm text-muted-foreground">
            Password reset links can only be used once and expire after a while.
            Request a new one to continue.
          </p>
        </div>
        <Link
          to="/forgot-password"
          className="text-sm font-medium text-primary hover:underline"
        >
          Request a new link
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Field data-invalid={Boolean(errors.password)}>
          <FieldLabel htmlFor="password">New password</FieldLabel>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
          <FieldError
            errors={errors.password ? [errors.password] : undefined}
          />
        </Field>

        <Field data-invalid={Boolean(errors.confirmPassword)}>
          <FieldLabel htmlFor="confirmPassword">
            Confirm new password
          </FieldLabel>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.confirmPassword)}
            {...register("confirmPassword")}
          />
          <FieldError
            errors={
              errors.confirmPassword ? [errors.confirmPassword] : undefined
            }
          />
        </Field>

        {submitError && (
          <p role="alert" className="text-sm text-destructive">
            {submitError}
          </p>
        )}

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting && <Loader2Icon className="animate-spin" />}
          {isSubmitting ? "Updating…" : "Update password"}
        </Button>
      </FieldGroup>
    </form>
  )
}
