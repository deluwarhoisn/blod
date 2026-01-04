'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaHeart, FaSearch, FaPhone, FaMapMarkerAlt, FaBirthdayCake, FaCalendar } from 'react-icons/fa'

interface Donor {
  name: string
  bloodGroup: string
  area: string
  phone: string
  age: number
  lastDonation: string
  available: boolean
}

const donors: Donor[] = [
  {
    name: "মোহাম্মদ রহিম",
    bloodGroup: "A+",
    area: "কলমাকান্দা সদর",
    phone: "01712345678",
    age: 28,
    lastDonation: "২০২৩-১২-১৫",
    available: true
  },
  {
    name: "আব্দুল করিম",
    bloodGroup: "B+",
    area: "রানীগঞ্জ",
    phone: "01812345679",
    age: 32,
    lastDonation: "২০২৪-০১-১০",
    available: true
  },
  {
    name: "মোঃ সালাম",
    bloodGroup: "O+",
    area: "ঠাকুরাকোনা",
    phone: "01912345680",
    age: 25,
    lastDonation: "২০২৩-১১-২০",
    available: false
  },
  {
    name: "আহমেদ হাসান",
    bloodGroup: "AB+",
    area: "লেংগুরা",
    phone: "01612345681",
    age: 30,
    lastDonation: "২০২৪-০২-০৫",
    available: true
  },
  {
    name: "মোঃ জামাল",
    bloodGroup: "A-",
    area: "কলমাকান্দা সদর",
    phone: "01512345682",
    age: 27,
    lastDonation: "২০২৩-১০-১৫",
    available: true
  },
  {
    name: "রফিকুল ইসলাম",
    bloodGroup: "B-",
    area: "রানীগঞ্জ",
    phone: "01412345683",
    age: 35,
    lastDonation: "২০২৪-০১-২৫",
    available: false
  }
]

export default function DonorsPage() {
  const [filteredDonors, setFilteredDonors] = useState<Donor[]>(donors)
  const [filters, setFilters] = useState({
    bloodGroup: '',
    area: '',
    name: ''
  })

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    
    const filtered = donors.filter(donor => {
      return (
        (newFilters.bloodGroup === '' || donor.bloodGroup === newFilters.bloodGroup) &&
        (newFilters.area === '' || donor.area === newFilters.area) &&
        (newFilters.name === '' || donor.name.toLowerCase().includes(newFilters.name.toLowerCase()))
      )
    })
    
    setFilteredDonors(filtered)
  }

  const contactDonor = (phone: string, name: string) => {
    if (confirm(`${name} এর সাথে যোগাযোগ করতে চান?\nফোন: ${phone}`)) {
      window.open(`tel:${phone}`)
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-center text-blood mb-12">রক্তদাতাদের তালিকা</h1>
        
        {/* Search Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">রক্তের গ্রুপ</label>
              <select
                value={filters.bloodGroup}
                onChange={(e) => handleFilterChange('bloodGroup', e.target.value)}
                className="form-input"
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
              <label className="block text-sm font-bold text-gray-700 mb-2">এলাকা</label>
              <select
                value={filters.area}
                onChange={(e) => handleFilterChange('area', e.target.value)}
                className="form-input"
              >
                <option value="">সব এলাকা</option>
                <option value="কলমাকান্দা সদর">কলমাকান্দা সদর</option>
                <option value="রানীগঞ্জ">রানীগঞ্জ</option>
                <option value="ঠাকুরাকোনা">ঠাকুরাকোনা</option>
                <option value="লেংগুরা">লেংগুরা</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">নাম খুঁজুন</label>
              <input
                type="text"
                value={filters.name}
                onChange={(e) => handleFilterChange('name', e.target.value)}
                placeholder="নাম লিখুন..."
                className="form-input"
              />
            </div>
            
            <div className="flex items-end">
              <button
                onClick={() => {
                  setFilters({ bloodGroup: '', area: '', name: '' })
                  setFilteredDonors(donors)
                }}
                className="w-full bg-gray-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-600 transition-colors"
              >
                <FaSearch className="inline mr-2" />
                রিসেট
              </button>
            </div>
          </div>
        </div>

        {/* Donors Grid */}
        {filteredDonors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map((donor, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-blood text-white rounded-full w-16 h-16 flex items-center justify-center text-xl font-bold mr-4">
                    {donor.bloodGroup}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{donor.name}</h3>
                    <div className="flex items-center text-gray-600 mt-1">
                      <FaMapMarkerAlt className="text-blood mr-2" />
                      <span>{donor.area}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4 text-gray-600">
                  <div className="flex items-center">
                    <FaBirthdayCake className="text-blood mr-2 w-4" />
                    <span>{donor.age} বছর</span>
                  </div>
                  <div className="flex items-center">
                    <FaCalendar className="text-blood mr-2 w-4" />
                    <span>শেষ দান: {donor.lastDonation}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => contactDonor(donor.phone, donor.name)}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center space-x-2"
                  >
                    <FaPhone />
                    <span>যোগাযোগ</span>
                  </button>
                  
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    donor.available 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {donor.available ? 'উপলব্ধ' : 'অনুপলব্ধ'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">কোনো রক্তদাতা পাওয়া যায়নি। অনুগ্রহ করে অন্য শর্ত দিয়ে খুঁজুন।</p>
          </div>
        )}
      </div>
    </div>
  )
}