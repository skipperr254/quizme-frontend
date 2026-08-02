import { Outlet } from "react-router-dom"

import { Navbar } from "@/components/layout/navbar"
import { Toaster } from "@/components/ui/sonner"

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Toaster position="top-center" />
    </div>
  )
}
