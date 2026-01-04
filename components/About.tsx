export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">আমাদের সম্পর্কে</h2>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-blood mb-4">কলমাকান্দা যুব রক্তদান ফাউন্ডেশন</h3>
            <p className="text-lg text-gray-600 italic mb-6">
              "একটি অরাজনৈতিক বেছাশোনা রক্তদান ও সামাজিক সংগঠন"
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="text-xl font-bold text-blood mb-3">আমাদের মূলমন্ত্র</h4>
              <p className="text-gray-700 italic">
                "রক্তের বাঁধনে, রক্তদানে এগিয়ে আসুন, গড়ি ইনসানে"
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="text-xl font-bold text-blood mb-3">আমাদের প্রতিশ্রুতি</h4>
              <p className="text-gray-700 italic">
                "গড় ইক্রুপ মানবকে না বলুন, মানবকে না বলুন"
              </p>
            </div>
          </div>

          <p className="text-xl leading-relaxed mb-8 text-gray-700">
            <strong className="text-blood">কলমাকান্দা যুব রক্তদান ফাউন্ডেশন</strong> নেত্রকোণা জেলার কলমাকান্দা উপজেলার একটি স্বেচ্ছাসেবী সংগঠন। 
            আমরা নিজেরা রক্তদান করি এবং জরুরি প্রয়োজনে রক্তদাতা খুঁজে দেওয়ার আপ্রাণ চেষ্টা করি।
          </p>
          
          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
            <p className="text-lg font-bold text-green-700 mb-2">
              "কলমাকান্দা যুব রক্তদান ফাউন্ডেশন" সবার পাশে, সব সময় ।
            </p>
            <p className="text-gray-600">
              আমাদের লক্ষ্য হলো কলমাকান্দা উপজেলায় রক্তের সংকট দূর করা এবং মানুষের মধ্যে রক্তদানের প্রতি সচেতনতা বৃদ্ধি করা।
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}