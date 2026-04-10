export const metadata = {
  title: "Men's World | Luxury Men's Fashion & Lifestyle",
  description: "Discover the epitome of men's luxury fashion, accessories, and lifestyle at Men's World. Premium collections curated for the modern gentleman.",
}

import './globals.css'
import { CartProvider } from './contexts/CartContext'
import { WishlistProvider } from './contexts/WishlistContext'
import { AuthProvider } from './contexts/AuthContext'
import CartDrawer from './components/CartDrawer'
import ChatBox from './components/ChatBox'
import SplashScreen from './components/SplashScreen'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <SplashScreen />
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              {children}
              <CartDrawer />
              <ChatBox />
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
