@echo off
echo.
echo 📦 Instalando dependencias para el renderizado de Markdown en TutorIA...
echo.

echo 🔧 Instalando react-markdown y plugins...
call pnpm add react-markdown@^9.0.1 remark-gfm@^4.0.0 remark-math@^6.0.0 rehype-highlight@^7.0.0 rehype-raw@^7.0.0

echo.
echo 🎨 Instalando plugin de tipografia de Tailwind...
call pnpm add -D @tailwindcss/typography@^0.5.10

echo.
echo ✅ ¡Instalacion completada!
echo.
echo 🚀 Para iniciar el proyecto, ejecuta:
echo    pnpm dev
echo.
echo 📝 Nota: Si hay algun error, puedes instalar las dependencias manualmente:
echo    pnpm install
echo.
pause