"use client"

import { useRef, useEffect } from "react"
import MessageContent from "./MessageContent"

const ChatScreen = ({
  messages,
  inputValue,
  setInputValue,
  isRecording,
  isTyping,
  handleVoiceInput,
  sendMessage,
  handleSuggestionClick,
  setSelectedCategory,
  clearConversation,
  isApiConnected,
}) => {
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const suggestions = [
    "Explícame la fotosíntesis con un ejemplo fácil",
    "Hazme un ejercicio sobre fracciones",
    "Crea un quiz de historia de Antioquia",
    "Dame un reto de ortografía",
  ]

  // Verificar si es un chat nuevo (solo mensaje inicial del bot)
  const isNewChat = messages.length <= 1

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header con espacio para la barra de estado */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center justify-between mt-8">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
            <span className="text-emerald-600 text-xl">🤖</span>
          </div>

          <div>
            <h2 className="font-semibold">TutorIA</h2>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${isApiConnected ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
              {isApiConnected ? 'Gemini 2.0 Flash' : 'Modo local'}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          {/* Botón para nueva conversación */}
          <button 
            onClick={clearConversation}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Nueva conversación"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          
          {/* Botón de audio */}
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 0112.728 0"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {messages.map((message) => (
          <div key={message.id} className={`mb-4 flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                message.type === "user"
                  ? "bg-emerald-500 text-white rounded-br-sm"
                  : "bg-white text-gray-800 rounded-bl-sm shadow-sm border border-gray-100"
              } animate-slideUp`}
            >
              <MessageContent 
                content={message.text} 
                isUser={message.type === "user"}
              />
              <p className={`text-xs mt-2 ${message.type === "user" ? "text-emerald-100" : "text-gray-400"}`}>
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="bg-white shadow-sm border border-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Educational Categories Section - Solo mostrar en chat nuevo */}
      {isNewChat && (
        <div className="px-4 pb-2">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {/* Explicar Card */}
            <div
              className="min-w-[280px] bg-white border border-gray-200 rounded-2xl p-4 cursor-pointer hover:shadow-md transition-all"
              onClick={() => setSelectedCategory("explicar")}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">📝</span>
                <h3 className="font-semibold">Explicar</h3>
              </div>
              <p className="text-sm text-gray-600 mb-2">Explícame la fotosíntesis con un ejemplo fácil.</p>
              <p className="text-xs text-gray-500 mb-3">
                ¿Qué es la energía renovable? Explícalo como si tuviera 10 años.
              </p>
              <button className="text-emerald-600 text-sm font-medium">Seleccionar</button>
            </div>

            {/* Practicar Card */}
            <div
              className="min-w-[280px] bg-white border border-gray-200 rounded-2xl p-4 cursor-pointer hover:shadow-md transition-all"
              onClick={() => setSelectedCategory("practicar")}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">✏️</span>
                <h3 className="font-semibold">Practicar</h3>
              </div>
              <p className="text-sm text-gray-600">Hazme un ejercicio sobre fracciones</p>
              <p className="text-sm text-gray-600 mt-1">Crea un quiz de historia de Antioquia</p>
              <p className="text-sm text-gray-600 mt-1">Dame un reto de ortografía</p>
            </div>

            {/* Traducir Card */}
            <div
              className="min-w-[280px] bg-white border border-gray-200 rounded-2xl p-4 cursor-pointer hover:shadow-md transition-all"
              onClick={() => setSelectedCategory("traducir")}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🌐</span>
                <h3 className="font-semibold">Traducir</h3>
              </div>
              <p className="text-sm text-gray-600 mb-3">¿Cómo se dice "Buenos días" en inglés?</p>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-500">Traduce este párrafo sobre la fotosíntesis al inglés.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Suggestions - Solo mostrar en chat nuevo */}
      {isNewChat && (
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="whitespace-nowrap px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-gray-50 hover:border-emerald-500 hover:text-emerald-600 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2">
          <button
            onClick={handleVoiceInput}
            className={`p-2 rounded-full transition-all ${
              isRecording ? "bg-red-500 text-white animate-pulse" : "hover:bg-gray-200"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
          </button>

          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Escribe tu mensaje"
            className="flex-1 bg-transparent outline-none text-sm"
          />

          <button
            onClick={sendMessage}
            disabled={!inputValue.trim()}
            className={`p-2 rounded-full transition-all ${
              inputValue.trim() ? "bg-emerald-500 text-white hover:bg-emerald-600" : "bg-gray-200 text-gray-400"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatScreen