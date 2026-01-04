'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast, { Toaster } from 'react-hot-toast'
import { FaPaperPlane, FaSpinner, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'
import { contactAPI } from '@/lib/api'

interface ContactFormData {
  name: string
  phone: string
  email?: string
  bloodGroup: string
  requestType: 'need' | 'donate'
  message: string
}

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false)
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormData>()

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true)
    
    try {
      const response = await contactAPI.submit(data)
      
      if (response.data.success) {
        toast.success('আপনার বার্তা সফলভাবে পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।')
        reset()
      }
    } catch (error: any) {
      console.error('Contact form error:', error)
      toast.error(error.response?.data?.message || 'বার্তা পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Toaster position="top-center" />
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">রক্তের প্রয়োজন? অথবা ডোনার হতে চান?</h2>
          
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                    আপনার নাম *
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register('name', { 
                      required: 'নাম আবশ্যক',
                      minLength: { value: 2, message: 'নাম কমপক্ষে ২ অক্ষরের হতে হবে' }
                    })}
                    className="form-input"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">
                    মোবাইল নম্বর *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    {...register('phone', { 
                      required: 'ফোন নম্বর আবশ্যক',
                      pattern: {
                        value: /^01[3-9]\d{8}$/,
                        message: 'সঠিক বাংলাদেশি ফোন নম্বর দিন'
                      }
                    })}
                    className="form-input"
                    placeholder="01XXXXXXXXX"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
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
                    {...register('bloodGroup', { required: 'রক্তের গ্রুপ নির্বাচন করুন' })}
                    className="form-input"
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
                    <p className="text-red-500 text-sm mt-1">{errors.bloodGroup.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="requestType" className="block text-sm font-bold text-gray-700 mb-2">
                    আবেদনের ধরন *
                  </label>
                  <select
                    id="requestType"
                    {...register('requestType', { required: 'আবেদনের ধরন নির্বাচন করুন' })}
                    className="form-input"
                  >
                    <option value="">নির্বাচন করুন</option>
                    <option value="need">রক্তের প্রয়োজন</option>
                    <option value="donate">রক্তদান করতে চাই</option>
                  </select>
                  {errors.requestType && (
                    <p className="text-red-500 text-sm mt-1">{errors.requestType.message}</p>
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
                  {...register('email', {
                    pattern: {
                      value: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                      message: 'সঠিক ইমেইল ঠিকানা দিন'
                    }
                  })}
                  className="form-input"
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                  বিস্তারিত বিবরণ *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  {...register('message', { 
                    required: 'বিস্তারিত বিবরণ আবশ্যক',
                    minLength: { value: 10, message: 'কমপক্ষে ১০ অক্ষর লিখুন' }
                  })}
                  placeholder="ঠিকানা, রোগীর সমস্যা বা অন্যান্য তথ্য লিখুন..."
                  className="form-input"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
            </form>
          </div>
        </div>
      </section>
    </>
  )
}