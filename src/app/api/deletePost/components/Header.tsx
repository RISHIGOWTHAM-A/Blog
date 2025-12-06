'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  // Show back button only if NOT on home page
  const showBackButton = pathname !== "/";

  return (
    <header className="w-full relative overflow-hidden bg-linear-to-br from-rose-50 via-rose-50 to-amber-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Left side container with Back Button + Logo */}
          <div className="flex items-center space-x-3">

            {/* BACK BUTTON — only visible when not on home */}
            {showBackButton && (
              <button
                onClick={() => router.push('/')}
                className="md:inline-flex inline-flex items-center px-3 py-1 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition-colors"
              >
                ← Back
              </button>
            )}

            {/* Logo */}
            <div className="flex-shrink-0 text-xl font-bold">
              <Link href="/" className="text-black">+ Cureva</Link>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <Link href="/pages/about" className="text-gray-700 hover:text-teal-600 transition-colors">About</Link>
              <Link href="/pages/service" className="text-gray-700 hover:text-teal-600 transition-colors">Services</Link>
              <Link href="/pages/Doctors" className="text-gray-700 hover:text-teal-600 transition-colors">Doctors</Link>
              <Link href="/pages/Blog" className="text-gray-700 hover:text-teal-600 transition-colors">Blog</Link>
            </nav>

            {/* Contact Button */}
            <Link
              href="#"
              className="hidden md:inline-flex items-center px-4 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors"
            >
              Contact us →
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 py-5 space-y-4 bg-white shadow-md flex flex-col items-center text-center">

          <Link href="/pages/about" className="text-gray-700 hover:text-teal-600 text-lg">
            About
          </Link>

          <Link href="/pages/services" className="text-gray-700 hover:text-teal-600 text-lg">
            Services
          </Link>

          <Link href="/pages/Doctors" className="text-gray-700 hover:text-teal-600 text-lg">
            Doctors
          </Link>

          <Link href="/pages/Blog" className="text-gray-700 hover:text-teal-600 text-lg">
            Blog
          </Link>

          <Link
            href="#"
            className="px-6 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 text-lg"
          >
            Contact us →
          </Link>
        </div>
      )}
    </header>
  );
}
