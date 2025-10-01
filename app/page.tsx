"use client"

import { useState, useEffect } from "react"
import LoadingScreen from "../components/LoadingScreen"
import SplashScreen from "../components/SplashScreen"
import ChatScreen from "../components/ChatScreen"
import { openRouterService, Message } from "../lib/openrouter-service"

const App = () => {
  // Estados principales
  const [currentScreen, setCurrentScreen] = useState("loading")
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      type: "bot", 
      text: `¡Hola! 👋 Soy **TutorIA**, tu asistente educativo personalizado.

Puedo ayudarte con:
• **Explicaciones claras** de cualquier tema 📝
• **Ejercicios prácticos** para reforzar tu aprendizaje ✏️
• **Traducciones** y aprendizaje de idiomas 🌍

¿Qué te gustaría aprender hoy? 🌟`, 
      timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }) 
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<'explicar' | 'practicar' | 'traducir' | 'general'>('general')
  const [recognition, setRecognition] = useState(null)
  const [conversationHistory, setConversationHistory] = useState<Message[]>([])
  const [isApiConnected, setIsApiConnected] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  // Timer para pantalla de carga (3 segundos exactos)
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen("splash")
    }, 3000)
    
    // Verificar conexión con la API
    checkApiConnection()
    
    return () => clearTimeout(timer)
  }, [])

  // Verificar si la API está configurada y funcionando
  const checkApiConnection = async () => {
    try {
      const isConnected = await openRouterService.testConnection()
      setIsApiConnected(isConnected)
      if (!isConnected) {
        console.warn("⚠️ API no conectada. Usando modo de respuestas simuladas.")
      } else {
        console.log("✅ API de OpenRouter conectada correctamente")
      }
    } catch (error) {
      console.error("Error al verificar la API:", error)
      setIsApiConnected(false)
    }
  }

  // Inicializar Speech Recognition
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      if (SpeechRecognition) {
        const recognitionInstance = new SpeechRecognition()
        recognitionInstance.lang = "es-ES"
        recognitionInstance.continuous = false
        recognitionInstance.interimResults = true

        recognitionInstance.onresult = (event) => {
          const transcript = Array.from(event.results)
            .map((result) => result[0])
            .map((result) => result.transcript)
            .join("")
          setInputValue(transcript)
        }

        recognitionInstance.onend = () => {
          setIsRecording(false)
        }

        recognitionInstance.onerror = (event) => {
          console.error("Error en reconocimiento de voz:", event.error)
          setIsRecording(false)
          setErrorMessage("Error en el reconocimiento de voz. Por favor, intenta de nuevo.")
          setTimeout(() => setErrorMessage(""), 3000)
        }

        setRecognition(recognitionInstance)
      }
    }
  }, [])

  // Función para manejar grabación de voz
  const handleVoiceInput = () => {
    if (!recognition) {
      setErrorMessage("Tu navegador no soporta reconocimiento de voz")
      setTimeout(() => setErrorMessage(""), 3000)
      return
    }

    if (isRecording) {
      recognition.stop()
      setIsRecording(false)
    } else {
      recognition.start()
      setIsRecording(true)
    }
  }

  // Función para enviar mensaje
  const sendMessage = async () => {
    if (!inputValue.trim()) return

    const newMessage = {
      id: messages.length + 1,
      type: "user",
      text: inputValue,
      timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
    }

    // Añadir mensaje del usuario a la UI
    setMessages(prev => [...prev, newMessage])
    
    // Añadir a historial de conversación para la API
    const userApiMessage: Message = { role: 'user', content: inputValue }
    setConversationHistory(prev => [...prev, userApiMessage])
    
    const currentInput = inputValue
    setInputValue("")
    setIsTyping(true)
    setErrorMessage("")

    try {
      let botResponseText = ""

      // Intentar obtener respuesta de la API si está conectada
      if (isApiConnected) {
        try {
          botResponseText = await openRouterService.sendMessage(
            currentInput,
            conversationHistory,
            selectedCategory
          )
          
          // Añadir respuesta al historial
          const assistantApiMessage: Message = { role: 'assistant', content: botResponseText }
          setConversationHistory(prev => [...prev, userApiMessage, assistantApiMessage])
        } catch (apiError) {
          console.error("Error al obtener respuesta de la API:", apiError)
          botResponseText = generateFallbackResponse(currentInput, selectedCategory)
          setErrorMessage("Usando respuestas locales debido a un problema con la API")
          setTimeout(() => setErrorMessage(""), 5000)
        }
      } else {
        // Usar respuestas simuladas si la API no está conectada
        botResponseText = generateFallbackResponse(currentInput, selectedCategory)
      }

      // Añadir respuesta del bot a la UI
      const botResponse = {
        id: messages.length + 2,
        type: "bot",
        text: botResponseText,
        timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      }
      
      setMessages(prev => [...prev, botResponse])

    } catch (error) {
      console.error("Error al procesar el mensaje:", error)
      setErrorMessage("Ocurrió un error al procesar tu mensaje. Por favor, intenta de nuevo.")
      setTimeout(() => setErrorMessage(""), 5000)
      
      // Añadir mensaje de error como respuesta del bot
      const errorResponse = {
        id: messages.length + 2,
        type: "bot",
        text: "😔 Lo siento, tuve un problema al procesar tu mensaje. Por favor, intenta de nuevo.",
        timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages(prev => [...prev, errorResponse])
    } finally {
      setIsTyping(false)
    }
  }

  // Función de respaldo para generar respuestas cuando la API no está disponible
  const generateFallbackResponse = (input: string, category: string) => {
    const lowerInput = input.toLowerCase()
    
    // Respuestas por categoría
    if (category === "explicar") {
      if (lowerInput.includes("fotosíntesis")) {
        return "🌱 La fotosíntesis es el proceso mediante el cual las plantas convierten la luz solar en energía. Las plantas toman dióxido de carbono del aire y agua del suelo, y usando la energía del sol, producen glucosa (su alimento) y liberan oxígeno. ¡Es como si las plantas cocinaran su propia comida usando luz solar como combustible!"
      }
      return "📚 [Modo sin conexión] Te explicaré este concepto de manera simple. " + input + " es un tema interesante que requiere atención a los detalles. ¿Quieres que profundice en algún aspecto específico?"
    } 
    
    if (category === "practicar") {
      if (lowerInput.includes("fracciones")) {
        return "✏️ ¡Practiquemos con fracciones! Ejercicio: Si tienes una pizza dividida en 8 partes y te comes 3, ¿qué fracción de la pizza comiste? Piénsalo... La respuesta es 3/8. ¿Qué fracción queda? ¡Correcto! 5/8. ¿Quieres otro ejercicio?"
      }
      return "💪 [Modo sin conexión] Aquí hay un ejercicio para practicar: Intenta resolver este problema relacionado con " + input + ". Toma tu tiempo y cuando tengas una respuesta, compártela conmigo."
    }
    
    if (category === "traducir") {
      if (lowerInput.includes("buenos días")) {
        return "🌍 'Buenos días' en inglés se dice 'Good morning' 🌅. Se pronuncia aproximadamente como 'gud morning'. Se usa desde que amanece hasta el mediodía (12:00 PM)."
      }
      return "🗣️ [Modo sin conexión] Traducción básica disponible. Para traducciones más precisas, necesito conexión con la API."
    }
    
    // Respuestas generales basadas en palabras clave
    if (lowerInput.includes("hola") || lowerInput.includes("hi")) {
      return "¡Hola! 👋 Estoy funcionando en modo sin conexión, pero aún puedo ayudarte con conceptos básicos. ¿Qué te gustaría aprender hoy?"
    }
    
    if (lowerInput.includes("ayuda") || lowerInput.includes("help")) {
      return "📖 Estoy aquí para ayudarte. Puedo explicar conceptos, crear ejercicios de práctica o ayudarte con traducciones. Actualmente estoy en modo sin conexión, pero haré mi mejor esfuerzo. ¿Qué necesitas?"
    }
    
    if (lowerInput.includes("gracias") || lowerInput.includes("thank")) {
      return "¡De nada! 😊 Es un placer ayudarte en tu aprendizaje. ¿Hay algo más en lo que pueda asistirte?"
    }
    
    // Respuesta genérica
    return "💭 [Modo sin conexión] Entiendo tu pregunta sobre '" + input + "'. Aunque estoy trabajando con capacidades limitadas, intentaré ayudarte. ¿Podrías ser más específico o elegir una de las categorías (Explicar, Practicar, Traducir)?"
  }

  // Manejar selección de sugerencia rápida
  const handleSuggestionClick = async (suggestion: string) => {
    setInputValue(suggestion)
    
    // Enviar el mensaje automáticamente después de un breve delay
    setTimeout(async () => {
      const newMessage = {
        id: messages.length + 1,
        type: "user",
        text: suggestion,
        timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages(prev => [...prev, newMessage])
      
      // Añadir a historial
      const userApiMessage: Message = { role: 'user', content: suggestion }
      setConversationHistory(prev => [...prev, userApiMessage])
      
      setInputValue("")
      setIsTyping(true)

      try {
        let botResponseText = ""
        
        if (isApiConnected) {
          botResponseText = await openRouterService.sendMessage(
            suggestion,
            conversationHistory,
            selectedCategory
          )
          
          // Añadir respuesta al historial
          const assistantApiMessage: Message = { role: 'assistant', content: botResponseText }
          setConversationHistory(prev => [...prev, userApiMessage, assistantApiMessage])
        } else {
          botResponseText = generateFallbackResponse(suggestion, selectedCategory)
        }

        const botResponse = {
          id: messages.length + 2,
          type: "bot",
          text: botResponseText,
          timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        }
        setMessages(prev => [...prev, botResponse])
      } catch (error) {
        console.error("Error al procesar sugerencia:", error)
      } finally {
        setIsTyping(false)
      }
    }, 100)
  }

  // Función para limpiar el historial de conversación
  const clearConversation = () => {
    setMessages([
      { 
        id: 1, 
        type: "bot", 
        text: `✨ **¡Nueva conversación iniciada!**

Estoy listo para ayudarte con:
1. **Explicaciones** detalladas y pedagógicas
2. **Ejercicios** personalizados a tu nivel
3. **Traducciones** con contexto cultural

¿Qué tema te gustaría explorar? 🚀`, 
        timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
      }
    ])
    setConversationHistory([])
    setSelectedCategory('general')
  }

  // Renderizar pantalla según estado
  if (currentScreen === "loading") {
    return <LoadingScreen />
  }

  if (currentScreen === "splash") {
    return <SplashScreen onStart={() => setCurrentScreen("chat")} />
  }

  return (
    <>
      {/* Barra de estado de la API */}
      {currentScreen === "chat" && (
        <div className={`fixed top-0 left-0 right-0 z-50 px-4 py-2 text-xs text-center transition-all ${
          isApiConnected 
            ? 'bg-green-500 text-white' 
            : 'bg-yellow-500 text-black'
        }`}>
          {isApiConnected 
            ? '✅ Conectado a Gemini 2.0 Flash' 
            : '⚠️ Modo sin conexión - Configura tu API key en .env.local'}
        </div>
      )}
      
      {/* Mensaje de error temporal */}
      {errorMessage && (
        <div className="fixed top-12 left-4 right-4 z-40 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg animate-slideDown">
          {errorMessage}
        </div>
      )}

      console.log("Renderizando ChatScreen con mensajes:", messages)
      

      
      <ChatScreen
        messages={messages}
        inputValue={inputValue}
        setInputValue={setInputValue}
        isRecording={isRecording}
        isTyping={isTyping}
        handleVoiceInput={handleVoiceInput}
        sendMessage={sendMessage}
        handleSuggestionClick={handleSuggestionClick}
        setSelectedCategory={setSelectedCategory}
        clearConversation={clearConversation}
        isApiConnected={isApiConnected}
      />
    </>
  )
}

export default App