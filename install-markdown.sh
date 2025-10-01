#!/bin/bash

echo "📦 Instalando dependencias para el renderizado de Markdown en TutorIA..."
echo ""

# Instalar las nuevas dependencias de markdown
echo "🔧 Instalando react-markdown y plugins..."
pnpm add react-markdown@^9.0.1 \
         remark-gfm@^4.0.0 \
         remark-math@^6.0.0 \
         rehype-highlight@^7.0.0 \
         rehype-raw@^7.0.0

echo ""
echo "🎨 Instalando plugin de tipografía de Tailwind..."
pnpm add -D @tailwindcss/typography@^0.5.10

echo ""
echo "✅ ¡Instalación completada!"
echo ""
echo "🚀 Para iniciar el proyecto, ejecuta:"
echo "   pnpm dev"
echo ""
echo "📝 Nota: Si hay algún error, puedes instalar las dependencias manualmente:"
echo "   pnpm install"