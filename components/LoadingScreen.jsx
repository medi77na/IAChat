const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-emerald-500 flex flex-col items-center justify-center animate-fadeIn">
      {/* Robot Icon SVG */}
      <div className="w-32 h-32 mb-8 animate-pulse">
        <svg viewBox="0 0 128 128" className="w-full h-full">
          <g fill="white">
            <rect x="44" y="20" width="40" height="50" rx="8" />
            <rect x="36" y="32" width="8" height="8" rx="4" />
            <rect x="84" y="32" width="8" height="8" rx="4" />
            <rect x="56" y="45" width="16" height="4" rx="2" />
            <rect x="48" y="70" width="32" height="30" rx="4" />
            <rect x="38" y="75" width="8" height="20" rx="4" />
            <rect x="82" y="75" width="8" height="20" rx="4" />
            <rect x="52" y="100" width="10" height="15" rx="2" />
            <rect x="66" y="100" width="10" height="15" rx="2" />
          </g>
        </svg>
      </div>
      <h1 className="text-white text-4xl font-bold">TutorIA</h1>
    </div>
  )
}

export default LoadingScreen
