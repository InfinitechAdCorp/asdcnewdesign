"use client"

import { usePathname } from "next/navigation"
import { Navigation } from "@/components/ui/navigation"

export function ConditionalNavigation() {
  const pathname = usePathname()

  // Check if we are on an admin, login, or register page
  const isAdminPage = pathname === "/" || pathname.startsWith("/admin") || pathname.startsWith("/dashboard")
  const isAuthPage = pathname === "/login" || pathname === "/register"

  // If on an admin or auth page, don't show navigation
  if (isAdminPage || isAuthPage) {
    return null
  }

  return <Navigation />
}
