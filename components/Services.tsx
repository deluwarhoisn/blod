import { FaHandHoldingHeart, FaSearch, FaBullhorn, FaCalendarAlt } from 'react-icons/fa'

const services = [
  {
    icon: FaHandHoldingHeart,
    title: 'নিজেরা রক্ত দিই',
    description: 'আমাদের সংগঠনের সদস্যরা নিয়মিতভাবে স্বেচ্ছায় রক্তদান করেন এবং অন্যদের উৎসাহিত করেন।'
  },
  {
    icon: FaSearch,
    title: 'রক্তদাতা খুঁজি',
    description: 'জরুরি মুহূর্তে যেকোনো গ্রুপের রক্তদাতার সন্ধান দিতে আমরা ২৪/৭ কাজ করি।'
  },
  {
    icon: FaBullhorn,
    title: 'সচেতনতা বৃদ্ধি',
    description: 'রক্তদানে সাধারণ মানুষকে উদ্বুদ্ধ করতে আমরা বিভিন্ন ক্যাম্পেইন ও কর্মসূচি পরিচালনা করি।'
  },
  {
    icon: FaCalendarAlt,
    title: 'নিয়মিত ক্যাম্প',
    description: 'আমরা নিয়মিত রক্তদান ক্যাম্পের আয়োজন করি এবং স্বাস্থ্য পরীক্ষার ব্যবস্থা করি।'
  }
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">আমরা যা করি</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {services.map((service, index) => (
            <div key={index} className="card group">
              <div className="text-5xl text-blood mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}