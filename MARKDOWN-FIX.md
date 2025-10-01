# 🔧 Guía Rápida de Solución - Renderizado de Markdown

## Problema: Las respuestas de la IA muestran asteriscos y símbolos de markdown

### Solución Inmediata:

1. **Instala las dependencias de Markdown**
   ```bash
   # En Windows, ejecuta:
   install-markdown.bat
   
   # O manualmente:
   pnpm add react-markdown remark-gfm remark-math rehype-highlight rehype-raw
   pnpm add -D @tailwindcss/typography
   ```

2. **Reinicia el servidor**
   ```bash
   # Detén el servidor con Ctrl+C
   # Luego reinicia:
   pnpm dev
   ```

3. **Limpia la caché si es necesario**
   ```bash
   rm -rf .next
   pnpm dev
   ```

## Verificación de Archivos Clave

Asegúrate de que estos archivos existan y tengan el contenido correcto:

### ✅ components/MessageContent.tsx
- Debe existir y manejar el renderizado de Markdown
- Importa `react-markdown` y sus plugins

### ✅ components/ChatScreen.jsx
- Debe importar `MessageContent` al inicio:
  ```jsx
  import MessageContent from "./MessageContent"
  ```
- Debe usar `<MessageContent>` para renderizar mensajes

### ✅ package.json
- Debe incluir estas dependencias:
  - `"react-markdown": "^9.0.1"`
  - `"remark-gfm": "^4.0.0"`
  - `"remark-math": "^6.0.0"`
  - `"rehype-highlight": "^7.0.0"`
  - `"rehype-raw": "^7.0.0"`

## Comandos de Emergencia

Si algo no funciona:

```bash
# 1. Limpia todo y reinstala
rm -rf node_modules .next pnpm-lock.yaml
pnpm install
pnpm dev

# 2. Verifica que no haya errores de TypeScript
pnpm tsc --noEmit

# 3. Si hay errores de importación
pnpm add react-markdown@latest
```

## Prueba Rápida

Envía este mensaje en el chat para probar el renderizado:
```
Hazme un ejercicio sobre fracciones
```

Deberías ver:
- **Negritas** correctamente formateadas
- Listas con viñetas apropiadas
- Separación clara entre secciones
- Emojis y formato atractivo

## ¿Sigue sin funcionar?

1. Verifica la consola del navegador (F12) para errores
2. Asegúrate de que el archivo `MessageContent.tsx` esté en la carpeta `components`
3. Revisa que `ChatScreen.jsx` esté importando correctamente el componente

## Contacto para Soporte

Si el problema persiste, revisa:
- La consola del navegador para errores específicos
- La terminal donde ejecutas `pnpm dev` para errores de compilación
- Que todos los archivos se hayan guardado correctamente