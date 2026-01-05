'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaHeart, FaSearch, FaCheckCircle, FaClock, FaSpinner, FaTimes, FaPhone, FaCalendar } from 'react-icons/fa'

interface RequestStatus {
  requestId: string
  patientName: string
  bloodGroup: string
  bloodBags: number
  status: 'pending' | 'processing' | 'fulfilled' | 'cancelled'
  createdAt: string
  neededDate: string
  contactPhone: string
  hospital: string
}

// Load requests from localStorage only (no sample data)
const loadRequestsFromStorage = (): RequestStatus[] => {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem('bloodRequests')
    if (stored) {
      const parsedRequests = JSON.parse(stored)
      // Convert to RequestStatus format
      const convertedRequests = parsedRequests.map((req: any) => ({
        requestId: req.requestId,
        patientName: req.patientName,
        bloodGroup: req.bloodGroup,
        bloodBags: req.bloodBags,
        status: req.status,
        createdAt: req.createdAt,
        neededDate: req.neededDate,
        contactPhone: req.contactPhone,
        hospital: req.hospital
      }))
      
      return convertedRequests
    }
  } catch (error) {
    console.error('Error loading requests from storage:', error)
  }
  
  return []
}

export default function TrackPage() {
  const [requestId, setRequestId] = useState('')
  const [searchResult, setSearchResult] = useState<RequestStatus | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [notFound, setNotFound] = useState(false)

  const handleSearch = async () => {
    if (!requestId.trim()) return

    setIsSearching(true)
    setNotFound(false)
    setSearchResult(null)

    // Simulate API call
    setTimeout(() => {
      // Load current requests from localStorage
      const allRequests = loadRequestsFromStorage()
      const found = allRequests.find(req => req.requestId === requestId.trim())
      
      if (found) {
        setSearchResult(found)
      } else {
        setNotFound(true)
      }
      
      setIsSearching(false)
    }, 1500)
  }

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return {
          text: 'অপেক্ষমান',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100',
          icon: FaClock,
          description: 'আপনার আবেদন পর্যালোচনা করা হচ্ছে'
        }
      case 'processing':
        return {
          text: 'প্রক্রিয়াধীন',
          color: 'text-blue-600',
          bgColor: 'bg-blue-100',
          icon: FaSpinner,
          description: 'রক্তদাতা খোঁজা হচ্ছে এবং যোগাযোগ করা হচ্ছে'
        }
      case 'fulfilled':
        return {
          text: 'সম্পন্ন',
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          icon: FaCheckCircle,
          description: 'রক্তদান সম্পন্ন হয়েছে'
        }
      case 'cancelled':
        return {
          text: 'বাতিল',
          color: 'text-red-600',
          bgColor: 'bg-red-100',
          icon: FaTimes,
          description: 'আবেদন বাতিল করা হয়েছে'
        }
      default:
        return {
          text: 'অজানা',
          color: 'text-gray-600',
          bgColor: 'bg-gray-100',
          icon: FaClock,
          description: 'স্ট্যাটাস অজানা'
        }
    }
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
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blood mb-4">আবেদন ট্র্যাক করুন</h1>
          <p className="text-lg text-gray-600">
            আপনার রক্তের আবেদনের বর্তমান অবস্থা জানুন
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="max-w-md mx-auto">
            <label htmlFor="requestId" className="block text-sm font-bold text-gray-700 mb-2">
              আবেদন নম্বর লিখুন
            </label>
            <div className="flex space-x-4">
              <input
                type="text"
                id="requestId"
                value={requestId}
                onChange={(e) => setRequestId(e.target.value)}
                placeholder="KYBDF123456"
                className="flex-1 p-3 border-2 border-gray-200 rounded-xl text-lg focus:outline-none focus:border-blood"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button
                onClick={handleSearch}
                disabled={isSearching || !requestId.trim()}
                className="bg-blood text-white px-6 py-3 rounded-xl font-bold hover:bg-blood-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSearching ? (
                  <FaSpinner className="animate-spin" />
                ) : (
                  <FaSearch />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Results */}
        {searchResult && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">আবেদনের বিস্তারিত</h2>
              <p className="text-gray-600">আবেদন নম্বর: <span className="font-mono font-bold">{searchResult.requestId}</span></p>
            </div>

            {/* Status */}
            <div className="mb-8">
              {(() => {
                const statusInfo = getStatusInfo(searchResult.status)
                const StatusIcon = statusInfo.icon
                return (
                  <div className={`${statusInfo.bgColor} rounded-xl p-6 text-center`}>
                    <div className={`inline-flex items-center justify-center w-16 h-16 ${statusInfo.bgColor} rounded-full mb-4`}>
                      <StatusIcon className={`text-2xl ${statusInfo.color}`} />
                    </div>
                    <h3 className={`text-xl font-bold ${statusInfo.color} mb-2`}>
                      {statusInfo.text}
                    </h3>
                    <p className={`${statusInfo.color}`}>
                      {statusInfo.description}
                    </p>
                  </div>
                )
              })()}
            </div>

            {/* Request Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-4">রোগীর তথ্য</h4>
                <div className="space-y-2">
                  <p><span className="text-gray-600">নাম:</span> <span className="font-medium">{searchResult.patientName}</span></p>
                  <p><span className="text-gray-600">রক্তের গ্রুপ:</span> <span className="font-bold text-red-600">{searchResult.bloodGroup}</span></p>
                  <p><span className="text-gray-600">প্রয়োজনীয় ব্যাগ:</span> <span className="font-medium">{searchResult.bloodBags}টি</span></p>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-4">সময়সূচী</h4>
                <div className="space-y-2">
                  <p>
                    <span className="text-gray-600">আবেদনের তারিখ:</span>
                    <span className="font-medium ml-2">
                      {new Date(searchResult.createdAt).toLocaleDateString('bn-BD')}
                    </span>
                  </p>
                  <p>
                    <span className="text-gray-600">প্রয়োজনের সময়:</span>
                    <span className="font-medium ml-2">
                      <FaCalendar className="inline mr-1" />
                      {new Date(searchResult.neededDate).toLocaleString('bn-BD')}
                    </span>
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-4">হাসপাতাল</h4>
                <p className="font-medium">{searchResult.hospital}</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-4">যোগাযোগ</h4>
                <p className="font-medium">
                  <FaPhone className="inline mr-2 text-green-600" />
                  <a href={`tel:${searchResult.contactPhone}`} className="text-blue-600 hover:underline">
                    {searchResult.contactPhone}
                  </a>
                </p>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="mt-8 bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center">
              <h4 className="font-bold text-red-600 mb-2">জরুরি সাহায্যের জন্য</h4>
              <p className="text-red-600 text-xl font-bold">
                <FaPhone className="inline mr-2" />
                +৮৮ ০৯৬ ৩৮ ৫৫ ৮০ ৫৭
              </p>
              <p className="text-red-600 text-sm mt-1">২৪ ঘন্টা সেবা</p>
            </div>
          </div>
        )}

        {/* Not Found */}
        {notFound && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-red-500 mb-4">
              <FaTimes className="text-4xl mx-auto" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">আবেদন পাওয়া যায়নি</h3>
            <p className="text-gray-600 mb-6">
              দুঃখিত, এই আবেদন নম্বরটি আমাদের সিস্টেমে পাওয়া যায়নি। 
              অনুগ্রহ করে সঠিক আবেদন নম্বর দিয়ে আবার চেষ্টা করুন।
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-blue-700 font-medium mb-2">সাহায্যের জন্য যোগাযোগ করুন:</p>
              <p className="text-blue-800 text-lg font-bold">
                <FaPhone className="inline mr-2" />
                +৮৮ ০৯৬ ৩৮ ৫৫ ৮০ ৫৭
              </p>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 rounded-xl p-6">
          <h3 className="font-bold text-blue-800 mb-3">নির্দেশনা:</h3>
          <ul className="text-blue-700 space-y-2">
            <li>• আবেদন জমা দেওয়ার পর আপনি একটি আবেদন নম্বর পাবেন</li>
            <li>• এই নম্বর দিয়ে আপনার আবেদনের অবস্থা ট্র্যাক করতে পারবেন</li>
            <li>• জরুরি প্রয়োজনে সরাসরি হটলাইনে কল করুন</li>
            <li>• আবেদন নম্বর সংরক্ষণ করে রাখুন</li>
          </ul>
        </div>
      </div>
    </div>
  )
}