"use client";

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-content">

          <div className="footer-column">
            <h3>NEWT</h3>
            <p>
              Jasa cuci sepatu premium dengan teknologi terkini untuk menjaga
              kualitas dan ketahanan sepatu kesayangan Anda.
            </p>

            <div className="social-links">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaWhatsapp /></a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Beranda</a></li>
              <li><a href="#services">Layanan</a></li>
              <li><a href="#pricing">Harga</a></li>
              <li><a href="#booking">Booking</a></li>
              <li><a href="#testimonials">Testimoni</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Layanan Kami</h3>
            <ul className="footer-links">
              <li><a href="#">Deep Cleaning</a></li>
              <li><a href="#">Protection</a></li>
              <li><a href="#">Repainting</a></li>
              <li><a href="#">Repairs</a></li>
              <li><a href="#">Whitening</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Kontak Kami</h3>
            <p><FaMapMarkerAlt /> Jl. Sudirman No. 123, Jakarta Pusat</p>
            <p><FaPhoneAlt /> +62 812-3456-7890</p>
            <p><FaEnvelope /> info@newtclean.com</p>
            <p><FaClock /> Senin - Sabtu: 09:00 - 18:00</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 NEWT. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
  