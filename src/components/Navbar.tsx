"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Master Paint logo" width={40} height={40} />
          <span className="text-lg font-bold text-primary">Master Paint</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href="#products">Products</a>
          <a href="#gallery">Gallery</a>
        </div>

        <div className="md:hidden">
          <details className="relative">
            <summary className="cursor-pointer px-2 py-1">Menu</summary>
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow p-2">
              <Link href="/" className="block py-1">Home</Link>
              <Link href="/about" className="block py-1">About</Link>
              <Link href="/contact" className="block py-1">Contact</Link>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
