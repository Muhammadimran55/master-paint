import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-gray-300 mt-12">
      <div className="container mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-primary mb-2">Master Paint</h3>
          <p className="text-sm">
            Premium paints and coatings trusted across Pakistan. Designed for durability, color, and beauty.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><a href="#products">Products</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Contact Info</h4>
          <p className="text-sm">
            123 Paint Avenue, Industrial Area, Lahore, Pakistan<br />
            Phone: +92-42-12345678<br />
            Email: <a href="mailto:info@masterpaint.com" className="text-primary">info@masterpaint.com</a>
          </p>
        </div>
      </div>
      <div className="text-center text-xs border-t border-gray-700 py-3">
        © {new Date().getFullYear()} Master Paint — All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
