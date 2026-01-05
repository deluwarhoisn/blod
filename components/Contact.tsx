'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaPaperPlane, FaSpinner, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'

interface ContactFormData {
  name: string
  phone: string
  email?: string
  bloodGroup: string
  requestType: 'need' | 'donate' | ''
  message: string
}

interface FormErrors {
  name?: string
  phone?: string
  email?: string
  bloodGroup?: string
  requestType?: string
  message?: string
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    bloodGroup: '',
    requestType: '',
    message: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim() || formData.name.length < 2) {
      newErrors.name = 'নাম কমপক্ষে ২ অক্ষরের হতে হবে'
    }

    if (!formData.phone.trim() || !/^01[3-9]\d{8}$/.test(formData.phone)) {
      newErrors.phone = 'সঠিক বাংলাদেশি ফোন নম্বর দিন'
    }

    if (formData.email && !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'সঠিক ইমেইল ঠিকানা দিন'
    }

    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'রক্তের গ্রুপ নির্বাচন করুন'
    }

    if (!formData.requestType) {
      newErrors.requestType = 'আবেদনের ধরন নির্বাচন করুন'
    }

    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = 'কমপক্ষে ১০ অক্ষর লিখুন'
    }

    console.log('Validation errors:', newErrors)
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    console.log('Form submitted with data:', formData)
    
    if (!validateForm()) {
      console.log('Form validation failed:', errors)
      return
    }

    console.log('Form validation passed, submitting...')
    setIsLoading(true)
    setShowSuccess(false)
    setShowError(false)

    try {
      // Create contact message object
      const contactMessage = {
        id: Date.now().toString(),
        name: formData.name,
        phone: formData.phone,
        email: formData.email || '',
        bloodGroup: formData.bloodGroup,
        requestType: formData.requestType,
        message: formData.message,
        createdAt: new Date().toISOString(),
        status: 'unread' as const
      }

      // Save to localStorage
      const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]')
      existingMessages.push(contactMessage)
      localStorage.setItem('contactMessages', JSON.stringify(existingMessages))

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Show success message
      setShowSuccess(true)
      
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        bloodGroup: '',
        requestType: '',
        message: ''
      })

      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false)
      }, 5000)

    } catch (error) {
      console.error('Contact form error:', error)
      setShowError(true)
      
      // Hide error message after 5 seconds
      setTimeout(() => {
        setShowError(false)
      }, 5000)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">রক্তের প্রয়োজন? অথবা ডোনার হতে চান?</h2>
        
        {/* Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-600 mb-3 flex items-center">
              🚨 জরুরি রক্তের প্রয়োজন?
            </h3>
            <p className="text-red-700 mb-4">
              যদি আপনার জরুরি রক্তের প্রয়োজন হয় (হাসপাতালে রোগী আছে), তাহলে নিচের বাটনে ক্লিক করুন।
            </p>
            <Link
              href="/request"
              className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-bold"
            >
              জরুরি রক্তের আবেদন করুন
            </Link>
          </div>
          
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-600 mb-3 flex items-center">
              💚 সাধারণ যোগাযোগ
            </h3>
            <p className="text-green-700 mb-4">
              রক্তদাতা হতে চান বা সাধারণ তথ্যের জন্য নিচের ফর্ম পূরণ করুন।
            </p>
            <p className="text-green-600 font-medium">
              ⬇️ নিচের ফর্ম ব্যবহার করুন
            </p>
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
            <p className="text-blue-700 text-sm">
              <strong>নোট:</strong> এই ফর্মটি সাধারণ যোগাযোগ এবং রক্তদাতা registration এর জন্য। 
              জরুরি রক্তের প্রয়োজনে উপরের লাল বাটন ব্যবহার করুন।
            </p>
          </div>
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                  আপনার নাম *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blood transition-colors"
                  placeholder="আপনার পূর্ণ নাম লিখুন"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">
                  মোবাইল নম্বর *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blood transition-colors"
                  placeholder="01XXXXXXXXX"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="bloodGroup" className="block text-sm font-bold text-gray-700 mb-2">
                  রক্তের গ্রুপ *
                </label>
                <select
                  id="bloodGroup"
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blood transition-colors"
                >
                  <option value="">রক্তের গ্রুপ নির্বাচন করুন</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
                {errors.bloodGroup && (
                  <p className="text-red-500 text-sm mt-1">{errors.bloodGroup}</p>
                )}
              </div>

              <div>
                <label htmlFor="requestType" className="block text-sm font-bold text-gray-700 mb-2">
                  আবেদনের ধরন *
                </label>
                <select
                  id="requestType"
                  name="requestType"
                  value={formData.requestType}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blood transition-colors"
                >
                  <option value="">নির্বাচন করুন</option>
                  <option value="need">রক্তের প্রয়োজন</option>
                  <option value="donate">রক্তদান করতে চাই</option>
                </select>
                {errors.requestType && (
                  <p className="text-red-500 text-sm mt-1">{errors.requestType}</p>
                )}
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                ইমেইল (ঐচ্ছিক)
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blood transition-colors"
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                বিস্তারিত বিবরণ *
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="ঠিকানা, রোগীর সমস্যা বা অন্যান্য তথ্য লিখুন..."
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blood transition-colors"
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blood text-white py-3 px-6 rounded-lg font-bold hover:bg-blood-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  <span>পাঠানো হচ্ছে...</span>
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  <span>বার্তা পাঠান</span>
                </>
              )}
            </button>

            {/* Success Message */}
            {showSuccess && (
              <div className="mt-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center space-x-2">
                <FaCheckCircle />
                <span>আপনার বার্তা সফলভাবে পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।</span>
              </div>
            )}

            {/* Error Message */}
            {showError && (
              <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center space-x-2">
                <FaExclamationCircle />
                <span>দুঃখিত, কোনো সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা সরাসরি ফোন করুন: +৮৮ ০৯৬ ৩৮ ৫৫ ৮০ ৫৭</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}