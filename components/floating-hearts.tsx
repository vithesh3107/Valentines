'use client'

import { useEffect, useState } from 'react'

interface Heart {
  id: string
  left: number
  delay: number
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    const hearts: Heart[] = []
    for (let i = 0; i < 20; i++) {
      hearts.push({
        id: `heart-${i}`,
        left: Math.random() * 100,
        delay: i * 100,
      })
    }
    setHearts(hearts)
  }, [])

  return (
    <>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="fixed pointer-events-none text-4xl animate-float"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            animation: `float 3s ease-in forwards`,
            animationDelay: `${heart.delay}ms`,
          }}
        >
          {['💜', '❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 5)]}
        </div>
      ))}

      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px);
            opacity: 0;
          }
        }
      `}</style>
    </>
  )
}
