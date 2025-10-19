const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082"

export interface RegisterData {
  firstName: string
  lastName: string
  email: string
  password: string
  address: string
  dateOfBirth: string
}

export interface LoginData {
  email: string
  password: string
}

export interface Product {
  id: number
  description: string
  price: number
  imageUrl: string
}

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  address: string
  dateOfBirth: number[]
}

export interface OrderItem {
  productId: number
  quantity: number
}

export interface Order {
  id: number
  customerId: number
  orderDate: string
  totalAmount: number
  orderItems: Array<{
    id: number
    productId: number
    quantity: number
    price: number
  }>
}

export const api = {
  async register(data: RegisterData) {
    const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Registration failed")
    return res.json()
  },

  async login(data: LoginData) {
    const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Login failed")
    return res.json()
  },

  async getProfile(token: string): Promise<User> {
    const res = await fetch(`${API_BASE_URL}/api/customers/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!res.ok) throw new Error("Failed to fetch profile")
    return res.json()
  },

  async updateProfile(token: string, data: Partial<User>) {
    const res = await fetch(`${API_BASE_URL}/api/customers/me`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Failed to update profile")
    return res.json()
  },

  async getProducts(token?: string): Promise<Product[]> {
    const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {}
    const res = await fetch(`${API_BASE_URL}/api/products`, { headers })
    if (!res.ok) throw new Error("Failed to fetch products")
    return res.json()
  },

  async createOrder(token: string, customerId: number, orderItems: OrderItem[]): Promise<Order> {
    const res = await fetch(`${API_BASE_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ customerId, orderItems }),
    })
    if (!res.ok) throw new Error("Failed to create order")
    return res.json()
  },

  async getCustomerOrders(token: string, customerId: number): Promise<Order[]> {
    const res = await fetch(`${API_BASE_URL}/api/orders/customer/${customerId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!res.ok) throw new Error("Failed to fetch orders")
    return res.json()
  },
}
