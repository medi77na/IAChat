"use client"

const SplashScreen = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 animate-fadeIn">
      {/* Robot minimalista verde */}
      <div className="w-20 h-20 mb-6">
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <g fill="#10B981">
            <rect x="25" y="10" width="30" height="35" rx="6" />
            <circle cx="32" cy="22" r="3" />
            <circle cx="48" cy="22" r="3" />
            <rect x="35" y="30" width="10" height="2" />
            <rect x="28" y="45" width="24" height="20" rx="3" />
            <rect x="20" y="48" width="6" height="12" rx="3" />
            <rect x="54" y="48" width="6" height="12" rx="3" />
            <rect x="32" y="65" width="6" height="10" rx="2" />
            <rect x="42" y="65" width="6" height="10" rx="2" />
          </g>
        </svg>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-2">TutorIA</h1>
      <p className="text-gray-500 text-lg mb-8">Tu Asistente Educativo</p>

      {/* Ilustración del robot con elementos educativos */}
      <div className="relative w-72 h-64 mb-8 bg-emerald-50 rounded-2xl flex items-center justify-center">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Robot central más grande */}
          <svg viewBox="0 0 100 120" className="w-32 h-40">
            <g fill="#10B981">
              <rect x="30" y="20" width="40" height="45" rx="8" />
              <circle cx="40" cy="32" r="4" fill="white" />
              <circle cx="60" cy="32" r="4" fill="white" />
              <rect x="43" y="45" width="14" height="3" rx="1" fill="white" />
              <rect x="32" y="65" width="36" height="30" rx="4" />
              <rect x="22" y="70" width="8" height="18" rx="4" />
              <rect x="70" y="70" width="8" height="18" rx="4" />
              <rect x="38" y="95" width="10" height="15" rx="2" />
              <rect x="52" y="95" width="10" height="15" rx="2" />
            </g>
          </svg>
        </div>

        {/* Elementos educativos flotantes */}
        <div className="absolute top-4 left-4 text-2xl animate-bounce">📚</div>
        <div className="absolute top-8 right-6 text-2xl animate-bounce delay-100">✏️</div>
        <div className="absolute bottom-6 left-6 text-2xl animate-bounce delay-200">🔬</div>
        <div className="absolute bottom-4 right-4 text-2xl animate-bounce delay-300">🎨</div>
        <div className="absolute top-1/2 left-2 text-xl animate-pulse">💡</div>
        <div className="absolute top-1/2 right-2 text-xl animate-pulse delay-150">🎯</div>
      </div>

      <p className="text-center text-gray-600 mb-8 px-8">
        Aprende de forma personalizada con un tutor virtual que se adapta a tu ritmo y contexto.
      </p>

      <button
        onClick={onStart}
        className="bg-emerald-500 text-white px-12 py-4 rounded-full text-lg font-semibold hover:bg-emerald-600 transition-all transform hover:scale-105 active:scale-95"
      >
        Comenzar
      </button>
    </div>
  )
}

export default SplashScreen
