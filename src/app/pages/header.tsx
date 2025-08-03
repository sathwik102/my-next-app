"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          MyLogo
        </Link>

        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link href="/routepages/home">Home</Link>
          <Link href="/routepages/about">About</Link>
          <Link href="/routepages/service">Services</Link>
          <Link href="/routepages/contactus">Contact</Link>
          <Link href="/routepages/users">users</Link>
        </nav>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 py-2 shadow-lg">
          <Link href="/" className="block py-2">Home</Link>
          <Link href="/about" className="block py-2">About</Link>
          <Link href="/services" className="block py-2">Services</Link>
          <Link href="/contact" className="block py-2">Contact</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
