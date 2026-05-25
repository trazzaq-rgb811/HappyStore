import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Login from './pages/Login'
import About from './pages/About'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Admin from './pages/Admin'

function ProtectedRoute({ children, role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" />
  if (role && user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/about'} />
  return children
}

function AppRoutes() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/about'} /> : <Login />} />
      <Route path="/about" element={<ProtectedRoute role="member"><About /></ProtectedRoute>} />
      <Route path="/products" element={<ProtectedRoute role="member"><Products /></ProtectedRoute>} />
      <Route path="/cart" element={<ProtectedRoute role="member"><Cart /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute role="admin"><Admin /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
