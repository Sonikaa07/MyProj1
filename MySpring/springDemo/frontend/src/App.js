import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import VendorList from './pages/VendorList'
import VendorDetail from './pages/VendorDetail'
import CartPage from './pages/CartPage'
import { CartProvider } from './store/CartContext'

export default function App() {
  return (
    <CartProvider>
      <div className="app">
        <nav className="nav">
          <Link to="/">Vendors</Link>
          <Link to="/cart">Cart</Link>
        </nav>

        <main className="main">
          <Routes>
            <Route path="/" element={<VendorList />} />
            <Route path="/vendor/:id" element={<VendorDetail />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
      </div>
    </CartProvider>
  )
}
