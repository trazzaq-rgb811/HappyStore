import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Cart() {
  const { cart, removeFromCart, clearCart, total } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [showCheckout, setShowCheckout] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [popupMsg, setPopupMsg] = useState('')
  const [errors, setErrors] = useState({})

  const [form, setForm] = useState({
    username: user?.username || '',
    namaLengkap: '',
    noTelp: '',
    email: '',
    alamat: '',
    noRekening: '',
  })

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validate = () => {
    const err = {}
    if (!form.username) err.username = 'Wajib diisi'
    if (!form.namaLengkap) err.namaLengkap = 'Wajib diisi'
    if (!form.noTelp) err.noTelp = 'Wajib diisi'
    if (!form.email) err.email = 'Wajib diisi'
    if (!form.alamat) err.alamat = 'Wajib diisi'
    if (!form.noRekening) err.noRekening = 'Wajib diisi'
    return err
  }

  const handleCheckout = (e) => {
    e.preventDefault()
    const err = validate()
    if (Object.keys(err).length > 0) {
      setErrors(err)
      return
    }
    const totalFormatted = `Rp ${Number(total * 15000).toLocaleString('id-ID')}`
    setPopupMsg(`Transaction success by ${form.namaLengkap} with total price ${totalFormatted}.`)
    setShowPopup(true)
  }

  const handlePopupClose = () => {
    setShowPopup(false)
    clearCart()
    navigate('/about')
  }

  if (cart.length === 0 && !showPopup) {
    return (
      <div className="min-h-screen" style={{ background: '#1A1A2E' }}>
        <Navbar />
        <div className="pt-24 flex flex-col items-center justify-center py-32 px-6">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="font-display text-2xl font-bold text-white mb-2">Keranjang kosong</h2>
          <p className="font-body text-gray-400 mb-6 text-sm">Belum ada produk di keranjangmu</p>
          <a href="/products" className="btn-primary">Lihat Produk</a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: '#1A1A2E' }}>
      <Navbar />

      <div className="pt-24 pb-16 px-6 max-w-4xl mx-auto">
        <h1 className="font-display text-4xl font-bold text-white mb-8">Keranjang Belanja</h1>

        {!showCheckout ? (
          <>
            <div className="space-y-3 mb-6">
              {cart.map(item => (
                <div key={item.id} className="glass rounded-2xl p-4 flex items-center gap-4">
                  <img
                    src={Array.isArray(item.images) ? item.images[0]?.replace(/[\[\]"]/g, '') : item.images}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-xl"
                    onError={e => { e.target.src = 'https://placehold.co/80x80/1A1A2E/FF6B35?text=X' }}
                  />
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-white text-sm">{item.title}</h3>
                    <p className="font-body text-gray-400 text-xs">
                      Rp {Number(item.price * 15000).toLocaleString('id-ID')} × {item.qty}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold text-primary text-sm">
                      Rp {Number(item.price * item.qty * 15000).toLocaleString('id-ID')}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-red-400 hover:text-red-300 mt-1"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass rounded-2xl p-6 flex items-center justify-between">
              <div>
                <p className="font-body text-gray-400 text-sm">Total</p>
                <p className="font-display text-2xl font-bold text-white">
                  Rp {Number(total * 15000).toLocaleString('id-ID')}
                </p>
              </div>
              <button onClick={() => setShowCheckout(true)} className="btn-primary px-8 py-3">
                Checkout →
              </button>
            </div>
          </>
        ) : (
          <div className="glass rounded-2xl p-8 max-w-xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-white mb-1">Form Checkout</h2>
            <p className="font-body text-gray-400 text-sm mb-6">Isi data di bawah ini ya</p>

            <form onSubmit={handleCheckout} className="space-y-4">
              {[
                { name: 'username', label: 'Username', placeholder: 'Username saat login' },
                { name: 'namaLengkap', label: 'Nama Lengkap', placeholder: 'Nama lengkapmu' },
                { name: 'noTelp', label: 'Nomor Telepon', placeholder: '08xxxxxxxxxx' },
                { name: 'email', label: 'Alamat Email', placeholder: 'email@contoh.com' },
                { name: 'alamat', label: 'Alamat Rumah', placeholder: 'Jl. Contoh No. 1' },
                { name: 'noRekening', label: 'Nomor Rekening', placeholder: 'Nomor rekening aktif' },
              ].map(field => (
                <div key={field.name}>
                  <label className="block text-sm text-gray-300 mb-1 font-body">{field.label}</label>
                  <input
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                  />
                  {errors[field.name] && (
                    <p className="text-red-400 text-xs mt-1">{errors[field.name]}</p>
                  )}
                </div>
              ))}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="btn-outline flex-1"
                >
                  ← Kembali
                </button>
                <button type="submit" className="btn-primary flex-1">
                  Bayar Sekarang
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="glass rounded-2xl p-8 max-w-md w-full text-center animate-fadeInUp border border-primary/30">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="font-display text-2xl font-bold text-white mb-4">Berhasil!</h2>
            <p className="font-body text-gray-300 leading-relaxed mb-6">{popupMsg}</p>
            <button onClick={handlePopupClose} className="btn-primary px-8 py-2.5">
              Oke, Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
