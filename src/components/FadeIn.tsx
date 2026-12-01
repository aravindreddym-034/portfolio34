'use client'

import { useEffect, useRef, useState } from 'react'

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
}

export default function FadeIn({ 
  children, 
  delay = 0, 
  duration = 0.5,
  className = ''
}: FadeInProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const show = () => {
      if (delay > 0) {
        timer = setTimeout(() => setIsVisible(true), delay * 1000)
      } else {
        setIsVisible(true)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show()
          observer.disconnect()
        }
      },
      { threshold: 0.01 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    // Fallback so tall sections never remain invisible
    const fallbackTimer = setTimeout(() => setIsVisible(true), (delay + 0.5) * 1000)

    return () => {
      observer.disconnect()
      if (timer) clearTimeout(timer)
      clearTimeout(fallbackTimer)
    }
  }, [delay])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transition: `opacity ${duration}s ease-out`,
      }}
    >
      {children}
    </div>
  )
}
