import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { cart } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between">
      <Link to={user?.role === 'admin' ? '/admin' : '/about'}>
        <span className="font-display text-xl font-bold text-white">
          Toko<span className="text-primary">Happy</span>
        </span>
      </Link>

      <div className="flex items-center gap-6">
        {user?.role === 'member' && (
          <>
            <Link to="/about" className="text-sm text-gray-300 hover:text-white transition-colors font-body">
              About
            </Link>
            <Link to="/products" className="text-sm text-gray-300 hover:text-white transition-colors font-body">
              Products
            </Link>
            <Link to="/cart" className="relative text-sm text-gray-300 hover:text-white transition-colors">
              🛒
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
          </>
        )}
        {user?.role === 'admin' && (
          <Link to="/admin" className="text-sm text-gray-300 hover:text-white transition-colors font-body">
            Admin Panel
          </Link>
        )}

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400 font-body">
            Hi, <span className="text-white font-medium">{user?.username}</span>
          </span>
          <button onClick={handleLogout} className="btn-outline text-sm py-1.5 px-3">
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}
