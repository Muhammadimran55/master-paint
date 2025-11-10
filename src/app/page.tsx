import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-12">

      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden">
        <div className="relative h-72 md:h-[460px]">
          <Image src="/master1.jpg" alt="Master Paint Hero" fill className="object-cover" />
          <div className="absolute inset-0 hero-overlay"></div>

          <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-20 text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold">Master Paints</h1>
            <p className="mt-4 max-w-xl text-white/90">
              Bringing vibrant colors and lasting protection to your walls — trusted for generations.
            </p>
            <div className="mt-6 flex gap-4">
              <Link href="#products" className="bg-primary px-4 py-2 rounded text-white font-semibold">Our Products</Link>
              <Link href="/contact" className="border border-white px-4 py-2 rounded font-semibold hover:bg-white hover:text-primary transition">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Cards */}
      <section id="products" className="grid md:grid-cols-3 gap-6">
        {[
          { title: "Interior Paints", desc: "Smooth, washable finishes with high coverage." },
          { title: "Exterior Paints", desc: "Weatherproof protection and color retention." },
          { title: "Industrial Coatings", desc: "Durable coatings for industry & marine." },
        ].map((item) => (
          <div key={item.title} className="bg-white p-6 rounded-xl card-shadow text-center">
            <h3 className="font-semibold text-primary">{item.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Gallery */}
      <section id="gallery" className="grid md:grid-cols-3 gap-6">
        <Image src="/master2.jpg" alt="Gallery 1" width={500} height={300} className="rounded-lg object-cover" />
        <Image src="/master3.jpg" alt="Gallery 2" width={500} height={300} className="rounded-lg object-cover" />
        <div className="bg-white p-6 rounded-xl card-shadow">
          <h3 className="text-xl font-semibold text-primary">Our Finishes</h3>
          <p className="text-sm text-gray-600 mt-2">
            Explore rich colors and silky finishes that transform spaces with elegance.
          </p>
          <Link href="/about" className="inline-block mt-4 text-primary font-semibold">Read Our Story →</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold">Need help choosing the perfect color?</h2>
        <p className="mt-2">Talk to our color experts today and bring your dream walls to life.</p>
        <Link href="/contact" className="inline-block mt-4 bg-white text-primary px-6 py-2 rounded font-semibold">Get in Touch</Link>
      </section>

    </div>
  );
}
