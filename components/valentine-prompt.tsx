'use client'

import { useEffect, useState, useRef } from 'react'
import { Button } from '@/components/ui/button'

interface ValentinePromptProps {
  onConfirm: () => void
}

// NO button dimensions (approximate)
const NO_BUTTON_WIDTH = 100
const NO_BUTTON_HEIGHT = 44
const NO_BUTTON_X = 0 // Will be calculated relative to parent
const NO_BUTTON_Y = 0 // Will be calculated relative to parent

export function ValentinePrompt({ onConfirm }: ValentinePromptProps) {
  const [yesPosition, setYesPosition] = useState({ x: 0, y: 0 })
  const [noText, setNoText] = useState('NO')
  const yesButtonRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const noButtonRef = useRef<HTMLButtonElement>(null)

  const generateRandomPosition = () => {
    if (!containerRef.current || !noButtonRef.current) return { x: 0, y: 0 }

    const buttonWidth = 100
    const buttonHeight = 44
    const padding = 20

    // Get NO button position
    const noRect = noButtonRef.current.getBoundingClientRect()
    const containerRect = containerRef.current.getBoundingClientRect()

    // Calculate available area (exclude NO button area with buffer)
    const noButtonArea = {
      left: noRect.left - containerRect.left - 60,
      top: noRect.top - containerRect.top - 60,
      right: noRect.right - containerRect.left + 60,
      bottom: noRect.bottom - containerRect.top + 60,
    }

    let randomX = 0
    let randomY = 0
    let isValid = false
    let attempts = 0

    // Generate position that doesn't overlap with NO button
    while (!isValid && attempts < 20) {
      randomX = Math.random() * (window.innerWidth - buttonWidth - padding * 2) + padding
      randomY = Math.random() * (window.innerHeight - buttonHeight - padding * 2) + padding

      // Check if position overlaps with NO button area
      const isOverlapping =
        randomX < noButtonArea.right &&
        randomX + buttonWidth > noButtonArea.left &&
        randomY < noButtonArea.bottom &&
        randomY + buttonHeight > noButtonArea.top

      isValid = !isOverlapping
      attempts++
    }

    return { x: randomX, y: randomY }
  }

  useEffect(() => {
    // Set initial random position on component mount
    const setInitialPosition = () => {
      const position = generateRandomPosition()
      setYesPosition(position)
    }

    const timer = setTimeout(setInitialPosition, 100)
    return () => clearTimeout(timer)
  }, [])

  const handleYesMove = () => {
    const position = generateRandomPosition()
    setYesPosition(position)
  }

  const handleNoHover = () => {
    setNoText('YES')
  }

  const handleNoLeave = () => {
    setNoText('NO')
  }

  const handleConfirm = () => {
    onConfirm()
  }

  return (
    <div ref={containerRef} className="flex flex-col items-center justify-center gap-8 text-center relative">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold text-pink-500">
          Kanak, will you be my Valentine?
        </h1>
        <p className="text-xl text-purple-400">From your Jaanu❤️</p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 relative">
        <button
          ref={yesButtonRef}
          onMouseEnter={handleYesMove}
          onTouchStart={handleYesMove}
          onClick={handleConfirm}
          className="fixed px-10 py-3 font-bold text-white bg-pink-400 rounded-full hover:bg-pink-500 transition-all duration-150 shadow-lg hover:shadow-xl pointer-events-auto z-50"
          style={{
            left: `${yesPosition.x}px`,
            top: `${yesPosition.y}px`,
          }}
        >
          YES
        </button>

        <button
          ref={noButtonRef}
          onMouseEnter={handleNoHover}
          onMouseLeave={handleNoLeave}
          onClick={handleConfirm}
          className="px-10 py-3 font-bold text-white bg-purple-400 rounded-full hover:bg-purple-500 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          {noText}
        </button>
      </div>
    </div>
  )
}
