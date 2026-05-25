import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { useCart } from '../context/CartContext'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [qtyMap, setQtyMap] = useState({})
  const [toast, setToast] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    fetch('https://api.escuelajs.co/api/v1/products?limit=20')
      .then(r => r.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleQty = (id, val) => {
    setQtyMap(prev => ({ ...prev, [id]: val }))
  }

  const handleAdd = (product) => {
    const qty = parseInt(qtyMap[product.id] || 0)
    if (qty <= 0) {
      showToast('Stok yang diinput harus lebih dari 0!')
      return
    }
    addToCart(product, qty)
    showToast(`${product.title} ditambahkan ke keranjang!`)
    setQtyMap(prev => ({ ...prev, [product.id]: '' }))
  }

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  return (
    <div className="min-h-screen" style={{ background: '#1A1A2E' }}>
      <Navbar />

      <div className="pt-24 pb-16 px-6 max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="font-display text-4xl font-bold text-white mb-1">Semua Produk</h1>
          <p className="font-body text-gray-400 text-sm">Pilih yang kamu mau, tambahin ke keranjang</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map(p => (
              <div key={p.id} className="glass rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={Array.isArray(p.images) ? p.images[0]?.replace(/[\[\]"]/g, '') : p.images}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    onError={e => { e.target.src = 'https://placehold.co/400x300/1A1A2E/FF6B35?text=No+Image' }}
                  />
                  <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-0.5 rounded-full font-display font-bold">
                    {p.category?.name}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display font-semibold text-white text-sm mb-1 line-clamp-2">{p.title}</h3>
                  <p className="font-body text-primary font-bold text-base mb-3">
                    Rp {Number(p.price * 15000).toLocaleString('id-ID')}
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={qtyMap[p.id] || ''}
                      onChange={e => handleQty(p.id, e.target.value)}
                      className="w-16 text-sm py-1.5 px-2 text-center"
                    />
                    <button
                      onClick={() => handleAdd(p)}
                      className="btn-primary flex-1 text-xs py-1.5"
                    >
                      + Keranjang
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 glass px-5 py-3 rounded-xl text-sm font-body text-white z-50 animate-fadeInUp border border-primary/30">
          {toast}
        </div>
      )}
    </div>
  )
}
