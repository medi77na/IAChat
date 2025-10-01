"use client"

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import { Components } from 'react-markdown'

interface MessageContentProps {
  content: string
  isUser: boolean
}

const MessageContent = ({ content, isUser }: MessageContentProps) => {
  // Componentes personalizados para el renderizado de Markdown
  const markdownComponents: Partial<Components> = {
    // Encabezados con estilos apropiados
    h1: ({ children }) => (
      <h1 className="text-2xl font-bold mb-4 mt-2">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-xl font-bold mb-3 mt-2">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-lg font-semibold mb-2 mt-2">{children}</h3>
    ),
    
    // Párrafos con espaciado apropiado
    p: ({ children }) => (
      <p className="mb-3 leading-relaxed">{children}</p>
    ),
    
    // Listas con mejor formato
    ul: ({ children }) => (
      <ul className="list-disc list-inside mb-3 space-y-1 ml-2">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside mb-3 space-y-1 ml-2">{children}</ol>
    ),
    li: ({ children }) => (
      <li className="leading-relaxed">
        <span className="ml-1">{children}</span>
      </li>
    ),
    
    // Negritas y énfasis
    strong: ({ children }) => (
      <strong className="font-semibold">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic">{children}</em>
    ),
    
    // Código inline y bloques de código
    code: ({ className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || '')
      const isInline = !match
      
      if (isInline) {
        return (
          <code className="px-1.5 py-0.5 mx-0.5 rounded bg-gray-100 text-gray-800 font-mono text-sm">
            {children}
          </code>
        )
      }
      
      return (
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 mb-3 overflow-x-auto">
          <code className={`language-${match[1]} font-mono text-sm`} {...props}>
            {children}
          </code>
        </pre>
      )
    },
    pre: ({ children }) => (
      <div className="mb-3">{children}</div>
    ),
    
    // Blockquotes
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-emerald-500 pl-4 my-3 italic text-gray-700">
        {children}
      </blockquote>
    ),
    
    // Líneas horizontales
    hr: () => (
      <hr className="my-4 border-t border-gray-300" />
    ),
    
    // Tablas con mejor formato
    table: ({ children }) => (
      <div className="overflow-x-auto mb-3">
        <table className="min-w-full border border-gray-300 rounded-lg">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-gray-100">{children}</thead>
    ),
    tbody: ({ children }) => (
      <tbody className="divide-y divide-gray-200">{children}</tbody>
    ),
    tr: ({ children }) => (
      <tr className="hover:bg-gray-50">{children}</tr>
    ),
    th: ({ children }) => (
      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-4 py-2 text-gray-600 border-b">{children}</td>
    ),
    
    // Enlaces
    a: ({ href, children }) => (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-emerald-600 hover:text-emerald-700 underline"
      >
        {children}
      </a>
    ),
    
    // Imágenes
    img: ({ src, alt }) => (
      <img 
        src={src} 
        alt={alt || ''} 
        className="max-w-full h-auto rounded-lg my-3"
      />
    ),
  }

  // Si es un mensaje del usuario, renderizar como texto simple
  if (isUser) {
    return <div className="text-sm">{content}</div>
  }

  // Para mensajes del bot, renderizar con Markdown completo
  return (
    <div className="markdown-content text-sm">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

export default MessageContent