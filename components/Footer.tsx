import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebook, FaYoutube, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blood">যোগাযোগ</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-blood" />
                <span>কলমাকান্দা, নেত্রকোণা</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-blood" />
                <span>+৮৮ ০৯৬ ৩৮ ৫৫ ৮০ ৫৭</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-blood" />
                <span>kalmakandaybdf@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Emergency Hotline */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blood">জরুরি হটলাইন</h3>
            <div className="text-center">
              <div className="text-2xl font-bold text-blood mb-2 flex items-center justify-center space-x-2">
                <FaPhoneAlt />
                <span>+৮৮ ০৯৬ ৩৮ ৫৫ ৮০ ৫৭</span>
              </div>
              <p className="text-gray-300">২৪ ঘন্টা সেবা</p>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blood">আমাদের অনুসরণ করুন</h3>
            <div className="flex justify-center space-x-6">
              <a href="https://facebook.com/blood.kybdf" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blood text-2xl transition-colors">
                <FaFacebook />
              </a>
              <a href="https://facebook.com/groups/kbdf.bd" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blood text-2xl transition-colors">
                <FaFacebook />
              </a>
              <a href="https://youtube.com/@kbdf2023" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blood text-2xl transition-colors">
                <FaYoutube />
              </a>
              <a href="https://wa.me/8809638558057" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blood text-2xl transition-colors">
                <FaWhatsapp />
              </a>
            </div>
            <div className="text-center mt-4 text-sm">
              <p>Facebook Page: facebook.com/blood.kybdf</p>
              <p>Facebook Group: facebook.com/groups/kbdf.bd</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-600 pt-8 text-center">
          {/* Logo */}
          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 flex items-center justify-center bg-red-500 rounded-full shadow-lg">
              <span className="text-white text-2xl">❤</span>
            </div>
          </div>
          
          <p className="mb-2">
            &copy; ২০২৬ | কলমাকান্দা যুব রক্তদান ফাউন্ডেশন। সকল স্বত্ব সংরক্ষিত।
          </p>
          <p className="text-lg font-bold text-green-400 mb-2">
            "কলমাকান্দা যুব রক্তদান ফাউন্ডেশন" সবার পাশে, সব সময় ।
          </p>
          <p className="text-sm text-gray-400 mb-4">
            একটি অরাজনৈতিক বেছাশোনা রক্তদান ও সামাজিক সংগঠন
          </p>
          
          {/* Developer Info */}
          <div className="border-t border-gray-700 pt-4 mt-4">
            <p className="text-sm text-gray-400">
              Developed by <span className="text-accent font-semibold">Deluwar Hossain</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Contact: <a href="mailto:babuhossen301@gmail.com" className="text-accent hover:text-accent-light transition-colors">babuhossen301@gmail.com</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}