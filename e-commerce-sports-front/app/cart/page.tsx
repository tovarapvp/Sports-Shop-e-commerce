"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  removeFromCart,
  clearCart,
  updateCartItemQuantity,
  type CartItem,
} from "@/lib/cart"
import { api } from "@/lib/api"
import { getToken, isAuthenticated } from "@/lib/auth"
import { Navbar } from "@/components/navbar"
import { ProductImage } from "@/components/product-image"
import { Trash2, ShoppingCart, Plus, Minus } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useCart } from "@/hooks/use-cart"

export default function CartPage() {
  const router = useRouter()
  const { toast } = useToast()
  const cart = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleRemove = (productId: number) => {
    removeFromCart(productId)
    toast({
      title: "Producto eliminado",
      description: "El producto ha sido eliminado del carrito",
    })
  }

  const handleIncreaseQuantity = (productId: number) => {
    const item = cart.find((i) => i.productId === productId)
    if (item) {
      updateCartItemQuantity(productId, item.quantity + 1)
    }
  }

  const handleDecreaseQuantity = (productId: number) => {
    const item = cart.find((i) => i.productId === productId)
    if (item) {
      updateCartItemQuantity(productId, item.quantity - 1)
    }
  }

  const handleCheckout = async () => {
    if (!isAuthenticated()) {
      toast({
        title: "Inicia sesión",
        description: "Debes iniciar sesión para completar tu pedido",
        variant: "default",
      })
      router.push("/login")
      return
    }

    const token = getToken()
    if (!token) return

    setLoading(true)
    setError(null)

    try {
      const user = await api.getProfile(token)

      const orderItems = cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }))

      const order = await api.createOrder(token, user.id, orderItems)

      clearCart()

      toast({
        title: "Pedido completado",
        description: `Tu pedido #${order.id} ha sido creado exitosamente`,
      })

      router.push("/orders")
    } catch (err) {
      setError("No se pudo completar el pedido. Por favor, intenta de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            Carrito de Compras
          </h1>
          <p className="text-muted-foreground">
            Revisa tus productos antes de finalizar
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {cart.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-16 text-center">
              <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-xl font-medium mb-2">Tu carrito está vacío</p>
              <p className="text-muted-foreground mb-6">
                Agrega productos para comenzar tu compra
              </p>
              <Button onClick={() => router.push("/")} size="lg">
                Ver productos
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="space-y-4">
              {cart.map((item) => (
                <Card
                  key={item.productId}
                  className="overflow-hidden hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <ProductImage
                        src={item.imageUrl}
                        alt={item.description}
                        className="w-full sm:w-24 h-24 object-cover rounded-md"
                      />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {item.description}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Producto #{item.productId}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemove(item.productId)}
                            className="shrink-0"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() =>
                                handleDecreaseQuantity(item.productId)
                              }
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="font-bold text-lg">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() =>
                                handleIncreaseQuantity(item.productId)
                              }
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="text-lg font-bold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-muted/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">Total</CardTitle>
                  <p className="text-3xl font-bold">${total.toFixed(2)}</p>
                </div>
              </CardHeader>
              <CardFooter>
                <Button
                  onClick={handleCheckout}
                  disabled={loading}
                  size="lg"
                  className="w-full"
                >
                  {loading ? "Procesando..." : "Completar Pedido"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
