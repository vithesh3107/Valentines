'use client'

import { useState } from 'react'
import { ValentinePrompt } from '@/components/valentine-prompt'
import { PhotoCarousel } from '@/components/photo-carousel'
import dynamic from 'next/dynamic'

const FloatingHearts = dynamic(
  () => import('@/components/floating-hearts').then(m => m.FloatingHearts),
  { ssr: false }
)

const DecorativeAnimals = dynamic(
  () => import('@/components/decorative-animals').then(m => m.DecorativeAnimals),
  { ssr: false }
)


const PHOTOS = [
  { src: '/photos/1.jpeg', date: '27 Aug 2025' },
  { src: '/photos/2.jpeg', date: '19 Sep 2025' },
  { src: '/photos/3.jpeg', date: '27 Sep 2025' },
  { src: '/photos/4.jpeg', date: '5 Oct 2025' },
  { src: '/photos/5.jpeg', date: '4 Dec 2025' },
  { src: '', date: '14 Feb 💜', blank: true },
]


export default function Home() {
  const [showFinal, setShowFinal] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex justify-center overflow-y-auto">
      <DecorativeAnimals />

      <div className="w-full max-w-2xl px-4 py-12 relative z-10 flex flex-col items-center justify-center min-h-screen">
        {!showFinal ? (
          <ValentinePrompt onConfirm={() => setShowFinal(true)} />
        ) : (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-pink-500">
                Nice try Jaanu 😌
                <br />
                You're my Valentine anyway 💜
              </h2>
            </div>
            <PhotoCarousel photos={PHOTOS} />
          </div>
        )}
      </div>

      {showFinal && <FloatingHearts />}
    </main>
  )
}
