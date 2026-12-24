import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('shopnest-cart')) || [])
  useEffect(() => localStorage.setItem('shopnest-cart', JSON.stringify(cart)), [cart])

  const addToCart = (product, quantity = 1) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id)
      if (existing) {
        return items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
      }
      return [...items, { ...product, quantity }]
    })
  }

  const updateQuantity = (id, quantity) => {
    setCart((items) => quantity > 0 ? items.map((item) => item.id === id ? { ...item, quantity } : item) : items)
  }
  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id))
  const clearCart = () => setCart([])
  const count = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, count, subtotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
