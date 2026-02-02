'use client'

import { useState } from 'react'
import Image from 'next/image'

type PhotoItem = {
  src: string
  date: string
  blank?: boolean
}

export function PhotoCarousel({ photos }: { photos: PhotoItem[] }) {
  const [index, setIndex] = useState(0)

  const prev = () => {
    setIndex((i) => (i === 0 ? photos.length - 1 : i - 1))
  }

  const next = () => {
    setIndex((i) => (i === photos.length - 1 ? 0 : i + 1))
  }

  const current = photos[index]

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Card */}
      <div className="relative w-[300px] h-[360px] bg-white rounded-2xl shadow-lg overflow-hidden">
        {current.blank ? (
          <div className="flex items-center justify-center w-full h-full">
            <div className="w-[80%] h-[80%] border-2 border-dashed border-pink-300 rounded-xl flex items-center justify-center">
              <span className="text-xl font-semibold text-pink-400">
                14 Feb 💜
              </span>
            </div>
          </div>
        ) : (
          <Image
            src={current.src}   // ✅ FIX HERE
            alt="memory"
            fill
            className="object-cover"
            sizes="300px"
            priority
          />
        )}
      </div>

      {/* Date */}
      <div className="text-sm text-purple-400">
        {current.blank ? 'Our next memory…' : current.date}
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-6">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full bg-pink-400 text-white text-xl flex items-center justify-center"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="w-10 h-10 rounded-full bg-pink-400 text-white text-xl flex items-center justify-center"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="flex space-x-2">
        {photos.map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === index ? 'bg-pink-500' : 'bg-pink-200'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
