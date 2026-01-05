'use client'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
  className?: string
}

export default function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  }

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-2xl'
  }

  return (
    <div className={`flex items-center ${className}`}>
      <div className="relative">
        <img 
          src="/images/logo.png" 
          alt="কলমাকান্দা যুব রক্তদান ফাউন্ডেশন লোগো" 
          className={`${sizeClasses[size]} rounded-full border-2 border-white/20 shadow-lg`}
        />
        {/* Glow effect */}
        <div className={`absolute inset-0 ${sizeClasses[size]} rounded-full bg-gradient-to-r from-blood/20 to-accent/20 blur-sm -z-10`}></div>
      </div>
      {showText && (
        <div className={`ml-3 ${textSizeClasses[size]} font-bold`}>
          <div className="text-white">কলমাকান্দা যুব</div>
          <div className="text-accent-light">রক্তদান ফাউন্ডেশন</div>
        </div>
      )}
    </div>
  )
}