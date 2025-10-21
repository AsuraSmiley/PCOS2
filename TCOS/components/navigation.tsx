"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogIn } from "lucide-react"

export function Navigation() {
  const pathname = usePathname()

  if (pathname === "/judge/login" || pathname === "/results" || pathname === "/register") {
    return null
  }

  return (
    <nav className="bg-background border-b border-border shadow-sm">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold text-sm">
              TCOS
            </div>
          </Link>

          <Link href="/judge/login">
            <Button variant="default" size="sm">
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
