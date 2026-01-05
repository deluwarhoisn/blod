'use client'

import { useLanguage } from '@/lib/LanguageContext'
import { FaGlobe } from 'react-icons/fa'

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn')
  }

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-3 py-2 rounded-full hover:bg-white/20 transition-all duration-300 border border-white/20"
      title={language === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
    >
      <FaGlobe className="text-sm" />
      <span className="text-sm font-medium">
        {language === 'bn' ? 'EN' : 'বাং'}
      </span>
    </button>
  )
}