import { lazy, useEffect, type ComponentType, type LazyExoticComponent } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'

// Every page is its own chunk; all of them are prefetched while the browser is idle,
// so clicking any menu link opens the new page instantly.
const loaders = {
  About: () => import('./pages/About'),
  Services: () => import('./pages/Services'),
  ServiceDetail: () => import('./pages/ServiceDetail'),
  Shop: () => import('./pages/Shop'),
  Product: () => import('./pages/Product'),
  Cart: () => import('./pages/Cart'),
  Checkout: () => import('./pages/Checkout'),
  Wishlist: () => import('./pages/Wishlist'),
  Species: () => import('./pages/Species'),
  Gallery: () => import('./pages/Gallery'),
  Journal: () => import('./pages/Journal'),
  Post: () => import('./pages/Post'),
  FAQ: () => import('./pages/FAQ'),
  Contact: () => import('./pages/Contact'),
  Book: () => import('./pages/Book'),
  Christmas: () => import('./pages/Christmas'),
  NotFound: () => import('./pages/NotFound'),
}
const P = Object.fromEntries(Object.entries(loaders).map(([k, l]) => [k, lazy(l)])) as unknown as Record<keyof typeof loaders, LazyExoticComponent<ComponentType>>

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <P.About /> },
      { path: '/services', element: <P.Services /> },
      { path: '/services/:slug', element: <P.ServiceDetail /> },
      { path: '/shop', element: <P.Shop /> },
      { path: '/shop/:slug', element: <P.Product /> },
      { path: '/cart', element: <P.Cart /> },
      { path: '/checkout', element: <P.Checkout /> },
      { path: '/wishlist', element: <P.Wishlist /> },
      { path: '/species', element: <P.Species /> },
      { path: '/gallery', element: <P.Gallery /> },
      { path: '/journal', element: <P.Journal /> },
      { path: '/journal/:slug', element: <P.Post /> },
      { path: '/faq', element: <P.FAQ /> },
      { path: '/contact', element: <P.Contact /> },
      { path: '/book', element: <P.Book /> },
      { path: '/christmas', element: <P.Christmas /> },
      { path: '*', element: <P.NotFound /> },
    ],
  },
])

export default function App() {
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500))
    idle(() => Object.values(loaders).forEach((load) => load()))
  }, [])
  return <RouterProvider router={router} />
}
