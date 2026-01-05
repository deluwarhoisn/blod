'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FaHeart, FaEye, FaPhone, FaCalendar, FaUser, FaTint, FaHospital, FaExclamationTriangle, FaCheckCircle, FaTimes, FaSearch, FaFilter, FaSignOutAlt, FaUserShield } from 'react-icons/fa'

interface BloodRequest {
  id: string
  requestId: string
  patientName: string
  patientAge: number
  disease: string
  bloodGroup: string
  bloodBags: number
  neededDate: string
  urgency: 'emergency' | 'urgent' | 'normal'
  hospital: string
  hospitalAddress: string
  contactName: string
  contactPhone: string
  relation: string
  status: 'pending' | 'processing' | 'fulfilled' | 'cancelled'
  createdAt: string
}

interface ContactMessage {
  id: string
  name: string
  phone: string
  email: string
  bloodGroup: string
  requestType: 'need' | 'donate'
  message: string
  createdAt: string
  status: 'unread' | 'read' | 'replied'
}

// Load requests from localStorage only (no sample data)
const loadRequestsFromStorage = (): BloodRequest[] => {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem('bloodRequests')
    if (stored) {
      const parsedRequests = JSON.parse(stored)
      return parsedRequests
    }
  } catch (error) {
    console.error('Error loading requests from storage:', error)
  }
  
  return []
}

// Load contact messages from localStorage
const loadContactMessagesFromStorage = (): ContactMessage[] => {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem('contactMessages')
    if (stored) {
      const parsedMessages = JSON.parse(stored)
      return parsedMessages
    }
  } catch (error) {
    console.error('Error loading contact messages from storage:', error)
  }
  
  return []
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [adminEmail, setAdminEmail] = useState('')
  const [sessionTimeLeft, setSessionTimeLeft] = useState(24)
  const [activeTab, setActiveTab] = useState<'requests' | 'messages'>('requests')
  const router = useRouter()
  
  const [requests, setRequests] = useState<BloodRequest[]>([])
  const [filteredRequests, setFilteredRequests] = useState<BloodRequest[]>([])
  const [selectedRequest, setSelectedRequest] = useState<BloodRequest | null>(null)
  
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([])
  const [filteredMessages, setFilteredMessages] = useState<ContactMessage[]>([])
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
  
  const [filters, setFilters] = useState({
    status: '',
    urgency: '',
    bloodGroup: '',
    search: ''
  })

  // Load requests and messages from localStorage on component mount
  useEffect(() => {
    const loadedRequests = loadRequestsFromStorage()
    const loadedMessages = loadContactMessagesFromStorage()
    setRequests(loadedRequests)
    setFilteredRequests(loadedRequests)
    setContactMessages(loadedMessages)
    setFilteredMessages(loadedMessages)
  }, [])

  // Check authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      const authStatus = localStorage.getItem('adminAuth')
      const email = localStorage.getItem('adminEmail')
      const loginTime = localStorage.getItem('adminLoginTime')
      
      if (authStatus === 'true' && email && loginTime) {
        // Check if login is still valid (24 hours)
        const loginDate = new Date(loginTime)
        const now = new Date()
        const hoursDiff = (now.getTime() - loginDate.getTime()) / (1000 * 60 * 60)
        
        if (hoursDiff < 24) {
          setIsAuthenticated(true)
          setAdminEmail(email)
          setSessionTimeLeft(24 - hoursDiff)
        } else {
          // Session expired
          handleLogout()
        }
      } else {
        router.push('/admin/login')
      }
      setIsLoading(false)
    }

    checkAuth()
    
    // Update session time every minute
    const interval = setInterval(() => {
      const loginTime = localStorage.getItem('adminLoginTime')
      if (loginTime) {
        const loginDate = new Date(loginTime)
        const now = new Date()
        const hoursDiff = (now.getTime() - loginDate.getTime()) / (1000 * 60 * 60)
        const timeLeft = 24 - hoursDiff
        
        if (timeLeft <= 0) {
          handleLogout()
        } else {
          setSessionTimeLeft(timeLeft)
        }
      }
    }, 60000) // Check every minute

    return () => clearInterval(interval)
  }, [router])

  // Filter requests based on filters
  useEffect(() => {
    let filtered = requests

    if (filters.status) {
      filtered = filtered.filter(req => req.status === filters.status)
    }
    if (filters.urgency) {
      filtered = filtered.filter(req => req.urgency === filters.urgency)
    }
    if (filters.bloodGroup) {
      filtered = filtered.filter(req => req.bloodGroup === filters.bloodGroup)
    }
    if (filters.search) {
      filtered = filtered.filter(req => 
        req.patientName.toLowerCase().includes(filters.search.toLowerCase()) ||
        req.requestId.toLowerCase().includes(filters.search.toLowerCase()) ||
        req.contactName.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    setFilteredRequests(filtered)
  }, [filters, requests])

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    localStorage.removeItem('adminEmail')
    localStorage.removeItem('adminLoginTime')
    router.push('/admin/login')
  }

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blood mx-auto mb-4"></div>
          <p className="text-gray-600">যাচাই করা হচ্ছে...</p>
        </div>
      </div>
    )
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return null
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'processing': return 'bg-blue-100 text-blue-800'
      case 'fulfilled': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'emergency': return 'bg-red-500 text-white'
      case 'urgent': return 'bg-orange-500 text-white'
      case 'normal': return 'bg-green-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'অপেক্ষমান'
      case 'processing': return 'প্রক্রিয়াধীন'
      case 'fulfilled': return 'সম্পন্ন'
      case 'cancelled': return 'বাতিল'
      default: return status
    }
  }

  const getUrgencyText = (urgency: string) => {
    switch (urgency) {
      case 'emergency': return 'জরুরি'
      case 'urgent': return 'তাৎক্ষণিক'
      case 'normal': return 'সাধারণ'
      default: return urgency
    }
  }

  const updateStatus = (requestId: string, newStatus: string) => {
    const updatedRequests = requests.map(req => 
      req.id === requestId ? { ...req, status: newStatus as any } : req
    )
    setRequests(updatedRequests)
    
    // Update localStorage
    try {
      const storedRequests = JSON.parse(localStorage.getItem('bloodRequests') || '[]')
      const updatedStoredRequests = storedRequests.map((req: any) => 
        req.id === requestId ? { ...req, status: newStatus } : req
      )
      localStorage.setItem('bloodRequests', JSON.stringify(updatedStoredRequests))
    } catch (error) {
      console.error('Error updating localStorage:', error)
    }
  }

  const deleteRequest = (requestId: string) => {
    if (confirm('আপনি কি নিশ্চিত যে এই আবেদনটি মুছে ফেলতে চান?')) {
      const updatedRequests = requests.filter(req => req.id !== requestId)
      setRequests(updatedRequests)
      
      // Update localStorage
      try {
        const storedRequests = JSON.parse(localStorage.getItem('bloodRequests') || '[]')
        const updatedStoredRequests = storedRequests.filter((req: any) => req.id !== requestId)
        localStorage.setItem('bloodRequests', JSON.stringify(updatedStoredRequests))
      } catch (error) {
        console.error('Error updating localStorage:', error)
      }
    }
  }

  const updateMessageStatus = (messageId: string, newStatus: 'unread' | 'read' | 'replied') => {
    const updatedMessages = contactMessages.map(msg => 
      msg.id === messageId ? { ...msg, status: newStatus } : msg
    )
    setContactMessages(updatedMessages)
    
    // Update localStorage
    try {
      const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]')
      const updatedStoredMessages = storedMessages.map((msg: any) => 
        msg.id === messageId ? { ...msg, status: newStatus } : msg
      )
      localStorage.setItem('contactMessages', JSON.stringify(updatedStoredMessages))
    } catch (error) {
      console.error('Error updating localStorage:', error)
    }
  }

  const deleteMessage = (messageId: string) => {
    if (confirm('আপনি কি নিশ্চিত যে এই বার্তাটি মুছে ফেলতে চান?')) {
      const updatedMessages = contactMessages.filter(msg => msg.id !== messageId)
      setContactMessages(updatedMessages)
      
      // Update localStorage
      try {
        const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]')
        const updatedStoredMessages = storedMessages.filter((msg: any) => msg.id !== messageId)
        localStorage.setItem('contactMessages', JSON.stringify(updatedStoredMessages))
      } catch (error) {
        console.error('Error updating localStorage:', error)
      }
    }
  }

  const clearAllData = () => {
    const confirmMessage = `⚠️ সতর্কতা: আপনি কি নিশ্চিত যে সকল ডেটা মুছে ফেলতে চান?

📋 যা মুছে যাবে:
• সকল রক্তের আবেদন (${requests.length}টি)
• সকল যোগাযোগের বার্তা (${contactMessages.length}টি)

এই কাজটি পূর্বাবস্থায় ফেরানো যাবে না এবং সব তথ্য চিরতরে হারিয়ে যাবে।`

    if (confirm(confirmMessage)) {
      try {
        // Clear all localStorage data
        localStorage.removeItem('bloodRequests')
        localStorage.removeItem('contactMessages')
        
        // Reset all states
        setRequests([])
        setFilteredRequests([])
        setContactMessages([])
        setFilteredMessages([])
        setSelectedRequest(null)
        setSelectedMessage(null)
        
        // Reset filters
        setFilters({ status: '', urgency: '', bloodGroup: '', search: '' })
        
        alert('✅ সকল ডেটা সফলভাবে মুছে ফেলা হয়েছে!')
      } catch (error) {
        console.error('Error clearing data:', error)
        alert('❌ ডেটা মুছতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।')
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
              অ্যাডমিন প্যানেল - KYBDF
            </Link>
            <div className="flex items-center space-x-4">
              {/* Clear All Data Button */}
              <button
                onClick={clearAllData}
                className="bg-gradient-to-r from-red-600 to-red-800 text-white px-4 py-2 rounded-lg hover:from-red-700 hover:to-red-900 transition-all duration-200 flex items-center space-x-2 font-medium shadow-lg border border-red-500"
                title="সকল রক্তের আবেদন এবং যোগাযোগের বার্তা মুছে ফেলুন"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span>🗑️ সকল ডেটা মুছুন</span>
              </button>

              {/* Admin Profile Dropdown */}
              <div className="relative group">
                <div className="flex items-center space-x-3 bg-blood-dark px-4 py-2 rounded-xl cursor-pointer hover:bg-opacity-80 transition-all duration-200">
                  {/* Enhanced Avatar */}
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-white to-gray-100 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                      <FaUserShield className="text-blood text-lg" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  
                  {/* Admin Info */}
                  <div className="text-white">
                    <p className="text-sm font-bold">অ্যাডমিন প্যানেল</p>
                    <p className="text-xs text-blood-light opacity-90">{adminEmail}</p>
                  </div>
                  
                  {/* Dropdown Arrow */}
                  <div className="text-white opacity-70 group-hover:opacity-100 transition-opacity">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blood to-blood-dark rounded-full flex items-center justify-center">
                        <FaUserShield className="text-white text-xl" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">সিস্টেম অ্যাডমিন</p>
                        <p className="text-sm text-gray-600">{adminEmail}</p>
                        <p className="text-xs text-green-600 flex items-center mt-1">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                          অনলাইন • {Math.floor(sessionTimeLeft)}ঘ বাকি
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-2">
                    <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-2">আজকের পরিসংখ্যান</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="text-center">
                          <p className="font-bold text-yellow-600">{requests.filter(r => r.status === 'pending').length}</p>
                          <p className="text-gray-600">অপেক্ষমান</p>
                        </div>
                        <div className="text-center">
                          <p className="font-bold text-green-600">{requests.filter(r => r.status === 'fulfilled').length}</p>
                          <p className="text-gray-600">সম্পন্ন</p>
                        </div>
                      </div>
                    </div>
                    
                    <Link
                      href="/"
                      className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <FaHeart className="text-blood" />
                      <span>হোম পেজ</span>
                    </Link>
                    
                    <button
                      onClick={clearAllData}
                      className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <span>সকল ডেটা মুছুন</span>
                    </button>
                    
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <FaSignOutAlt />
                      <span>লগআউট</span>
                    </button>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-b-xl border-t border-gray-100">
                    <p className="text-xs text-gray-500 text-center">
                      সেশন: {new Date().toLocaleDateString('bn-BD')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Session Warning */}
        {sessionTimeLeft < 2 && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FaExclamationTriangle className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-800">
                  <strong>সতর্কতা:</strong> আপনার সেশন শীঘ্রই শেষ হয়ে যাবে। 
                  {Math.floor(sessionTimeLeft * 60)} মিনিট বাকি আছে।
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'requests'
                    ? 'border-blood text-blood'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                🩸 জরুরি রক্তের আবেদন ({requests.length})
              </button>
              <button
                onClick={() => setActiveTab('messages')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'messages'
                    ? 'border-blood text-blood'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                💬 সাধারণ যোগাযোগ ({contactMessages.length})
                {contactMessages.filter(m => m.status === 'unread').length > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {contactMessages.filter(m => m.status === 'unread').length}
                  </span>
                )}
              </button>
            </nav>
          </div>
          
          {/* Tab Descriptions */}
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            {activeTab === 'requests' ? (
              <div className="flex items-center space-x-2 text-blue-700">
                <span className="text-lg">🩸</span>
                <p className="text-sm">
                  <strong>জরুরি রক্তের আবেদন:</strong> "/request" পেজ থেকে আসা emergency blood requests যেখানে রোগীর বিস্তারিত তথ্য, হাসপাতাল এবং জরুরি প্রয়োজনের তথ্য আছে।
                </p>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-blue-700">
                <span className="text-lg">💬</span>
                <p className="text-sm">
                  <strong>সাধারণ যোগাযোগ:</strong> হোম পেজের "রক্তের প্রয়োজন? অথবা ডোনার হতে চান?" form থেকে আসা সাধারণ inquiries এবং donor registration।
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'requests' ? (
          <div>
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-yellow-100 rounded-full">
                    <FaExclamationTriangle className="text-yellow-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">অপেক্ষমান</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {requests.filter(r => r.status === 'pending').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <FaUser className="text-blue-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">প্রক্রিয়াধীন</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {requests.filter(r => r.status === 'processing').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 rounded-full">
                    <FaCheckCircle className="text-green-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">সম্পন্ন</p>
                    <p className="text-2xl font-bold text-green-600">
                      {requests.filter(r => r.status === 'fulfilled').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-red-100 rounded-full">
                    <FaTint className="text-red-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">মোট আবেদন</p>
                    <p className="text-2xl font-bold text-red-600">{requests.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaSearch className="inline mr-1" /> খুঁজুন
                  </label>
                  <input
                    type="text"
                    placeholder="নাম বা আবেদন নম্বর..."
                    value={filters.search}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaFilter className="inline mr-1" /> স্ট্যাটাস
                  </label>
                  <select
                    value={filters.status}
                    onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">সব স্ট্যাটাস</option>
                    <option value="pending">অপেক্ষমান</option>
                    <option value="processing">প্রক্রিয়াধীন</option>
                    <option value="fulfilled">সম্পন্ন</option>
                    <option value="cancelled">বাতিল</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">জরুরি অবস্থা</label>
                  <select
                    value={filters.urgency}
                    onChange={(e) => setFilters(prev => ({ ...prev, urgency: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">সব ধরন</option>
                    <option value="emergency">জরুরি</option>
                    <option value="urgent">তাৎক্ষণিক</option>
                    <option value="normal">সাধারণ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">রক্তের গ্রুপ</label>
                  <select
                    value={filters.bloodGroup}
                    onChange={(e) => setFilters(prev => ({ ...prev, bloodGroup: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">সব গ্রুপ</option>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">&nbsp;</label>
                  <button
                    onClick={() => setFilters({ status: '', urgency: '', bloodGroup: '', search: '' })}
                    className="w-full bg-gray-500 text-white p-2 rounded-md hover:bg-gray-600 transition-colors"
                  >
                    রিসেট
                  </button>
                </div>
              </div>
            </div>

            {/* Requests Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        আবেদন নম্বর
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        রোগীর তথ্য
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        রক্তের তথ্য
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        জরুরি অবস্থা
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        যোগাযোগ
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        স্ট্যাটাস
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        কার্যক্রম
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{request.requestId}</div>
                          <div className="text-sm text-gray-500">
                            {new Date(request.createdAt).toLocaleDateString('bn-BD')}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{request.patientName}</div>
                          <div className="text-sm text-gray-500">{request.patientAge} বছর</div>
                          <div className="text-sm text-gray-500">{request.disease}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                              {request.bloodGroup}
                            </span>
                            <span className="ml-2 text-sm text-gray-900">{request.bloodBags} ব্যাগ</span>
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            <FaCalendar className="inline mr-1" />
                            {new Date(request.neededDate).toLocaleDateString('bn-BD')}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getUrgencyColor(request.urgency)}`}>
                            {getUrgencyText(request.urgency)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{request.contactName}</div>
                          <div className="text-sm text-gray-500">
                            <FaPhone className="inline mr-1" />
                            {request.contactPhone}
                          </div>
                          <div className="text-sm text-gray-500">{request.relation}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                            {getStatusText(request.status)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => setSelectedRequest(request)}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                          >
                            <FaEye className="inline mr-1" /> দেখুন
                          </button>
                          {request.status === 'pending' && (
                            <button
                              onClick={() => updateStatus(request.id, 'processing')}
                              className="text-green-600 hover:text-green-900"
                            >
                              গ্রহণ করুন
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredRequests.length === 0 && (
                <div className="text-center py-12">
                  {requests.length === 0 ? (
                    <div>
                      <div className="text-gray-400 mb-4">
                        <FaTint className="text-6xl mx-auto mb-4" />
                      </div>
                      <p className="text-gray-500 text-lg mb-4">এখনো কোনো রক্তের আবেদন আসেনি</p>
                      <p className="text-gray-400 text-sm mb-6">নতুন আবেদন আসলে এখানে দেখা যাবে</p>
                      <Link
                        href="/request"
                        className="inline-block bg-blood text-white px-6 py-3 rounded-lg hover:bg-blood-dark transition-colors"
                      >
                        নমুনা আবেদন করুন
                      </Link>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-lg">ফিল্টার অনুযায়ী কোনো আবেদন পাওয়া যায়নি</p>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            {/* Contact Messages Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <FaUser className="text-blue-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">নতুন বার্তা</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {contactMessages.filter(m => m.status === 'unread').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 rounded-full">
                    <FaTint className="text-green-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">রক্তের প্রয়োজন</p>
                    <p className="text-2xl font-bold text-green-600">
                      {contactMessages.filter(m => m.requestType === 'need').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-red-100 rounded-full">
                    <FaHeart className="text-red-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">ডোনার হতে চায়</p>
                    <p className="text-2xl font-bold text-red-600">
                      {contactMessages.filter(m => m.requestType === 'donate').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-3 bg-gray-100 rounded-full">
                    <FaPhone className="text-gray-600 text-xl" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">মোট বার্তা</p>
                    <p className="text-2xl font-bold text-gray-600">{contactMessages.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Messages Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        নাম ও যোগাযোগ
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        রক্তের গ্রুপ
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        আবেদনের ধরন
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        বার্তা
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        তারিখ
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        স্ট্যাটাস
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        কার্যক্রম
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredMessages.map((message) => (
                      <tr key={message.id} className={`hover:bg-gray-50 ${message.status === 'unread' ? 'bg-blue-50' : ''}`}>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{message.name}</div>
                          <div className="text-sm text-gray-500">
                            <FaPhone className="inline mr-1" />
                            {message.phone}
                          </div>
                          {message.email && (
                            <div className="text-sm text-gray-500">{message.email}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            {message.bloodGroup}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            message.requestType === 'need' 
                              ? 'bg-orange-100 text-orange-800' 
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {message.requestType === 'need' ? 'রক্তের প্রয়োজন' : 'রক্তদান করতে চায়'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900 max-w-xs truncate">
                            {message.message}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(message.createdAt).toLocaleDateString('bn-BD')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            message.status === 'unread' 
                              ? 'bg-blue-100 text-blue-800'
                              : message.status === 'read'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {message.status === 'unread' ? 'নতুন' : message.status === 'read' ? 'পড়া হয়েছে' : 'উত্তর দেওয়া হয়েছে'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => {
                              setSelectedMessage(message)
                              if (message.status === 'unread') {
                                updateMessageStatus(message.id, 'read')
                              }
                            }}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                          >
                            <FaEye className="inline mr-1" /> দেখুন
                          </button>
                          <a
                            href={`tel:${message.phone}`}
                            className="text-green-600 hover:text-green-900 mr-3"
                          >
                            <FaPhone className="inline mr-1" /> কল
                          </a>
                          {message.status !== 'replied' && (
                            <button
                              onClick={() => updateMessageStatus(message.id, 'replied')}
                              className="text-purple-600 hover:text-purple-900"
                            >
                              উত্তর দিয়েছি
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredMessages.length === 0 && (
                <div className="text-center py-12">
                  {contactMessages.length === 0 ? (
                    <div>
                      <div className="text-gray-400 mb-4">
                        <FaPhone className="text-6xl mx-auto mb-4" />
                      </div>
                      <p className="text-gray-500 text-lg mb-4">এখনো কোনো যোগাযোগের বার্তা আসেনি</p>
                      <p className="text-gray-400 text-sm">নতুন বার্তা আসলে এখানে দেখা যাবে</p>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-lg">কোনো বার্তা পাওয়া যায়নি</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-full">
                <FaExclamationTriangle className="text-yellow-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">অপেক্ষমান</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {requests.filter(r => r.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <FaUser className="text-blue-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">প্রক্রিয়াধীন</p>
                <p className="text-2xl font-bold text-blue-600">
                  {requests.filter(r => r.status === 'processing').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <FaCheckCircle className="text-green-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">সম্পন্ন</p>
                <p className="text-2xl font-bold text-green-600">
                  {requests.filter(r => r.status === 'fulfilled').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 rounded-full">
                <FaTint className="text-red-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">মোট আবেদন</p>
                <p className="text-2xl font-bold text-red-600">{requests.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaSearch className="inline mr-1" /> খুঁজুন
              </label>
              <input
                type="text"
                placeholder="নাম বা আবেদন নম্বর..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaFilter className="inline mr-1" /> স্ট্যাটাস
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="">সব স্ট্যাটাস</option>
                <option value="pending">অপেক্ষমান</option>
                <option value="processing">প্রক্রিয়াধীন</option>
                <option value="fulfilled">সম্পন্ন</option>
                <option value="cancelled">বাতিল</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">জরুরি অবস্থা</label>
              <select
                value={filters.urgency}
                onChange={(e) => setFilters(prev => ({ ...prev, urgency: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="">সব ধরন</option>
                <option value="emergency">জরুরি</option>
                <option value="urgent">তাৎক্ষণিক</option>
                <option value="normal">সাধারণ</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">রক্তের গ্রুপ</label>
              <select
                value={filters.bloodGroup}
                onChange={(e) => setFilters(prev => ({ ...prev, bloodGroup: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="">সব গ্রুপ</option>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">&nbsp;</label>
              <button
                onClick={() => setFilters({ status: '', urgency: '', bloodGroup: '', search: '' })}
                className="w-full bg-gray-500 text-white p-2 rounded-md hover:bg-gray-600 transition-colors"
              >
                রিসেট
              </button>
            </div>
          </div>
        </div>

        {/* Requests Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    আবেদন নম্বর
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    রোগীর তথ্য
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    রক্তের তথ্য
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    জরুরি অবস্থা
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    যোগাযোগ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    স্ট্যাটাস
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    কার্যক্রম
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{request.requestId}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(request.createdAt).toLocaleDateString('bn-BD')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{request.patientName}</div>
                      <div className="text-sm text-gray-500">{request.patientAge} বছর</div>
                      <div className="text-sm text-gray-500">{request.disease}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          {request.bloodGroup}
                        </span>
                        <span className="ml-2 text-sm text-gray-900">{request.bloodBags} ব্যাগ</span>
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        <FaCalendar className="inline mr-1" />
                        {new Date(request.neededDate).toLocaleDateString('bn-BD')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getUrgencyColor(request.urgency)}`}>
                        {getUrgencyText(request.urgency)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{request.contactName}</div>
                      <div className="text-sm text-gray-500">
                        <FaPhone className="inline mr-1" />
                        {request.contactPhone}
                      </div>
                      <div className="text-sm text-gray-500">{request.relation}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {getStatusText(request.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setSelectedRequest(request)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        <FaEye className="inline mr-1" /> দেখুন
                      </button>
                      {request.status === 'pending' && (
                        <button
                          onClick={() => updateStatus(request.id, 'processing')}
                          className="text-green-600 hover:text-green-900"
                        >
                          গ্রহণ করুন
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredRequests.length === 0 && (
            <div className="text-center py-12">
              {requests.length === 0 ? (
                <div>
                  <div className="text-gray-400 mb-4">
                    <FaTint className="text-6xl mx-auto mb-4" />
                  </div>
                  <p className="text-gray-500 text-lg mb-4">এখনো কোনো রক্তের আবেদন আসেনি</p>
                  <p className="text-gray-400 text-sm mb-6">নতুন আবেদন আসলে এখানে দেখা যাবে</p>
                  <Link
                    href="/request"
                    className="inline-block bg-blood text-white px-6 py-3 rounded-lg hover:bg-blood-dark transition-colors"
                  >
                    নমুনা আবেদন করুন
                  </Link>
                </div>
              ) : (
                <p className="text-gray-500 text-lg">ফিল্টার অনুযায়ী কোনো আবেদন পাওয়া যায়নি</p>
              )}
            </div>
          )}
        </div>

        {/* Request Details Modal */}
        {selectedRequest && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">আবেদনের বিস্তারিত</h3>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes size={24} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Patient Info */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blood mb-3 flex items-center">
                    <FaUser className="mr-2" /> রোগীর তথ্য
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">নাম</p>
                      <p className="font-medium">{selectedRequest.patientName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">বয়স</p>
                      <p className="font-medium">{selectedRequest.patientAge} বছর</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-sm text-gray-600">রোগের বিবরণ</p>
                      <p className="font-medium">{selectedRequest.disease}</p>
                    </div>
                  </div>
                </div>

                {/* Blood Info */}
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blood mb-3 flex items-center">
                    <FaTint className="mr-2" /> রক্তের তথ্য
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">গ্রুপ</p>
                      <p className="font-medium text-lg">{selectedRequest.bloodGroup}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">ব্যাগ সংখ্যা</p>
                      <p className="font-medium text-lg">{selectedRequest.bloodBags}টি</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">প্রয়োজনের সময়</p>
                      <p className="font-medium">{new Date(selectedRequest.neededDate).toLocaleString('bn-BD')}</p>
                    </div>
                  </div>
                </div>

                {/* Hospital Info */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blood mb-3 flex items-center">
                    <FaHospital className="mr-2" /> হাসপাতালের তথ্য
                  </h4>
                  <div>
                    <p className="text-sm text-gray-600">হাসপাতাল</p>
                    <p className="font-medium">{selectedRequest.hospital}</p>
                    <p className="text-sm text-gray-600 mt-2">ঠিকানা</p>
                    <p className="font-medium">{selectedRequest.hospitalAddress}</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blood mb-3 flex items-center">
                    <FaPhone className="mr-2" /> যোগাযোগের তথ্য
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">নাম</p>
                      <p className="font-medium">{selectedRequest.contactName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">সম্পর্ক</p>
                      <p className="font-medium">{selectedRequest.relation}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-sm text-gray-600">ফোন</p>
                      <p className="font-medium text-lg">
                        <a href={`tel:${selectedRequest.contactPhone}`} className="text-blue-600 hover:underline">
                          {selectedRequest.contactPhone}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 pt-4">
                  <a
                    href={`tel:${selectedRequest.contactPhone}`}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors text-center"
                  >
                    <FaPhone className="inline mr-2" />
                    কল করুন
                  </a>
                  {selectedRequest.status === 'pending' && (
                    <button
                      onClick={() => {
                        updateStatus(selectedRequest.id, 'processing')
                        setSelectedRequest(null)
                      }}
                      className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                    >
                      গ্রহণ করুন
                    </button>
                  )}
                  {selectedRequest.status === 'processing' && (
                    <button
                      onClick={() => {
                        updateStatus(selectedRequest.id, 'fulfilled')
                        setSelectedRequest(null)
                      }}
                      className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
                    >
                      সম্পন্ন করুন
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Contact Message Details Modal */}
        {selectedMessage && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">যোগাযোগের বিস্তারিত</h3>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes size={24} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Contact Info */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blood mb-3 flex items-center">
                    <FaUser className="mr-2" /> ব্যক্তিগত তথ্য
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">নাম</p>
                      <p className="font-medium">{selectedMessage.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">রক্তের গ্রুপ</p>
                      <p className="font-medium text-lg text-red-600">{selectedMessage.bloodGroup}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">মোবাইল</p>
                      <p className="font-medium">
                        <a href={`tel:${selectedMessage.phone}`} className="text-blue-600 hover:underline">
                          {selectedMessage.phone}
                        </a>
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">ইমেইল</p>
                      <p className="font-medium">{selectedMessage.email || 'দেওয়া হয়নি'}</p>
                    </div>
                  </div>
                </div>

                {/* Request Type */}
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blood mb-3 flex items-center">
                    <FaTint className="mr-2" /> আবেদনের ধরন
                  </h4>
                  <div className="text-center">
                    <span className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-medium ${
                      selectedMessage.requestType === 'need' 
                        ? 'bg-orange-100 text-orange-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {selectedMessage.requestType === 'need' ? '🩸 রক্তের প্রয়োজন' : '💚 রক্তদান করতে চায়'}
                    </span>
                  </div>
                </div>

                {/* Message */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blood mb-3">বিস্তারিত বিবরণ</h4>
                  <div className="bg-white p-4 rounded border-l-4 border-blue-400">
                    <p className="text-gray-800 leading-relaxed">{selectedMessage.message}</p>
                  </div>
                </div>

                {/* Timestamp */}
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blood mb-3 flex items-center">
                    <FaCalendar className="mr-2" /> সময়
                  </h4>
                  <p className="text-gray-700">
                    <strong>পাঠানো হয়েছে:</strong> {new Date(selectedMessage.createdAt).toLocaleString('bn-BD')}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {Math.floor((new Date().getTime() - new Date(selectedMessage.createdAt).getTime()) / (1000 * 60 * 60 * 24))} দিন আগে
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 pt-4">
                  <a
                    href={`tel:${selectedMessage.phone}`}
                    className="flex-1 bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors text-center font-medium"
                  >
                    <FaPhone className="inline mr-2" />
                    কল করুন
                  </a>
                  
                  {selectedMessage.status !== 'replied' && (
                    <button
                      onClick={() => {
                        updateMessageStatus(selectedMessage.id, 'replied')
                        setSelectedMessage(null)
                      }}
                      className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-md hover:bg-purple-700 transition-colors font-medium"
                    >
                      উত্তর দিয়েছি
                    </button>
                  )}
                  
                  <button
                    onClick={() => deleteMessage(selectedMessage.id)}
                    className="bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 transition-colors"
                  >
                    মুছুন
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}