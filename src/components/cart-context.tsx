import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type CartItem = {
  productId: string
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  totalItems: number
  isReady: boolean
  addItem: (productId: string, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

const STORAGE_KEY = 'cozy-stream-cart-v1'

const CartContext = createContext<CartContextValue | null>(null)

function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw) as CartItem[]
    return parsed
      .filter((item) => item.productId && Number.isFinite(item.quantity) && item.quantity > 0)
      .map((item) => ({
        productId: item.productId,
        quantity: Math.max(1, Math.floor(item.quantity)),
      }))
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    setItems(readStoredCart())
    setIsReady(true)
  }, [])

  useEffect(() => {
    if (!isReady || typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items, isReady])

  const addItem = useCallback((productId: string, quantity = 1) => {
    const normalizedQuantity = Math.max(1, Math.floor(quantity))

    setItems((currentItems) => {
      const index = currentItems.findIndex((item) => item.productId === productId)

      if (index === -1) {
        return [...currentItems, { productId, quantity: normalizedQuantity }]
      }

      return currentItems.map((item, currentIndex) => {
        if (currentIndex !== index) {
          return item
        }

        return {
          ...item,
          quantity: item.quantity + normalizedQuantity,
        }
      })
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.productId !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const normalizedQuantity = Math.max(0, Math.floor(quantity))

    setItems((currentItems) => {
      if (normalizedQuantity === 0) {
        return currentItems.filter((item) => item.productId !== productId)
      }

      return currentItems.map((item) => {
        if (item.productId !== productId) {
          return item
        }

        return {
          ...item,
          quantity: normalizedQuantity,
        }
      })
    })
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      isReady,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [items, totalItems, isReady, addItem, removeItem, updateQuantity, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }

  return context
}
