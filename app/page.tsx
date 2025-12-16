"use client";

import { useEffect } from "react";
import Script from "next/script";
import Footer from "./components/Footer";
import Testimonials from "./components/Testimonial";

export default function Home() {
  useEffect(() => {
    // Hilangkan preloader setelah halaman siap
    const preloader = document.querySelector(".preloader");
    if (preloader) {
      setTimeout(() => {
        preloader.classList.add("hidden");
      }, 1500);
    }
  }, []);

  return (
    <>
      {/* Curtain & Preloader */}
      <div className="curtain"></div>
      <div className="preloader">
        <div className="preloader-logo">
          <i className="fas fa-shoe-prints"></i>
          <span style={{ marginLeft: "10px" }}>NEWT</span>
        </div>
      </div>

      {/* Header */}
      <header>
        <div className="container">
          <nav>
            <div className="logo">
              <i className="fas fa-shoe-prints"></i>
              Newt.Shoes and clean
            </div>
            <ul className="nav-links">
              <li><a href="#home">Beranda</a></li>
              <li><a href="#services">Layanan</a></li>
              <li><a href="#pricing">Harga</a></li>
              <li><a href="#booking">Booking</a></li>
              <li><a href="#testimonials">Testimoni</a></li>
              <li><a href="#contact">Kontak</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                Sepatu Bersih, <span>Penampilan Memukau</span>
              </h1>
              <p>
                Jasa cuci sepatu premium dengan kemudahan dimana saja dan kapan saja
              </p>
              <div>
                <a href="#booking" className="btn">Booking Sekarang</a>
                <a href="#services" className="btn btn-outline">Lihat Layanan</a>
              </div>
            </div>

            <div className="carousel">
              <div className="carousel-track">
                <img src="/img/Sepatu 1.png" className="carousel-slide" alt="Sepatu 1" />
                <img src="/img/Sepatu 2.png" className="carousel-slide" alt="Sepatu 2" />
                <img src="/img/Sepatu 3.png" className="carousel-slide" alt="Sepatu 3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Layanan Kami</h2>
            <p>Kami menyediakan berbagai layanan pembersihan sepatu</p>
          </div>

          <div className="services-grid">
            {[
              { icon: "fa-tint", title: "Deep Cleaning" },
              { icon: "fa-shield-alt", title: "Protection" },
              { icon: "fa-palette", title: "Repainting" },
              { icon: "fa-cut", title: "Repairs" },
              { icon: "fa-magic", title: "Whitening" },
              { icon: "fa-truck", title: "Pickup & Delivery" },
            ].map((item, i) => (
              <div className="service-card" key={i}>
                <div className="service-icon">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <h3>{item.title}</h3>
                <p>
                  Layanan profesional dengan standar kualitas tinggi untuk sepatu Anda.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing" id="pricing">
        <div className="container">
          <div className="section-title">
            <h2>Paket & Harga</h2>
          </div>

          <div className="pricing-grid">
            {[
              { name: "Basic", price: "35K", days: "2 hari" },
              { name: "Premium", price: "60K", days: "3 hari" },
              { name: "Ultimate", price: "90K", days: "5 hari" },
            ].map((p, i) => (
              <div className="pricing-card" key={i}>
                <div className="pricing-header">
                  <h3>{p.name}</h3>
                  <div className="pricing-price">Rp {p.price}</div>
                </div>
                <div className="pricing-body">
                  <ul className="pricing-features">
                    <li><i className="fas fa-check"></i> Estimasi {p.days}</li>
                    <li><i className="fas fa-check"></i> Pembersihan maksimal</li>
                    <li><i className="fas fa-check"></i> Garansi</li>
                  </ul>
                  <a href="#booking" className="btn" style={{ width: "100%", textAlign: "center" }}>
                    Pilih Paket
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="booking" id="booking">
        <div className="container">
          <div className="section-title">
            <h2>Form Booking</h2>
            <p>Isi form di bawah ini untuk memesan layanan kami</p>
          </div>

          <form id="bookingForm" className="booking-form">
            <div className="form-row">
              <div className="form-group">
                <label>Nama Lengkap</label>
                <input id="name" type="text" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Nomor Telepon</label>
                <input id="phone" type="tel" className="form-control" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input id="email" type="email" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Alamat</label>
                <input id="address" type="text" className="form-control" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Jenis Sepatu</label>
                <select id="shoes-type" className="form-control" required>
                  <option value="">Pilih Jenis Sepatu</option>
                  <option>Sneakers</option>
                  <option>Boots</option>
                  <option>Formal</option>
                </select>
              </div>
              <div className="form-group">
                <label>Jumlah Pasang</label>
                <input id="quantity" type="number" min="1" defaultValue={1} className="form-control" />
              </div>
            </div>

            <div className="form-group">
              <label>Tanggal Pengambilan</label>
              <input id="date" type="date" className="form-control" required />
            </div>

            <div className="form-group">
              <label>Catatan Tambahan</label>
              <textarea id="notes" className="form-control" rows={4}></textarea>
            </div>

            <div className="form-group">
              <label>
                <input id="pickup" type="checkbox" /> Pickup & Delivery (+Rp 10K)
              </label>
            </div>

            <div className="form-submit">
              <button type="submit" className="btn btn-submit">
                Kirim Booking
              </button>
            </div>
          </form>
        </div>
      </section>

      <Testimonials/>
      <Footer/>

      {/* Script Lama */}
      <Script src="/js/javascript.js" strategy="afterInteractive" />
    </>
  );
}
