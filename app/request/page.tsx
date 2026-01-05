'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaHeart, FaUser, FaTint, FaExclamationTriangle, FaHospital, FaPhone, FaPaperPlane, FaSpinner, FaCheckCircle, FaExclamationCircle, FaPhoneAlt } from 'react-icons/fa'

export default function RequestPage() {
  const [formData, setFormData] = useState({
    patientName: '',
    patientAge: '',
    disease: '',
    bloodGroup: '',
    bloodBags: '',
    neededDate: '',
    urgency: '',
    hospital: '',
    hospitalAddress: '',
    doctorName: '',
    contactName: '',
    contactPhone: '',
    alternatePhone: '',
    relation: '',
    additionalInfo: ''
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [requestId, setRequestId] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setShowSuccess(false)
    setShowError(false)

    // Generate request ID with KYBDF prefix
    const newRequestId = 'KYBDF' + Date.now().toString().slice(-6)
    setRequestId(newRequestId)

    // Create request object
    const requestData = {
      id: Date.now().toString(),
      requestId: newRequestId,
      patientName: formData.patientName,
      patientAge: parseInt(formData.patientAge),
      disease: formData.disease,
      bloodGroup: formData.bloodGroup,
      bloodBags: parseInt(formData.bloodBags),
      neededDate: formData.neededDate,
      urgency: formData.urgency as 'emergency' | 'urgent' | 'normal',
      hospital: formData.hospital,
      hospitalAddress: formData.hospitalAddress,
      doctorName: formData.doctorName,
      contactName: formData.contactName,
      contactPhone: formData.contactPhone,
      alternatePhone: formData.alternatePhone,
      relation: formData.relation,
      additionalInfo: formData.additionalInfo,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    }

    // Simulate API call
    setTimeout(() => {
      try {
        // Save to localStorage
        const existingRequests = JSON.parse(localStorage.getItem('bloodRequests') || '[]')
        existingRequests.push(requestData)
        localStorage.setItem('bloodRequests', JSON.stringify(existingRequests))

        setIsLoading(false)
        setShowSuccess(true)
        
        // Reset form
        setFormData({
          patientName: '',
          patientAge: '',
          disease: '',
          bloodGroup: '',
          bloodBags: '',
          neededDate: '',
          urgency: '',
          hospital: '',
          hospitalAddress: '',
          doctorName: '',
          contactName: '',
          contactPhone: '',
          alternatePhone: '',
          relation: '',
          additionalInfo: ''
        })

        // Hide success message after 8 seconds
        setTimeout(() => {
          setShowSuccess(false)
        }, 8000)
      } catch (error) {
        setIsLoading(false)
        setShowError(true)
      }
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-blood shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center text-white text-xl font-bold hover:text-blood-light transition-colors">
              <FaHeart className="mr-2" />
              কলমাকান্দা যুব রক্তদান ফাউন্ডেশন
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-white hover:text-blood-light transition-colors">হোম</Link>
              <Link href="/donors" className="text-white hover:text-blood-light transition-colors">রক্তদাতা</Link>
              <Link href="/request" className="text-white hover:text-blood-light transition-colors">রক্তের আবেদন</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-center text-blood mb-4">রক্তের আবেদন</h1>
        <p className="text-center text-gray-600 mb-8 text-lg">
          জরুরি প্রয়োজনে রক্তের জন্য আবেদন করুন। আমরা যত তাড়াতাড়ি সম্ভব সাহায্য করার চেষ্টা করব।
        </p>
        
        {/* Emergency Contact */}
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-8 text-center">
          <h3 className="text-xl font-bold text-red-600 mb-2 flex items-center justify-center">
            <FaPhoneAlt className="mr-2" />
            জরুরি হটলাইন
          </h3>
          <div className="text-2xl font-bold text-red-600 mb-2">+৮৮ ০৯৬ ৩৮ ৫৫ ৮০ ৫৭</div>
          <p className="text-red-600">২৪ ঘন্টা সেবা - তাৎক্ষণিক সাহায্যের জন্য কল করুন</p>
          <p className="text-sm text-red-500 mt-2">ইমেইল: kalmakandaybdf@gmail.com</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit}>
            {/* Patient Information */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blood mb-6 flex items-center border-b-2 border-gray-100 pb-3">
                <FaUser className="mr-2" />
                রোগীর তথ্য
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    রোগীর নাম <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    বয়স <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="patientAge"
                    value={formData.patientAge}
                    onChange={handleChange}
                    min="1"
                    max="100"
                    required
                    className="form-input"
                  />
                </div>
              </div>
              <div className="mt-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  রোগের বিবরণ <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="disease"
                  value={formData.disease}
                  onChange={handleChange}
                  rows={3}
                  placeholder="রোগীর সমস্যা বা অসুখের বিস্তারিত লিখুন..."
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Blood Information */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blood mb-6 flex items-center border-b-2 border-gray-100 pb-3">
                <FaTint className="mr-2" />
                রক্তের তথ্য
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    রক্তের গ্রুপ <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="">নির্বাচন করুন</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    রক্তের ব্যাগ সংখ্যা <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="bloodBags"
                    value={formData.bloodBags}
                    onChange={handleChange}
                    min="1"
                    max="10"
                    required
                    className="form-input"
                  />
                </div>
              </div>
              <div className="mt-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  কবে রক্ত প্রয়োজন <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  name="neededDate"
                  value={formData.neededDate}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Urgency Level */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blood mb-6 flex items-center border-b-2 border-gray-100 pb-3">
                <FaExclamationTriangle className="mr-2" />
                জরুরি অবস্থা
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { value: 'emergency', label: 'জরুরি', sublabel: '(১-২ ঘন্টা)', color: 'red' },
                  { value: 'urgent', label: 'তাৎক্ষণিক', sublabel: '(১২-২৪ ঘন্টা)', color: 'orange' },
                  { value: 'normal', label: 'সাধারণ', sublabel: '(২-৩ দিন)', color: 'green' }
                ].map((urgency) => (
                  <div key={urgency.value} className="relative">
                    <input
                      type="radio"
                      id={urgency.value}
                      name="urgency"
                      value={urgency.value}
                      onChange={handleChange}
                      className="sr-only"
                      required
                    />
                    <label
                      htmlFor={urgency.value}
                      className={`block p-4 border-2 rounded-xl text-center cursor-pointer transition-all ${
                        formData.urgency === urgency.value
                          ? urgency.color === 'red'
                            ? 'border-red-500 bg-red-50 text-red-600'
                            : urgency.color === 'orange'
                            ? 'border-orange-500 bg-orange-50 text-orange-600'
                            : 'border-green-500 bg-green-50 text-green-600'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-bold">{urgency.label}</div>
                      <div className="text-sm">{urgency.sublabel}</div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Hospital Information */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blood mb-6 flex items-center border-b-2 border-gray-100 pb-3">
                <FaHospital className="mr-2" />
                হাসপাতালের তথ্য
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    হাসপাতালের নাম <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="hospital"
                    value={formData.hospital}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    হাসপাতালের ঠিকানা <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="hospitalAddress"
                    value={formData.hospitalAddress}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>
              <div className="mt-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  চিকিৎসকের নাম
                </label>
                <input
                  type="text"
                  name="doctorName"
                  value={formData.doctorName}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blood mb-6 flex items-center border-b-2 border-gray-100 pb-3">
                <FaPhone className="mr-2" />
                যোগাযোগের তথ্য
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    যোগাযোগকারীর নাম <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    মোবাইল নম্বর <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    বিকল্প নম্বর
                  </label>
                  <input
                    type="tel"
                    name="alternatePhone"
                    value={formData.alternatePhone}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    রোগীর সাথে সম্পর্ক <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="relation"
                    value={formData.relation}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="">নির্বাচন করুন</option>
                    <option value="নিজে">নিজে</option>
                    <option value="বাবা">বাবা</option>
                    <option value="মা">মা</option>
                    <option value="ভাই">ভাই</option>
                    <option value="বোন">বোন</option>
                    <option value="স্বামী">স্বামী</option>
                    <option value="স্ত্রী">স্ত্রী</option>
                    <option value="বন্ধু">বন্ধু</option>
                    <option value="আত্মীয়">আত্মীয়</option>
                    <option value="অন্যান্য">অন্যান্য</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                অতিরিক্ত তথ্য
              </label>
              <textarea
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                rows={3}
                placeholder="অন্য কোনো গুরুত্বপূর্ণ তথ্য থাকলে লিখুন..."
                className="form-input"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  <span>আবেদন প্রক্রিয়া করা হচ্ছে...</span>
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  <span>আবেদন জমা দিন</span>
                </>
              )}
            </button>

            {/* Success Message */}
            {showSuccess && (
              <div className="mt-6 p-6 bg-green-50 border-2 border-green-200 text-green-700 rounded-xl">
                <div className="flex items-center space-x-2 mb-2">
                  <FaCheckCircle className="text-xl" />
                  <strong>আবেদন সফল!</strong>
                </div>
                <p className="mb-2">
                  আপনার রক্তের আবেদন সফলভাবে জমা দেওয়া হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।
                </p>
                <p className="mb-4">
                  <strong>আবেদন নম্বর:</strong> <span className="font-mono text-lg bg-white px-2 py-1 rounded">{requestId}</span>
                </p>
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                  <p className="text-blue-700 font-medium mb-2">
                    <FaPhone className="inline mr-2" />
                    জরুরি প্রয়োজনে সরাসরি কল করুন:
                  </p>
                  <p className="text-blue-800 text-xl font-bold">
                    +৮৮ ০৯৬ ৩৮ ৫৫ ৮০ ৫৭
                  </p>
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  আবেদন নম্বরটি সংরক্ষণ করুন। এটি দিয়ে আপনার আবেদনের অবস্থা জানতে পারবেন।
                </p>
                <div className="mt-4">
                  <Link
                    href="/track"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    আবেদন ট্র্যাক করুন
                  </Link>
                </div>
              </div>
            )}

            {/* Error Message */}
            {showError && (
              <div className="mt-6 p-6 bg-red-50 border-2 border-red-200 text-red-700 rounded-xl flex items-center space-x-2">
                <FaExclamationCircle className="text-xl" />
                <div>
                  <strong>সমস্যা হয়েছে!</strong><br />
                  আবেদন জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন বা হটলাইনে কল করুন।
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}