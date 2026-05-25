import { useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'

const features = [
  { icon: '🛍️', title: 'Ribuan Produk', desc: 'Dari fashion sampai elektronik, semua ada di sini.' },
  { icon: '⚡', title: 'Pengiriman Cepat', desc: 'Order hari ini, sampai besok. Serius.' },
  { icon: '🔒', title: 'Transaksi Aman', desc: 'Uangmu aman, produknya nyata. Gak ada tipu-tipu.' },
  { icon: '💬', title: 'Customer Service', desc: 'Ada masalah? Tim kami siap bantu 24/7.' },
]

const stats = [
  { num: '50K+', label: 'Produk' },
  { num: '1.2M+', label: 'Pelanggan' },
  { num: '99%', label: 'Kepuasan' },
  { num: '24/7', label: 'Support' },
]

const marqueeItems = ['Belanja Hemat', 'Gratis Ongkir', 'Produk Original', 'Bayar Mudah', 'Return Policy', 'Flash Sale']

export default function About() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('animate-fadeInUp')
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen" style={{ background: '#1A1A2E' }}>
      <Navbar />

      {/* Hero */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center px-6 pt-20 overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 30% 50%, #2d1b4e 0%, #1A1A2E 60%)' }}
      >
        <div className="absolute top-32 right-10 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: '#FF6B35' }} />
        <div className="absolute bottom-20 left-1/3 w-56 h-56 rounded-full opacity-10 blur-3xl"
          style={{ background: '#7b2fff' }} />

        {/* floating circles decorative */}
        <div className="absolute right-32 top-40 w-20 h-20 rounded-full border border-orange-500 opacity-30 animate-float" />
        <div className="absolute right-52 top-64 w-10 h-10 rounded-full bg-orange-500 opacity-20 animate-float" style={{ animationDelay: '1s' }} />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="animate-fadeInUp">
            <span className="inline-block text-xs font-display font-bold tracking-widest text-primary uppercase mb-4 border border-primary px-3 py-1 rounded-full">
              #1 E-Commerce Indonesia
            </span>
          </div>
          <h1 className="font-display text-6xl md:text-7xl font-extrabold text-white leading-tight mb-6 animate-fadeInUp delay-100">
            Belanja itu
            <br />
            harus <span className="text-primary">Happy</span>
          </h1>
          <p className="font-body text-lg text-gray-400 max-w-lg mb-8 animate-fadeInUp delay-200">
            TokoHappy hadir buat kamu yang capek ribet. Produk lengkap, harga masuk akal,
            pengiriman ngebut. Sesimpel itu.
          </p>
          <div className="flex gap-4 animate-fadeInUp delay-300">
            <a href="/products" className="btn-primary text-base px-6 py-3">
              Mulai Belanja →
            </a>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-4 overflow-hidden border-y border-white/10"
        style={{ background: '#FF6B35' }}>
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-block mx-8 font-display font-bold text-white text-sm uppercase tracking-widest">
              ✦ {item}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="glass rounded-2xl p-6 text-center reveal opacity-0" style={{ animationFillMode: 'forwards' }}>
              <div className="font-display text-3xl font-extrabold text-primary">{s.num}</div>
              <div className="font-body text-sm text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About text */}
      <section className="py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-10 md:p-14 reveal opacity-0" style={{ animationFillMode: 'forwards' }}>
            <h2 className="font-display text-3xl font-bold text-white mb-4">Siapa itu TokoHappy?</h2>
            <p className="font-body text-gray-400 leading-relaxed mb-4">
              TokoHappy adalah platform e-commerce yang lahir dari frustrasi belanja online yang ribet.
              Kami percaya bahwa pengalaman berbelanja seharusnya menyenangkan, bukan bikin pusing.
            </p>
            <p className="font-body text-gray-400 leading-relaxed">
              Didirikan tahun 2024, kami terus berkembang dan sekarang sudah melayani jutaan pelanggan
              di seluruh Indonesia. Misi kami sederhana: bikin kamu happy tiap kali belanja.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-white text-center mb-12 reveal opacity-0" style={{ animationFillMode: 'forwards' }}>
            Kenapa pilih TokoHappy?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <div key={i} className="glass rounded-2xl p-6 flex gap-4 items-start reveal opacity-0 hover:-translate-y-1 transition-transform"
                style={{ animationFillMode: 'forwards', animationDelay: `${i * 0.1}s` }}>
                <span className="text-3xl">{f.icon}</span>
                <div>
                  <h3 className="font-display font-bold text-white mb-1">{f.title}</h3>
                  <p className="font-body text-sm text-gray-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center reveal opacity-0" style={{ animationFillMode: 'forwards' }}>
          <div className="glass rounded-3xl p-12"
            style={{ background: 'linear-gradient(135deg, rgba(255,107,53,0.15) 0%, rgba(123,47,255,0.1) 100%)' }}>
            <h2 className="font-display text-4xl font-extrabold text-white mb-4">
              Yuk, langsung coba!
            </h2>
            <p className="font-body text-gray-400 mb-6">
              Udah ratusan ribu orang yang buktiin sendiri. Giliran kamu.
            </p>
            <a href="/products" className="btn-primary px-8 py-3 text-base inline-block">
              Lihat Produk Sekarang →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-gray-600 font-body border-t border-white/5">
        © 2024 TokoHappy. All rights reserved.
      </footer>
    </div>
  )
}
