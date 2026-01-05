'use client'

import Link from 'next/link'
import { FaHeart, FaBars, FaTimes } from 'react-icons/fa'
import { useState } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import LanguageToggle from './LanguageToggle'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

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
    <nav className="bg-gradient-to-r from-blood to-accent fixed w-full top-0 z-40 shadow-lg backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center text-white text-lg md:text-xl font-bold hover:text-white/80 transition-colors">
            <div className="w-10 h-10 mr-3 flex items-center justify-center bg-red-500 rounded-full shadow-lg">
              <span className="text-white text-xl">❤</span>
            </div>
            <div className="flex flex-col">
              <span className="hidden xl:inline text-sm leading-tight">{t('orgName')}</span>
              <span className="xl:hidden text-base">{t('orgShortName')}</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-white/80 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-white/10"
              >
                {t('home')}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-white hover:text-white/80 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-white/10"
              >
                {t('about')}
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-white hover:text-white/80 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-white/10"
              >
                {t('services')}
              </button>
              <button
                onClick={() => scrollToSection('stats')}
                className="text-white hover:text-white/80 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-white/10"
              >
                {t('statistics')}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-white hover:text-white/80 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-white/10"
              >
                {t('contact')}
              </button>
              <Link
                href="/donors"
                className="text-white hover:text-white/80 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-white/10"
              >
                {t('donors')}
              </Link>
              <Link
                href="/track"
                className="text-white hover:text-white/80 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-white/10"
              >
                {t('track')}
              </Link>
              <Link
                href="/request"
                className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-colors border border-white/20 shadow-lg"
              >
                {t('bloodRequest')}
              </Link>
              <Link
                href="/admin"
                className="bg-yellow-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-yellow-600/90 transition-colors shadow-lg"
              >
                {t('admin')}
              </Link>
              <LanguageToggle />
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-3">
            <LanguageToggle />
            <button
              onClick={toggleMenu}
              className="text-white hover:text-white/80 p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gradient-to-r from-blood-dark to-accent-dark backdrop-blur-sm">
              <button
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-white/80 block px-3 py-2 text-base font-medium w-full text-left"
              >
                {t('home')}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-white hover:text-white/80 block px-3 py-2 text-base font-medium w-full text-left"
              >
                {t('about')}
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-white hover:text-white/80 block px-3 py-2 text-base font-medium w-full text-left"
              >
                {t('services')}
              </button>
              <button
                onClick={() => scrollToSection('stats')}
                className="text-white hover:text-white/80 block px-3 py-2 text-base font-medium w-full text-left"
              >
                {t('statistics')}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-white hover:text-white/80 block px-3 py-2 text-base font-medium w-full text-left"
              >
                {t('contact')}
              </button>
              <Link
                href="/donors"
                className="text-white hover:text-white/80 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t('donors')}
              </Link>
              <Link
                href="/track"
                className="text-white hover:text-white/80 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t('track')}
              </Link>
              <Link
                href="/request"
                className="bg-white/20 backdrop-blur-sm text-white block px-3 py-2 rounded text-base font-medium hover:bg-white/30 transition-colors mx-3 mt-2 text-center border border-white/20"
                onClick={() => setIsOpen(false)}
              >
                {t('bloodRequest')}
              </Link>
              <Link
                href="/admin"
                className="bg-yellow-500/90 backdrop-blur-sm text-white block px-3 py-2 rounded text-base font-medium hover:bg-yellow-600/90 transition-colors mx-3 mt-2 text-center"
                onClick={() => setIsOpen(false)}
              >
                {t('admin')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}