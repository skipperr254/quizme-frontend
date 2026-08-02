import { createBrowserRouter } from "react-router-dom"

import { ProtectedRoute } from "@/features/auth/guards/protected-route"
import { PublicOnlyRoute } from "@/features/auth/guards/public-only-route"
import { ForgotPasswordPage } from "@/features/auth/pages/forgot-password-page"
import { ResetPasswordPage } from "@/features/auth/pages/reset-password-page"
import { SignInPage } from "@/features/auth/pages/sign-in-page"
import { SignUpPage } from "@/features/auth/pages/sign-up-page"
import { DashboardPage } from "@/features/dashboard/pages/dashboard-page"
import { LandingPage } from "@/features/landing/pages/landing-page"
import { NotFoundPage } from "@/components/not-found-page"
import { RootLayout } from "./root-layout"

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <LandingPage /> },
      {
        element: <PublicOnlyRoute />,
        children: [
          { path: "/sign-in", element: <SignInPage /> },
          { path: "/sign-up", element: <SignUpPage /> },
          { path: "/forgot-password", element: <ForgotPasswordPage /> },
        ],
      },
      // Not gated by PublicOnlyRoute: Supabase's recovery link establishes a
      // session on this page, which would otherwise bounce the user to
      // /dashboard before they can set a new password.
      { path: "/reset-password", element: <ResetPasswordPage /> },
      {
        element: <ProtectedRoute />,
        children: [{ path: "/dashboard", element: <DashboardPage /> }],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])
