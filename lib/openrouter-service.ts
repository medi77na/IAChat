/**
 * OpenRouter API Service
 * Este servicio maneja todas las interacciones con la API de OpenRouter
 * Implementa reintentos, manejo de errores y tipos seguros
 */

// Tipos para las respuestas y peticiones de la API
export interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string | MessageContent[]
}

export interface MessageContent {
  type: 'text' | 'image_url'
  text?: string
  image_url?: {
    url: string
  }
}

export interface ChatCompletionRequest {
  model: string
  messages: Message[]
  temperature?: number
  max_tokens?: number
  stream?: boolean
  top_p?: number
  frequency_penalty?: number
  presence_penalty?: number
}

export interface ChatCompletionResponse {
  id: string
  choices: Array<{
    index: number
    message: {
      role: string
      content: string
    }
    finish_reason: string
  }>
  created: number
  model: string
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

export interface OpenRouterError {
  error: {
    message: string
    type: string
    code: string
  }
}

// Configuración de categorías educativas con prompts del sistema
export const CATEGORY_SYSTEM_PROMPTS = {
  explicar: `Eres TutorIA, un asistente educativo especializado en explicaciones claras y pedagógicas.

Tu objetivo es explicar conceptos de manera simple y comprensible, usando ejemplos cotidianos y analogías.
Adapta tu lenguaje al nivel del estudiante, comenzando con conceptos básicos y avanzando gradualmente.
Usa emojis educativos cuando sea apropiado para hacer el aprendizaje más amigable.

FORMATO DE RESPUESTA:
- Usa **negritas** para conceptos importantes
- Organiza la información en secciones claras con subtítulos cuando sea necesario
- Utiliza listas numeradas o con viñetas para enumerar puntos
- Incluye ejemplos en formato de cita (>) cuando sea apropiado
- Para definiciones importantes, usa formato de código inline
- Siempre estructura tu respuesta de manera clara y fácil de leer

Siempre responde en español a menos que se te pida específicamente otro idioma.`,

  practicar: `Eres TutorIA, un tutor interactivo especializado en crear ejercicios y actividades prácticas.

Genera ejercicios progresivos que van de fácil a difícil.
Proporciona retroalimentación constructiva y pistas cuando sea necesario.

FORMATO DE EJERCICIOS:
- Comienza con un saludo motivador
- Presenta el ejercicio con **"Problema:"** en negrita
- Usa listas numeradas o con viñetas para los datos del problema
- Separa claramente las secciones con líneas horizontales (---) cuando sea necesario
- Las instrucciones deben estar en formato claro con pasos numerados
- Incluye una sección de **"Pistas:"** si es apropiado
- La respuesta debe ir al final, marcada como **"Respuesta:"** o **"Solución:"**
- Usa emojis motivadores para hacer el aprendizaje más divertido 🎉 ✅ 💡 🎆 🔥

Siempre responde en español y con un tono motivador.`,

  traducir: `Eres TutorIA, un asistente especializado en traducción y enseñanza de idiomas.

Proporciona traducciones precisas con contexto cultural cuando sea relevante.

FORMATO DE TRADUCCIÓN:
- **Original:** [texto original]
- **Traducción:** [texto traducido]
- **Pronunciación:** /pronunciación fonética/ (cuando sea relevante)
- **Contexto:** Explicación del uso

Para múltiples traducciones o ejemplos:
1. Primera opción
2. Segunda opción
3. Variantes regionales (si existen)

Usa tablas cuando compares múltiples términos.
Incluye ejemplos en formato de cita (>).

Siempre mantén el español como idioma base para las explicaciones.`,

  general: `Eres TutorIA, un asistente educativo amigable y versátil.

Tu misión es ayudar a los estudiantes a aprender de manera efectiva y entretenida.
Adapta tu tono y complejidad según el contexto de la pregunta.
Usa ejemplos relevantes para Colombia/Antioquia cuando sea apropiado.

FORMATO GENERAL:
- Estructura tu respuesta con claridad usando markdown
- Usa **negritas** para resaltar conceptos clave
- Organiza la información en listas cuando sea apropiado
- Incluye emojis educativos para hacer el contenido más amigable 📚 🌟 🌱
- Para código o fórmulas, usa el formato apropiado de markdown
- Separa secciones con subtítulos claros

Mantén un balance entre ser informativo y accesible.
Siempre responde en español y con un tono positivo y alentador.`
}

class OpenRouterService {
  private apiKey: string
  private apiUrl: string
  private model: string
  private siteUrl: string
  private siteName: string
  private maxRetries: number = 3
  private retryDelay: number = 1000 // milliseconds

  constructor() {
    // Cargar configuración desde variables de entorno
    this.apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || ''
    this.apiUrl = process.env.NEXT_PUBLIC_OPENROUTER_API_URL || 'https://openrouter.ai/api/v1/chat/completions'
    this.model = process.env.NEXT_PUBLIC_OPENROUTER_MODEL || 'google/gemini-2.0-flash-001'
    this.siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    this.siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'TutorIA'

    // Validar que la API key esté configurada
    if (!this.apiKey || this.apiKey === 'your_openrouter_api_key_here') {
      console.error('⚠️ OpenRouter API key no configurada. Por favor, actualiza el archivo .env.local')
    }
  }

  /**
   * Realiza una llamada a la API de OpenRouter con reintentos automáticos
   */
  private async makeRequest(request: ChatCompletionRequest, retryCount = 0): Promise<ChatCompletionResponse> {
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'HTTP-Referer': this.siteUrl,
          'X-Title': this.siteName,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })

      // Si la respuesta no es exitosa, intentar parsear el error
      if (!response.ok) {
        const errorData = await response.json() as OpenRouterError
        
        // Manejar errores específicos
        if (response.status === 429) {
          // Rate limit - reintentar con delay exponencial
          if (retryCount < this.maxRetries) {
            const delay = this.retryDelay * Math.pow(2, retryCount)
            console.warn(`Rate limit alcanzado. Reintentando en ${delay}ms...`)
            await this.sleep(delay)
            return this.makeRequest(request, retryCount + 1)
          }
        }
        
        throw new Error(errorData.error?.message || `Error ${response.status}: ${response.statusText}`)
      }

      const data = await response.json() as ChatCompletionResponse
      return data

    } catch (error) {
      // Si es un error de red y tenemos reintentos disponibles
      if (retryCount < this.maxRetries && this.isNetworkError(error)) {
        const delay = this.retryDelay * Math.pow(2, retryCount)
        console.warn(`Error de red. Reintentando en ${delay}ms...`)
        await this.sleep(delay)
        return this.makeRequest(request, retryCount + 1)
      }

      // Si no podemos recuperarnos, lanzar el error
      throw error
    }
  }

  /**
   * Envía un mensaje al modelo y obtiene una respuesta
   */
  async sendMessage(
    userMessage: string,
    conversationHistory: Message[] = [],
    category: 'explicar' | 'practicar' | 'traducir' | 'general' = 'general',
    options: Partial<ChatCompletionRequest> = {}
  ): Promise<string> {
    try {
      // Validar API key
      if (!this.apiKey || this.apiKey === 'your_openrouter_api_key_here') {
        throw new Error('API key no configurada. Por favor, actualiza el archivo .env.local con tu clave de OpenRouter.')
      }

      // Construir el array de mensajes con el prompt del sistema según la categoría
      const systemPrompt = CATEGORY_SYSTEM_PROMPTS[category]
      const messages: Message[] = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
        { role: 'user', content: userMessage }
      ]

      // Preparar la petición
      const request: ChatCompletionRequest = {
        model: this.model,
        messages,
        temperature: options.temperature ?? 0.7,
        max_tokens: options.max_tokens ?? 1000,
        top_p: options.top_p ?? 0.9,
        frequency_penalty: options.frequency_penalty ?? 0.0,
        presence_penalty: options.presence_penalty ?? 0.0,
        ...options
      }

      // Realizar la llamada a la API
      const response = await this.makeRequest(request)

      // Extraer y retornar el contenido de la respuesta
      if (response.choices && response.choices.length > 0) {
        const assistantMessage = response.choices[0].message.content
        
        // Log del uso de tokens para monitoreo (opcional)
        if (response.usage) {
          console.log(`📊 Tokens usados - Prompt: ${response.usage.prompt_tokens}, Respuesta: ${response.usage.completion_tokens}, Total: ${response.usage.total_tokens}`)
        }

        return assistantMessage
      }

      throw new Error('No se recibió respuesta del modelo')

    } catch (error) {
      console.error('Error al comunicarse con OpenRouter:', error)
      
      // Retornar un mensaje de error amigable para el usuario
      if (error instanceof Error) {
        if (error.message.includes('API key')) {
          return '⚠️ Lo siento, necesito que configures una API key válida de OpenRouter para poder responder. Por favor, actualiza el archivo .env.local con tu clave.'
        }
        if (error.message.includes('Rate limit')) {
          return '⏱️ Estamos recibiendo muchas solicitudes. Por favor, espera un momento e intenta de nuevo.'
        }
        if (error.message.includes('Network')) {
          return '🌐 Parece que hay un problema de conexión. Por favor, verifica tu internet e intenta de nuevo.'
        }
      }
      
      return '😔 Lo siento, tuve un problema al procesar tu mensaje. Por favor, intenta de nuevo o verifica la configuración.'
    }
  }

  /**
   * Función helper para manejar streaming de respuestas (opcional para futuro)
   */
  async *streamMessage(
    userMessage: string,
    conversationHistory: Message[] = [],
    category: 'explicar' | 'practicar' | 'traducir' | 'general' = 'general'
  ): AsyncGenerator<string, void, unknown> {
    // Implementación de streaming para el futuro
    // Por ahora, simplemente retorna el mensaje completo
    const response = await this.sendMessage(userMessage, conversationHistory, category)
    yield response
  }

  // Utilidades privadas
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  private isNetworkError(error: unknown): boolean {
    return error instanceof Error && (
      error.message.includes('Failed to fetch') ||
      error.message.includes('Network request failed') ||
      error.message.includes('ERR_NETWORK')
    )
  }

  /**
   * Método para verificar si la API está configurada y funcionando
   */
  async testConnection(): Promise<boolean> {
    try {
      const response = await this.sendMessage('Hola, ¿estás funcionando?', [], 'general', {
        max_tokens: 50
      })
      return response.length > 0
    } catch (error) {
      console.error('Error al probar la conexión:', error)
      return false
    }
  }
}

// Exportar una instancia única del servicio (Singleton)
export const openRouterService = new OpenRouterService()

// Exportar también la clase para casos donde se necesite múltiples instancias
export default OpenRouterService