'use client'

import Link from 'next/link'
import { FaHeart, FaBars, FaTimes } from 'react-icons/fa'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <nav className="bg-blood fixed w-full top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center text-white text-lg md:text-xl font-bold hover:text-blood-light transition-colors">
            <FaHeart className="mr-2" />
            <span className="hidden sm:inline">কলমাকান্দা যুব রক্তদান ফাউন্ডেশন</span>
            <span className="sm:hidden">KYBDF</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <button
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-blood-light px-3 py-2 text-sm font-medium transition-colors"
              >
                হোম
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-white hover:text-blood-light px-3 py-2 text-sm font-medium transition-colors"
              >
                আমাদের সম্পর্কে
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-white hover:text-blood-light px-3 py-2 text-sm font-medium transition-colors"
              >
                সেবাসমূহ
              </button>
              <button
                onClick={() => scrollToSection('stats')}
                className="text-white hover:text-blood-light px-3 py-2 text-sm font-medium transition-colors"
              >
                পরিসংখ্যান
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-white hover:text-blood-light px-3 py-2 text-sm font-medium transition-colors"
              >
                যোগাযোগ
              </button>
              <Link
                href="/donors"
                className="text-white hover:text-blood-light px-3 py-2 text-sm font-medium transition-colors"
              >
                রক্তদাতা
              </Link>
              <Link
                href="/request"
                className="bg-white text-blood px-4 py-2 rounded-full text-sm font-medium hover:bg-blood-light hover:text-white transition-colors"
              >
                রক্তের আবেদন
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-blood-light p-2"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-blood-dark">
              <button
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-blood-light block px-3 py-2 text-base font-medium w-full text-left"
              >
                হোম
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-white hover:text-blood-light block px-3 py-2 text-base font-medium w-full text-left"
              >
                আমাদের সম্পর্কে
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-white hover:text-blood-light block px-3 py-2 text-base font-medium w-full text-left"
              >
                সেবাসমূহ
              </button>
              <button
                onClick={() => scrollToSection('stats')}
                className="text-white hover:text-blood-light block px-3 py-2 text-base font-medium w-full text-left"
              >
                পরিসংখ্যান
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-white hover:text-blood-light block px-3 py-2 text-base font-medium w-full text-left"
              >
                যোগাযোগ
              </button>
              <Link
                href="/donors"
                className="text-white hover:text-blood-light block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                রক্তদাতা
              </Link>
              <Link
                href="/request"
                className="bg-white text-blood block px-3 py-2 rounded text-base font-medium hover:bg-blood-light hover:text-white transition-colors mx-3 mt-2 text-center"
                onClick={() => setIsOpen(false)}
              >
                রক্তের আবেদন
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}