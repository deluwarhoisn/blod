'use client'

import { useLanguage } from '@/lib/LanguageContext'

export default function BloodDonationInfo() {
  const { t, language } = useLanguage()

  const healthBenefits = language === 'bn' ? [
    '• হৃদযন্ত্রের স্বাস্থ্য উন্নত হয়',
    '• রক্তচাপ নিয়ন্ত্রণে থাকে',
    '• নতুন রক্তকণিকা তৈরি হয়',
    '• ক্যান্সারের ঝুঁকি কমে'
  ] : [
    '• Improves heart health',
    '• Controls blood pressure',
    '• Generates new blood cells',
    '• Reduces cancer risk'
  ]

  const socialBenefits = language === 'bn' ? [
    '• একটি জীবন বাঁচানোর সুযোগ',
    '• সমাজসেবার অংশগ্রহণ',
    '• মানবিক মূল্যবোধ বৃদ্ধি',
    '• পুণ্যের কাজে অংশীদার'
  ] : [
    '• Opportunity to save a life',
    '• Participate in social service',
    '• Increase humanitarian values',
    '• Partner in good deeds'
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-blood to-accent text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="glass-card p-8 shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {t('bloodDonationBenefits')}
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl">
            <p className="leading-relaxed">
              {t('eligibilityText')}
            </p>
            
            <div className="border-t border-white border-opacity-30 pt-6">
              <p className="leading-relaxed font-medium">
                {t('manyBenefits')}
              </p>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6 text-left">
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold mb-3">{t('healthBenefits')}</h3>
              <ul className="space-y-2 text-sm md:text-base">
                {healthBenefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>
            
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold mb-3">{t('socialBenefits')}</h3>
              <ul className="space-y-2 text-sm md:text-base">
                {socialBenefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
            <p className="text-lg font-medium">
              {t('safetyNote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}