'use client'

import { FaArrowDown } from 'react-icons/fa'

export default function Hero() {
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
        backgroundImage: `linear-gradient(135deg, rgba(211, 47, 47, 0.8), rgba(183, 28, 28, 0.8)), url('https://images.unsplash.com/photo-1615461066841-6116ecaaba0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg animate-fade-in-up">
          রক্তের বন্ধনে গড়ি, মানবিক কলমাকান্দা
        </h1>
        <p className="text-lg md:text-2xl mb-8 animate-fade-in-up-delay">
          আপনার এক ব্যাগ রক্ত বাঁচাতে পারে একটি মুমূর্ষু প্রাণ
        </p>
        <div className="space-x-4 animate-fade-in-up-delay-2">
          <button
            onClick={scrollToContact}
            className="btn-primary"
          >
            রক্তের জন্য যোগাযোগ করুন
          </button>
          <button
            onClick={scrollToAbout}
            className="btn-outline"
          >
            আরও জানুন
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