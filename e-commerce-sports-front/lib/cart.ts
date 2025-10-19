export interface CartItem {
  productId: number
  description: string
  price: number
  quantity: number
  imageUrl: string
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []
  const cart = localStorage.getItem("cart")
  return cart ? JSON.parse(cart) : []
}

export function saveCart(cart: CartItem[]): void {
  localStorage.setItem("cart", JSON.stringify(cart))
  window.dispatchEvent(new Event("cart-change"))
}

export function addToCart(product: { id: number; description: string; price: number; imageUrl: string }): void {
  const cart = getCart()
  const existingItem = cart.find((item) => item.productId === product.id)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      productId: product.id,
      description: product.description,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl,
    })
  }

  saveCart(cart)
}

export function removeFromCart(productId: number): void {
  const cart = getCart()
  const filtered = cart.filter((item) => item.productId !== productId)
  saveCart(filtered)
}

export function clearCart(): void {
  saveCart([])
}

export function getCartTotal(): number {
  const cart = getCart()
  return cart.reduce((total, item) => total + item.price * item.quantity, 0)
}

export function getCartCount(): number {
  const cart = getCart()
  return cart.reduce((total, item) => total + item.quantity, 0)
}

export function updateCartItemQuantity(
  productId: number,
  quantity: number
): void {
  const cart = getCart()
  const item = cart.find((item) => item.productId === productId)

  if (item) {
    if (quantity > 0) {
      item.quantity = quantity
    } else {
      const filteredCart = cart.filter((item) => item.productId !== productId)
      saveCart(filteredCart)
      return
    }
  }

  saveCart(cart)
}
