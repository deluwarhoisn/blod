'use client'

import { FaArrowDown } from 'react-icons/fa'
import { useLanguage } from '@/lib/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToAbout = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      id="home"
      className="relative h-screen flex flex-col justify-center items-center text-center text-white"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(8, 145, 178, 0.8), rgba(16, 185, 129, 0.8)), url('https://images.unsplash.com/photo-1615461066841-6116ecaaba0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 flex items-center justify-center bg-red-500 rounded-full shadow-2xl animate-fade-in-up border-4 border-white/30">
              <span className="text-white text-6xl md:text-7xl">❤</span>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-r from-red-500/20 to-pink-500/20 blur-xl -z-10 animate-pulse"></div>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg animate-fade-in-up">
          {t('heroTitle')}
        </h1>
        <p className="text-lg md:text-2xl mb-8 animate-fade-in-up-delay">
          {t('heroSubtitle')}
        </p>
        <div className="space-x-4 animate-fade-in-up-delay-2">
          <button
            onClick={scrollToContact}
            className="btn-primary"
          >
            {t('contactForBlood')}
          </button>
          <button
            onClick={scrollToAbout}
            className="btn-outline"
          >
            {t('learnMore')}
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <FaArrowDown className="text-white text-2xl opacity-70" />
      </div>
    </section>
  )
}