"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  MoreVertical,
  ArrowLeft,
  Circle,
  Sparkles,
  User,
  Shield,
  Clock,
  CheckCheck,
  Mic,
  ImageIcon,
  FileText,
} from "lucide-react"
import Link from "next/link"

// Datos de ejemplo para conversaciones
const conversations = [
  {
    id: 1,
    name: "Dr. Carlos Mendoza",
    role: "Supervisor",
    avatar: "CM",
    lastMessage: "¿Cómo te sientes después de la última evaluación?",
    timestamp: "Hace 5 min",
    unread: 2,
    online: true,
    type: "supervisor",
  },
  {
    id: 2,
    name: "María González",
    role: "Estudiante",
    avatar: "MG",
    lastMessage: "Gracias por las recomendaciones, me han ayudado mucho",
    timestamp: "Hace 1 hora",
    unread: 0,
    online: true,
    type: "student",
  },
  {
    id: 3,
    name: "Ana Martínez",
    role: "Estudiante",
    avatar: "AM",
    lastMessage: "¿Podríamos agendar una cita para esta semana?",
    timestamp: "Hace 2 horas",
    unread: 1,
    online: false,
    type: "student",
  },
]

const messages = [
  {
    id: 1,
    sender: "Dr. Carlos Mendoza",
    content: "Hola María, he revisado tu última evaluación y me gustaría conversar contigo sobre los resultados.",
    timestamp: "10:30 AM",
    isOwn: false,
    type: "text",
    status: "read",
  },
  {
    id: 2,
    sender: "Tú",
    content: "Hola Doctor, sí, he notado que mi nivel de estrés ha aumentado últimamente.",
    timestamp: "10:32 AM",
    isOwn: true,
    type: "text",
    status: "read",
  },
  {
    id: 3,
    sender: "Dr. Carlos Mendoza",
    content:
      "Es completamente normal sentirse así durante esta época del semestre. ¿Hay algún factor específico que crees que está contribuyendo a este aumento?",
    timestamp: "10:33 AM",
    isOwn: false,
    type: "text",
    status: "read",
  },
  {
    id: 4,
    sender: "Tú",
    content:
      "Principalmente los exámenes finales y un proyecto de tesis que tengo que entregar pronto. Me siento abrumada.",
    timestamp: "10:35 AM",
    isOwn: true,
    type: "text",
    status: "read",
  },
  {
    id: 5,
    sender: "Dr. Carlos Mendoza",
    content:
      "Entiendo perfectamente. Te voy a compartir algunas técnicas de manejo del tiempo que pueden ayudarte. También podríamos agendar una sesión presencial si te parece bien.",
    timestamp: "10:37 AM",
    isOwn: false,
    type: "text",
    status: "read",
  },
  {
    id: 6,
    sender: "Tú",
    content: "Eso sería genial, muchas gracias Doctor. ¿Cuándo podríamos reunirnos?",
    timestamp: "10:40 AM",
    isOwn: true,
    type: "text",
    status: "delivered",
  },
]

export default function ChatPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedConversation, setSelectedConversation] = useState(1)
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [chatMessages, setChatMessages] = useState(messages)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages])

  useEffect(() => {
    const studentId = searchParams.get("student")
    if (studentId) {
      setSelectedConversation(Number.parseInt(studentId))
    }
  }, [searchParams])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: chatMessages.length + 1,
        sender: "Tú",
        content: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isOwn: true,
        type: "text" as const,
        status: "sending" as const,
      }

      setChatMessages([...chatMessages, message])
      setNewMessage("")

      // Simular respuesta automática
      setTimeout(() => {
        setIsTyping(true)
        setTimeout(() => {
          const response = {
            id: chatMessages.length + 2,
            sender: "Dr. Carlos Mendoza",
            content: "Gracias por compartir eso conmigo. Te ayudaré a encontrar la mejor solución.",
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            isOwn: false,
            type: "text" as const,
            status: "read" as const,
          }
          setChatMessages((prev) => [...prev, response])
          setIsTyping(false)
        }, 2000)
      }, 1000)
    }
  }

  const currentConversation = conversations.find((conv) => conv.id === selectedConversation)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <div className="bg-white/90 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="hover:bg-blue-50 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-2xl blur-lg opacity-75"></div>
                  <div className="relative bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-2xl">
                    <Heart className="h-6 w-6 text-white animate-pulse" />
                  </div>
                  <Sparkles className="h-4 w-4 text-yellow-400 absolute -top-1 -right-1 animate-bounce" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  BienEstar
                </span>
              </Link>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              💬 Chat de Apoyo
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-280px)]">
          {/* Lista de conversaciones */}
          <Card className="lg:col-span-1 border-0 bg-white/90 backdrop-blur-lg shadow-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 rounded-t-lg">
              <CardTitle className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-lg">
                  <User className="h-5 w-5 text-white" />
                </div>
                <span>Conversaciones</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 h-full overflow-y-auto">
              <div className="space-y-1">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation.id)}
                    className={`p-4 cursor-pointer transition-all duration-300 hover:bg-blue-50 border-b border-gray-100 ${
                      selectedConversation === conversation.id ? "bg-gradient-to-r from-blue-100 to-green-100" : ""
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div
                          className={`w-12 h-12 ${
                            conversation.type === "supervisor"
                              ? "bg-gradient-to-r from-green-400 to-blue-400"
                              : "bg-gradient-to-r from-purple-400 to-pink-400"
                          } rounded-2xl flex items-center justify-center text-white font-bold`}
                        >
                          {conversation.avatar}
                        </div>
                        <div
                          className={`absolute -bottom-1 -right-1 w-4 h-4 ${
                            conversation.online ? "bg-green-500" : "bg-gray-400"
                          } rounded-full border-2 border-white`}
                        ></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-gray-800 truncate">{conversation.name}</h3>
                          {conversation.unread > 0 && (
                            <Badge className="bg-red-500 text-white text-xs animate-pulse">{conversation.unread}</Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          {conversation.type === "supervisor" ? (
                            <Shield className="h-3 w-3 text-green-600" />
                          ) : (
                            <User className="h-3 w-3 text-purple-600" />
                          )}
                          <p className="text-xs text-gray-500">{conversation.role}</p>
                        </div>
                        <p className="text-sm text-gray-600 truncate mt-1">{conversation.lastMessage}</p>
                        <p className="text-xs text-gray-400 mt-1">{conversation.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Área de chat */}
          <Card className="lg:col-span-3 border-0 bg-white/90 backdrop-blur-lg shadow-xl flex flex-col">
            {/* Header del chat */}
            <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-t-lg border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div
                      className={`w-12 h-12 ${
                        currentConversation?.type === "supervisor"
                          ? "bg-gradient-to-r from-green-400 to-blue-400"
                          : "bg-gradient-to-r from-purple-400 to-pink-400"
                      } rounded-2xl flex items-center justify-center text-white font-bold animate-pulse`}
                    >
                      {currentConversation?.avatar}
                    </div>
                    <div
                      className={`absolute -bottom-1 -right-1 w-4 h-4 ${
                        currentConversation?.online ? "bg-green-500" : "bg-gray-400"
                      } rounded-full border-2 border-white`}
                    ></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{currentConversation?.name}</h3>
                    <div className="flex items-center space-x-2">
                      {currentConversation?.type === "supervisor" ? (
                        <Shield className="h-4 w-4 text-green-600" />
                      ) : (
                        <User className="h-4 w-4 text-purple-600" />
                      )}
                      <p className="text-sm text-gray-600">{currentConversation?.role}</p>
                      <Circle
                        className={`h-2 w-2 ${
                          currentConversation?.online ? "text-green-500 fill-current" : "text-gray-400 fill-current"
                        }`}
                      />
                      <span className="text-xs text-gray-500">
                        {currentConversation?.online ? "En línea" : "Desconectado"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline" className="hover:bg-blue-50 bg-transparent">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="hover:bg-green-50 bg-transparent">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="hover:bg-gray-50 bg-transparent">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Mensajes */}
            <CardContent className="flex-1 p-6 overflow-y-auto space-y-4">
              {chatMessages.map((message, index) => (
                <div
                  key={message.id}
                  className={`flex ${message.isOwn ? "justify-end" : "justify-start"} animate-slide-in`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      message.isOwn
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    } shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className={`text-xs ${message.isOwn ? "text-blue-100" : "text-gray-500"}`}>
                        {message.timestamp}
                      </span>
                      {message.isOwn && (
                        <div className="flex items-center space-x-1">
                          {message.status === "sending" && <Clock className="h-3 w-3 text-blue-200 animate-spin" />}
                          {message.status === "delivered" && <CheckCheck className="h-3 w-3 text-blue-200" />}
                          {message.status === "read" && <CheckCheck className="h-3 w-3 text-blue-200 fill-current" />}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Indicador de escritura */}
              {isTyping && (
                <div className="flex justify-start animate-bounce">
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl shadow-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-100"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </CardContent>

            {/* Input de mensaje */}
            <div className="p-4 border-t bg-gradient-to-r from-gray-50 to-blue-50">
              <div className="flex items-center space-x-3">
                <Button size="sm" variant="outline" className="hover:bg-purple-50 bg-transparent">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="hover:bg-green-50 bg-transparent">
                  <ImageIcon className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="hover:bg-blue-50 bg-transparent">
                  <FileText className="h-4 w-4" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    placeholder="Escribe tu mensaje..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="pr-20 border-2 border-gray-200 focus:border-blue-400 rounded-2xl bg-white/80 backdrop-blur-sm"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                    <Button size="sm" variant="ghost" className="hover:bg-yellow-50">
                      <Smile className="h-4 w-4 text-yellow-500" />
                    </Button>
                    <Button size="sm" variant="ghost" className="hover:bg-red-50">
                      <Mic className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.4s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
