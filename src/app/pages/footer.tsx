import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-[427px]">
      <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400">MyLogo</h2>
          <p className="mt-3 text-sm text-gray-300">
            Building modern websites with React and Next.js. Your success is our priority.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <p className="text-sm text-gray-300">Email: support@example.com</p>
          <p className="text-sm text-gray-300">Phone: +91 98765 43210</p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <Link href="#"><Facebook size={20} className="text-blue-500" /></Link>
            <Link href="#"><Twitter size={20} className="text-blue-400" /></Link>
            <Link href="#"><Instagram size={20} className="text-pink-500" /></Link>
            <Link href="#"><Mail size={20} className="text-green-400" /></Link>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-gray-400 mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} MyCompany. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
