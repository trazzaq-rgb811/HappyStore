import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'

const API = 'https://api.escuelajs.co/api/v1/products'

export default function Admin() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [toast, setToast] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)

  const [form, setForm] = useState({ title: '', price: '', description: '', categoryId: 1, images: '' })

  useEffect(() => { fetchProducts() }, [])

  const fetchProducts = () => {
    setLoading(true)
    fetch(`${API}?limit=20`)
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const openAdd = () => {
    setEditProduct(null)
    setForm({ title: '', price: '', description: '', categoryId: 1, images: '' })
    setShowModal(true)
  }

  const openEdit = (p) => {
    setEditProduct(p)
    setForm({
      title: p.title,
      price: p.price,
      description: p.description,
      categoryId: p.category?.id || 1,
      images: Array.isArray(p.images) ? p.images[0]?.replace(/[\[\]"]/g, '') : p.images,
    })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const body = {
      title: form.title,
      price: Number(form.price),
      description: form.description,
      categoryId: Number(form.categoryId),
      images: [form.images || 'https://placehold.co/400x300'],
    }

    try {
      if (editProduct) {
        const res = await fetch(`${API}/${editProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
        const updated = await res.json()
        setProducts(prev => prev.map(p => p.id === editProduct.id ? updated : p))
        showToast('Produk berhasil diupdate!')
      } else {
        const res = await fetch(API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
        const created = await res.json()
        setProducts(prev => [created, ...prev])
        showToast('Produk berhasil ditambahkan!')
      }
      setShowModal(false)
    } catch {
      showToast('Gagal menyimpan produk.')
    }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`${API}/${id}`, { method: 'DELETE' })
      setProducts(prev => prev.filter(p => p.id !== id))
      showToast('Produk dihapus.')
    } catch {
      showToast('Gagal menghapus produk.')
    }
    setConfirmDelete(null)
  }

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  return (
    <div className="min-h-screen" style={{ background: '#1A1A2E' }}>
      <Navbar />

      <div className="pt-24 pb-16 px-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-4xl font-bold text-white">Admin Panel</h1>
            <p className="font-body text-gray-400 text-sm mt-1">Kelola semua produk TokoHappy</p>
          </div>
          <button onClick={openAdd} className="btn-primary px-5 py-2.5">
            + Tambah Produk
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="glass rounded-2xl overflow-hidden">
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-5 py-3.5 text-gray-400 font-medium">Produk</th>
                  <th className="text-left px-5 py-3.5 text-gray-400 font-medium">Kategori</th>
                  <th className="text-left px-5 py-3.5 text-gray-400 font-medium">Harga</th>
                  <th className="text-right px-5 py-3.5 text-gray-400 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={Array.isArray(p.images) ? p.images[0]?.replace(/[\[\]"]/g, '') : p.images}
                          alt={p.title}
                          className="w-10 h-10 rounded-lg object-cover"
                          onError={e => { e.target.src = 'https://placehold.co/40x40/1A1A2E/FF6B35?text=X' }}
                        />
                        <span className="text-white font-medium line-clamp-1 max-w-xs">{p.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-full">
                        {p.category?.name || '-'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-primary font-semibold font-display">
                      ${p.price}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => openEdit(p)}
                        className="text-xs text-blue-400 hover:text-blue-300 mr-3 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setConfirmDelete(p)}
                        className="text-xs text-red-400 hover:text-red-300 transition-colors"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Add/Edit */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="glass rounded-2xl p-7 max-w-md w-full animate-fadeInUp border border-white/15">
            <h2 className="font-display text-xl font-bold text-white mb-5">
              {editProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Nama Produk</label>
                <input name="title" value={form.title} onChange={handleChange} placeholder="Nama produk" required />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Harga ($)</label>
                <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="10" required />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Deskripsi</label>
                <input name="description" value={form.description} onChange={handleChange} placeholder="Deskripsi produk" required />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Category ID</label>
                <input name="categoryId" type="number" value={form.categoryId} onChange={handleChange} placeholder="1" required />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">URL Gambar</label>
                <input name="images" value={form.images} onChange={handleChange} placeholder="https://..." />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-outline flex-1">
                  Batal
                </button>
                <button type="submit" className="btn-primary flex-1">
                  {editProduct ? 'Simpan Perubahan' : 'Tambahkan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Delete */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="glass rounded-2xl p-7 max-w-sm w-full animate-fadeInUp border border-red-500/20">
            <h2 className="font-display text-xl font-bold text-white mb-2">Hapus Produk?</h2>
            <p className="font-body text-gray-400 text-sm mb-6">
              Kamu yakin mau hapus <span className="text-white font-medium">"{confirmDelete.title}"</span>? Ini gak bisa di-undo.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="btn-outline flex-1">Batal</button>
              <button
                onClick={() => handleDelete(confirmDelete.id)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-display font-bold py-2 rounded-lg transition-colors"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 glass px-5 py-3 rounded-xl text-sm font-body text-white z-50 animate-fadeInUp border border-primary/30">
          {toast}
        </div>
      )}
    </div>
  )
}
