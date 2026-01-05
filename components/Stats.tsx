'use client'

import { useState, useEffect, useRef } from 'react'

const stats = [
  { number: 500, label: 'সফল রক্তদান' },
  { number: 200, label: 'নিবন্ধিত ডোনার' },
  { number: 50, label: 'রক্তদান ক্যাম্প' },
  { number: 1000, label: 'জীবন রক্ষা' }
]

function Counter({ target, isVisible }: { target: number; isVisible: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const increment = target / 100
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 20)

    return () => clearInterval(timer)
  }, [target, isVisible])

  return <span>{count}+</span>
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="stats" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">আমাদের অর্জন</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl lg:text-5xl font-bold text-blood mb-2">
                <Counter target={stat.number} isVisible={isVisible} />
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional Information */}
        <div className="mt-12 text-center">
          <p className="text-lg text-gray-600 mb-4">
            আমাদের লক্ষ্য: কলমাকান্দা উপজেলায় রক্তের সংকট দূর করা
          </p>
          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500 max-w-2xl mx-auto">
            <p className="text-green-700 font-semibold">
              "কলমাকান্দা যুব রক্তদান ফাউন্ডেশন" সবার পাশে, সব সময় ।
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}