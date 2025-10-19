"use client"

import { useState, useEffect } from "react"
import { getCart, CartItem } from "@/lib/cart"

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>(getCart())

  useEffect(() => {
    const handleCartChange = () => {
      setCart(getCart())
    }

    window.addEventListener("cart-change", handleCartChange)

    return () => {
      window.removeEventListener("cart-change", handleCartChange)
    }
  }, [])

  return cart
}
