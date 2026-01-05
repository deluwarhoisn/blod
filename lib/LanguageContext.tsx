'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'bn' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  bn: {
    // Navigation
    home: 'হোম',
    about: 'আমাদের সম্পর্কে',
    services: 'সেবাসমূহ',
    statistics: 'পরিসংখ্যান',
    contact: 'যোগাযোগ',
    donors: 'রক্তদাতা',
    track: 'ট্র্যাক করুন',
    bloodRequest: 'রক্তের আবেদন',
    admin: 'অ্যাডমিন',
    
    // Hero Section
    heroTitle: 'রক্তের বন্ধনে গড়ি, মানবিক কলমাকান্দা',
    heroSubtitle: 'আপনার এক ব্যাগ রক্ত বাঁচাতে পারে একটি মুমূর্ষু প্রাণ',
    contactForBlood: 'রক্তের জন্য যোগাযোগ করুন',
    learnMore: 'আরও জানুন',
    
    // Blood Donation Info
    bloodDonationBenefits: 'রক্তদানের উপকারিতা',
    eligibilityText: 'আপনার বয়স ১৮ বছরের এর উপরে হলে ওজন ৫০+ হলে আপনি রক্তদান করতে পারেন।',
    manyBenefits: 'রক্তদানের অনেক উপকারিতা রয়েছে',
    healthBenefits: 'স্বাস্থ্যগত উপকার',
    socialBenefits: 'সামাজিক উপকার',
    safetyNote: 'প্রতি ৩ মাস অন্তর রক্তদান করা নিরাপদ এবং স্বাস্থ্যকর',
    
    // Donors Page
    donorsList: 'রক্তদাতাদের তালিকা',
    bloodGroup: 'রক্তের গ্রুপ',
    area: 'এলাকা',
    searchName: 'নাম খুঁজুন',
    allGroups: 'সব গ্রুপ',
    allAreas: 'সব এলাকা',
    searchPlaceholder: 'নাম লিখুন...',
    reset: 'রিসেট',
    age: 'বছর',
    lastDonation: 'শেষ দান',
    contactBtn: 'যোগাযোগ',
    available: 'উপলব্ধ',
    unavailable: 'অনুপলব্ধ',
    noDonorsFound: 'কোনো রক্তদাতা পাওয়া যায়নি। অনুগ্রহ করে অন্য শর্ত দিয়ে খুঁজুন।',
    
    // Organization Name
    orgName: 'কলমাকান্দা যুব রক্তদান ফাউন্ডেশন',
    orgShortName: 'KYBDF'
  },
  en: {
    // Navigation
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    statistics: 'Statistics',
    contact: 'Contact',
    donors: 'Donors',
    track: 'Track',
    bloodRequest: 'Blood Request',
    admin: 'Admin',
    
    // Hero Section
    heroTitle: 'Building Humanity Through Blood Bonds, Kolmakanda',
    heroSubtitle: 'Your one bag of blood can save a dying life',
    contactForBlood: 'Contact for Blood',
    learnMore: 'Learn More',
    
    // Blood Donation Info
    bloodDonationBenefits: 'Benefits of Blood Donation',
    eligibilityText: 'If you are over 18 years old and weigh 50+ kg, you can donate blood.',
    manyBenefits: 'Blood donation has many benefits',
    healthBenefits: 'Health Benefits',
    socialBenefits: 'Social Benefits',
    safetyNote: 'Donating blood every 3 months is safe and healthy',
    
    // Donors Page
    donorsList: 'Donors List',
    bloodGroup: 'Blood Group',
    area: 'Area',
    searchName: 'Search Name',
    allGroups: 'All Groups',
    allAreas: 'All Areas',
    searchPlaceholder: 'Enter name...',
    reset: 'Reset',
    age: 'years',
    lastDonation: 'Last Donation',
    contactBtn: 'Contact',
    available: 'Available',
    unavailable: 'Unavailable',
    noDonorsFound: 'No donors found. Please try different search criteria.',
    
    // Organization Name
    orgName: 'Kolmakanda Youth Blood Donation Foundation',
    orgShortName: 'KYBDF'
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('bn')

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['bn']] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}