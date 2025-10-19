"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { api, type Product } from "@/lib/api"
import { getToken } from "@/lib/auth"
import { addToCart } from "@/lib/cart"
import { Navbar } from "@/components/navbar"
import { ProductCard } from "@/components/product-card"
import { ShoppingCart } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ProductsPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      router.push("/login")
      return
    }

    api
      .getProducts(token)
      .then(setProducts)
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false))
  }, [router])

  const handleAddToCart = (product: Product) => {
    addToCart(product)
    toast({
      title: "Producto agregado",
      description: `${product.description} agregado al carrito`,
    })
  }

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p>Cargando productos...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Catálogo de Productos</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
