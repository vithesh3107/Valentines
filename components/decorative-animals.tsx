export function DecorativeAnimals() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Top left swan */}
      <div className="absolute top-8 left-8 text-6xl animate-bounce" style={{ animationDuration: '3s' }}>
        🦢
      </div>

      {/* Top right koala */}
      <div className="absolute top-12 right-12 text-5xl animate-pulse" style={{ animationDuration: '2s' }}>
        🐨
      </div>

      {/* Bottom left panda */}
      <div className="absolute bottom-20 left-16 text-6xl animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
        🐼
      </div>

      {/* Bottom right swan */}
      <div className="absolute bottom-24 right-8 text-5xl animate-pulse" style={{ animationDuration: '2.5s', animationDelay: '0.3s' }}>
        🦢
      </div>

      {/* Middle left koala */}
      <div className="absolute top-1/3 left-4 text-5xl animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.8s' }}>
        🐨
      </div>

      {/* Middle right panda */}
      <div className="absolute top-2/3 right-6 text-6xl animate-pulse" style={{ animationDuration: '2s', animationDelay: '0.2s' }}>
        🐼
      </div>
    </div>
  )
}
