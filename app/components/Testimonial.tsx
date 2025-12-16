"use client";

const testimonials = [
  {
    name: "Rizki Ahmad",
    role: "Pelanggan Premium",
    text: "Sepatu saya yang sudah kusam dan kotor kembali bersih seperti baru. Pelayanan sangat memuaskan dan hasilnya melebihi ekspektasi saya!",
    image: "https://picsum.photos/seed/person1/50/50.jpg",
  },
  {
    name: "Sarah Putri",
    role: "Pelanggan Setia",
    text: "Layanan pickup & delivery sangat membantu. Saya tidak perlu repot ke toko, sepatu sudah bersih dan rapi dikembalikan ke rumah. Recommended!",
    image: "https://picsum.photos/seed/person2/50/50.jpg",
  },
  {
    name: "Budi Santoso",
    role: "Pelanggan Ultimate",
    text: "Harga sebanding dengan kualitas. Sepatu kulit saya yang sudah lama tidak terpakai kembali hidup setelah dibersihkan di NEWT. Terima kasih!",
    image: "https://picsum.photos/seed/person3/50/50.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-title">
          <h2>Apa Kata Pelanggan Kami</h2>
          <p>Kepuasan pelanggan adalah prioritas utama kami</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <p className="testimonial-text">{item.text}</p>

              <div className="testimonial-author">
                <img
                  src={item.image}
                  alt={item.name}
                  className="author-image"
                />
                <div className="author-info">
                  <h4>{item.name}</h4>
                  <p>{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
