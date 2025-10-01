# 🤖 TutorIA - Tu Asistente Educativo

Aplicación de chat educativo inteligente con reconocimiento de voz, construida con Next.js 15 y React 19.

## 🚀 Inicio Rápido

### Prerrequisitos

- **Node.js** versión 18.0 o superior
- **pnpm** (este proyecto usa pnpm, no npm)
- **API Key de OpenRouter** (para respuestas con IA real)

Si no tienes pnpm instalado:
```bash
npm install -g pnpm
```

### Instalación y Configuración

1. **Instalar dependencias**
   ```bash
   pnpm install
   ```

2. **Configurar la API de OpenRouter (Gemini 2.0 Flash)**
   
   a. **Obtener tu API Key:**
      - Ve a [OpenRouter.ai](https://openrouter.ai/)
      - Crea una cuenta o inicia sesión
      - Ve a la sección de API Keys
      - Crea una nueva API key
      - Copia la clave generada
   
   b. **Configurar el archivo .env.local:**
      ```bash
      # Abre el archivo .env.local en tu editor
      # Reemplaza 'your_openrouter_api_key_here' con tu clave real
      NEXT_PUBLIC_OPENROUTER_API_KEY=sk-or-v1-tu-clave-real-aqui
      ```
   
   c. **Verificar la configuración:**
      - El archivo `.env.local` ya está creado con las variables necesarias
      - Solo necesitas actualizar el valor de `NEXT_PUBLIC_OPENROUTER_API_KEY`
      - Las demás variables ya están configuradas correctamente

3. **Iniciar el servidor de desarrollo**
   ```bash
   pnpm dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

5. **Verificar el estado de la conexión**
   - Si la API está configurada correctamente: verás una barra verde que dice "✅ Conectado a Gemini 2.0 Flash"
   - Si falta configurar la API: verás una barra amarilla que dice "⚠️ Modo sin conexión"
   - La app funciona en ambos modos, pero las respuestas con IA real solo están disponibles con la API configurada

## 📋 Scripts Disponibles

```bash
pnpm dev        # Inicia el servidor de desarrollo en http://localhost:3000
pnpm build      # Construye la aplicación para producción
pnpm start      # Inicia el servidor de producción (requiere build previo)
pnpm lint       # Ejecuta el linter para verificar el código
```

## 🤖 Integración con IA - OpenRouter + Gemini 2.0 Flash

### ¿Qué es OpenRouter?

OpenRouter es un servicio que proporciona acceso unificado a múltiples modelos de IA, incluyendo Gemini 2.0 Flash de Google. Actúa como un intermediario que normaliza las peticiones y respuestas entre diferentes proveedores de IA.

### Características de la Integración

- **Modelo**: Google Gemini 2.0 Flash (google/gemini-2.0-flash-001)
- **Velocidad**: Tiempo de respuesta rápido (TTFT - Time To First Token optimizado)
- **Contexto**: Mantiene el historial completo de la conversación
- **Categorías Personalizadas**: Diferentes prompts del sistema según el modo educativo
- **Manejo de Errores**: Reintentos automáticos y respuestas de respaldo
- **Modo Dual**: Funciona con o sin API (modo offline con respuestas básicas)

### Costos y Límites

- **Precio del modelo**: $0.10 por millón de tokens de entrada, $0.40 por millón de tokens de salida
- **Contexto máximo**: 1,048,576 tokens (aproximadamente 786,000 palabras)
- **Tokens por mensaje**: Aproximadamente 100-500 tokens por respuesta típica
- **Estimación de uso**: Con uso normal, $1 USD puede cubrir miles de conversaciones

### Arquitectura de la Implementación

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Usuario   │────▶│   TutorIA    │────▶│ OpenRouter  │
│  (Browser)  │◀────│   (Next.js)  │◀────│    API      │
└─────────────┘     └──────────────┘     └─────────────┘
                            │                     │
                            ▼                     ▼
                    ┌──────────────┐     ┌─────────────┐
                    │   Servicio   │     │   Gemini    │
                    │  OpenRouter  │────▶│  2.0 Flash  │
                    └──────────────┘     └─────────────┘
```

### Flujo de Datos

1. **Usuario envía mensaje** → Se captura en el input (texto o voz)
2. **Procesamiento local** → Se añade al historial de conversación
3. **Categorización** → Se aplica el prompt del sistema según la categoría seleccionada
4. **Llamada a API** → El servicio OpenRouter envía la petición con reintentos automáticos
5. **Respuesta de Gemini** → El modelo procesa y genera una respuesta contextual
6. **Renderizado** → La respuesta se muestra con animaciones y formato apropiado

### Sistema de Prompts por Categoría

Cada categoría educativa tiene un prompt del sistema especializado:

- **Explicar**: Enfoque pedagógico con analogías y ejemplos simples
- **Practicar**: Generación de ejercicios progresivos con retroalimentación
- **Traducir**: Traducciones con contexto cultural y pronunciación
- **General**: Balance entre información y accesibilidad

### Manejo de Errores y Respaldos

La aplicación implementa un sistema robusto de manejo de errores:

1. **Reintentos automáticos**: Hasta 3 intentos con delay exponencial
2. **Respuestas de respaldo**: Modo offline con respuestas predefinidas
3. **Indicadores visuales**: Barras de estado y mensajes de error claros
4. **Persistencia del contexto**: El historial se mantiene incluso si falla una petición

## 📝 Renderizado Avanzado de Markdown

### Características del Sistema de Renderizado

La aplicación incluye un sistema completo de renderizado de Markdown que transforma las respuestas de la IA en contenido rico y formateado:

- **Formato de Texto**: Negritas, cursivas, tachado
- **Encabezados**: Múltiples niveles con estilos apropiados
- **Listas**: Numeradas y con viñetas, incluyendo listas anidadas
- **Código**: Bloques de código con resaltado de sintaxis y código inline
- **Tablas**: Tablas formateadas con encabezados y bordes
- **Enlaces**: Enlaces clickeables que abren en nueva pestaña
- **Blockquotes**: Citas con estilo especial
- **Imágenes**: Soporte para mostrar imágenes con bordes redondeados
- **Separadores**: Líneas horizontales para separar secciones
- **Ecuaciones**: Soporte para notación matemática

### Instalación de Dependencias de Markdown

Si necesitas reinstalar las dependencias de markdown:

**Windows:**
```bash
# Ejecuta el script de instalación
.\install-markdown.bat

# O instala manualmente
pnpm add react-markdown remark-gfm remark-math rehype-highlight rehype-raw
pnpm add -D @tailwindcss/typography
```

**Linux/Mac:**
```bash
# Ejecuta el script de instalación
chmod +x install-markdown.sh
./install-markdown.sh

# O instala manualmente
pnpm add react-markdown remark-gfm remark-math rehype-highlight rehype-raw
pnpm add -D @tailwindcss/typography
```

### Personalización del Renderizado

Para modificar cómo se renderizan los elementos de Markdown:

1. **Componente de Renderizado**: `components/MessageContent.tsx`
   - Define cómo se renderiza cada elemento de Markdown
   - Personaliza estilos y comportamientos

2. **Estilos Globales**: `app/globals.css`
   - Contiene clases CSS para el contenido Markdown
   - Estilos para código, tablas, listas, etc.

3. **Prompts del Sistema**: `lib/openrouter-service.ts`
   - Define cómo la IA debe formatear sus respuestas
   - Instrucciones específicas para cada categoría educativa

## 🎯 Características Principales

### ✨ Funcionalidades Implementadas

- **Chat Interactivo**: Interfaz moderna con mensajes en tiempo real
- **Reconocimiento de Voz**: Dictado de mensajes con Web Speech API (español)
- **3 Pantallas de Flujo**:
  - Pantalla de carga verde (3 segundos)
  - Pantalla de bienvenida con botón "Comenzar"
  - Chat principal con todas las funcionalidades
- **Categorías Educativas**:
  - 📝 Explicar: Explicaciones pedagógicas detalladas
  - ✏️ Practicar: Ejercicios y actividades interactivas
  - 🌐 Traducir: Traducciones con contexto
- **Sugerencias Rápidas**: Cards con preguntas predefinidas
- **Indicador de Escritura**: Animación cuando el bot está "escribiendo"
- **Diseño Responsive**: Optimizado para móviles y desktop

### 🎤 Uso del Reconocimiento de Voz

1. Haz clic en el icono del **micrófono** 🎤
2. Permite el acceso al micrófono cuando el navegador lo solicite
3. Habla claramente en español
4. El texto aparecerá automáticamente en el campo de entrada
5. El botón se vuelve **rojo y pulsa** mientras graba
6. Haz clic nuevamente para detener la grabación

**Nota**: Funciona mejor en Chrome, Edge o Safari. Firefox tiene soporte limitado.

## 🏗️ Estructura del Proyecto

```
tutoria-app/
├── app/                    # Directorio principal de Next.js App Router
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página principal con toda la lógica
├── components/            # Componentes React
│   ├── ChatScreen.jsx     # Pantalla principal del chat
│   ├── LoadingScreen.jsx  # Pantalla de carga verde
│   ├── SplashScreen.jsx   # Pantalla de bienvenida
│   └── ui/               # Componentes de shadcn/ui (mayoría sin usar)
├── public/               # Archivos estáticos
├── styles/              # Estilos adicionales
│   └── globals.css      # Estilos globales alternativos
└── package.json         # Configuración del proyecto
```

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 15.2.4
- **UI Library**: React 19
- **Lenguaje**: TypeScript 5
- **Estilos**: Tailwind CSS 4.1.9
- **Componentes UI**: shadcn/ui
- **Animaciones**: tailwindcss-animate
- **Gestor de Paquetes**: pnpm
- **Speech API**: Web Speech API nativa del navegador

## 🔧 Configuración y Personalización

### Cambiar Mensajes Iniciales

Edita en `app/page.tsx`:
```javascript
const [messages, setMessages] = useState([
  { id: 1, type: "bot", text: "Tu mensaje personalizado", timestamp: "17:28" },
  // ... más mensajes
])
```

### Modificar Sugerencias Rápidas

Edita en `components/ChatScreen.jsx`:
```javascript
const suggestions = [
  "Tu nueva sugerencia aquí",
  // ... más sugerencias
]
```

### Personalizar Respuestas del Bot

Modifica la función `generateBotResponse` en `app/page.tsx` para cambiar las respuestas según categoría.

## 📱 Compatibilidad de Navegadores

| Navegador | Soporte Chat | Soporte Voz |
|-----------|--------------|-------------|
| Chrome    | ✅ Completo  | ✅ Completo |
| Edge      | ✅ Completo  | ✅ Completo |
| Safari    | ✅ Completo  | ✅ Completo |
| Firefox   | ✅ Completo  | ⚠️ Limitado |
| Opera     | ✅ Completo  | ✅ Completo |

## 🐛 Solución de Problemas Comunes

### El proyecto no inicia

```bash
# Asegúrate de usar pnpm, no npm
pnpm install
pnpm dev
```

### Error de puerto 3000 en uso

```bash
# Windows: Encuentra y mata el proceso
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# O usa otro puerto
pnpm dev -- --port 3001
```

### El reconocimiento de voz no funciona

1. Verifica que estés usando un navegador compatible (Chrome/Edge/Safari)
2. Asegúrate de permitir el acceso al micrófono
3. En desarrollo local (localhost) debería funcionar sin HTTPS
4. En producción, el sitio DEBE servirse por HTTPS

### Errores de TypeScript

```bash
# Si hay errores de tipos, puedes temporalmente:
pnpm dev --ts-ignore
```

## 🚀 Despliegue a Producción

### Opción 1: Vercel (Recomendado para Next.js)

1. Sube el proyecto a GitHub
2. Conecta con Vercel (vercel.com)
3. Importa el repositorio
4. Vercel detectará automáticamente que es Next.js
5. Deploy automático

### Opción 2: Build Local

```bash
# Construir para producción
pnpm build

# Iniciar servidor de producción
pnpm start
```

## 📝 Notas para Desarrollo

- El proyecto incluye muchos componentes de shadcn/ui que no están en uso. Considera eliminar los que no necesites de `components/ui/`
- El Speech Recognition API requiere HTTPS en producción
- Los mensajes del chat no se persisten (se pierden al recargar). Considera agregar localStorage o una base de datos
- El bot actualmente da respuestas predefinidas. Para un chat real, integra con una API de IA

## 🎯 Próximos Pasos Sugeridos

1. **Integración con IA real**: Conectar con OpenAI, Claude o Gemini API
2. **Persistencia de datos**: Guardar conversaciones en localStorage o base de datos
3. **Autenticación de usuarios**: Agregar login para personalizar la experiencia
4. **Más categorías educativas**: Agregar matemáticas, ciencias, idiomas, etc.
5. **Modo oscuro**: Implementar tema oscuro con next-themes
6. **PWA**: Convertir en Progressive Web App para instalación en móviles

## 📧 Soporte

Si encuentras problemas o tienes preguntas sobre el proyecto, puedes:
- Revisar la documentación de Next.js: https://nextjs.org/docs
- Consultar la documentación de shadcn/ui: https://ui.shadcn.com
- Verificar compatibilidad de Speech API: https://caniuse.com/speech-recognition

---

**Desarrollado con 💚 para mejorar la educación mediante IA**
