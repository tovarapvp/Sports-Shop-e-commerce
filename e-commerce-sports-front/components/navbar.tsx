"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, User, LogOut, Package } from "lucide-react"
import { isAuthenticated, removeToken } from "@/lib/auth"
import { useEffect, useState } from "react"
import { useCart } from "@/hooks/use-cart"

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isAuth, setIsAuth] = useState(false)
  const cart = useCart()

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    setIsAuth(isAuthenticated())
  }, [pathname])

  const handleLogout = () => {
    removeToken()
    setIsAuth(false)
    router.push("/")
  }

  return (
    <nav className="border-b bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Sports Shop
        </Link>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {cartCount}
                </Badge>
              )}
            </Link>
          </Button>

          {isAuth ? (
            <>
              <Button variant="ghost" size="icon" asChild>
                <Link href="/orders">
                  <Package className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="/profile">
                  <User className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Registro</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
