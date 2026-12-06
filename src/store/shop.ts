import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getProduct } from '../data/products'

export interface CartLine { slug: string; qty: number }

interface ShopState {
  cart: CartLine[]
  wishlist: string[]
  cartOpen: boolean
  toast: { id: number; text: string } | null
  add: (slug: string, qty?: number, open?: boolean) => void
  setQty: (slug: string, qty: number) => void
  remove: (slug: string) => void
  clear: () => void
  toggleWish: (slug: string) => void
  openCart: (open: boolean) => void
  notify: (text: string) => void
}

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      cartOpen: false,
      toast: null,
      add: (slug, qty = 1, open = true) => {
        const cart = get().cart
        const line = cart.find((l) => l.slug === slug)
        set({
          cart: line ? cart.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l)) : [...cart, { slug, qty }],
          cartOpen: open,
          toast: open ? get().toast : { id: Date.now(), text: 'Added to cart' },
        })
      },
      setQty: (slug, qty) =>
        set({ cart: qty < 1 ? get().cart.filter((l) => l.slug !== slug) : get().cart.map((l) => (l.slug === slug ? { ...l, qty } : l)) }),
      remove: (slug) => set({ cart: get().cart.filter((l) => l.slug !== slug) }),
      clear: () => set({ cart: [] }),
      toggleWish: (slug) => {
        const has = get().wishlist.includes(slug)
        set({ wishlist: has ? get().wishlist.filter((s) => s !== slug) : [...get().wishlist, slug] })
        get().notify(has ? 'Removed from wishlist' : 'Saved to wishlist')
      },
      openCart: (cartOpen) => set({ cartOpen }),
      notify: (text) => set({ toast: { id: Date.now(), text } }),
    }),
    { name: 'plumora-shop', partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist }) },
  ),
)

export const FREE_SHIPPING = 150

export function useCartTotals() {
  const cart = useShop((s) => s.cart)
  const lines = cart.flatMap((l) => {
    const product = getProduct(l.slug)
    return product ? [{ ...l, product, total: product.price * l.qty }] : []
  })
  const subtotal = lines.reduce((a, l) => a + l.total, 0)
  const count = lines.reduce((a, l) => a + l.qty, 0)
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : 12
  return { lines, subtotal, count, shipping, total: subtotal + shipping }
}
