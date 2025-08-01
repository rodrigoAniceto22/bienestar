"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Heart,
  TrendingUp,
  TrendingDown,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Brain,
  Target,
  MessageCircle,
  Bell,
  User,
  LogOut,
  BarChart3,
  Clock,
  Lightbulb,
  Sparkles,
  Star,
  Moon,
  Sun,
  Settings,
  BellRing,
  Mail,
  UserCircle,
  Eye,
  Download,
  FileText,
} from "lucide-react"
import Link from "next/link"

// Datos de ejemplo para el dashboard
const studentData = {
  name: "María González",
  currentStressLevel: 65,
  trend: "increasing",
  lastEvaluation: "2024-01-15",
  nextEvaluation: "2024-01-22",
  totalEvaluations: 12,
  riskLevel: "medio",
}

const evaluationHistory = [
  {
    id: 1,
    date: "2024-01-15",
    score: 65,
    level: "Medio",
    trend: "up",
    details: {
      stressLevel: 65,
      emotionalWellbeing: 45,
      timeManagement: 30,
      socialSupport: 70,
      notes: "Incremento en estrés debido a exámenes finales",
    },
  },
  {
    id: 2,
    date: "2024-01-08",
    score: 58,
    level: "Medio",
    trend: "up",
    details: {
      stressLevel: 58,
      emotionalWellbeing: 52,
      timeManagement: 35,
      socialSupport: 68,
      notes: "Mejora gradual en manejo del tiempo",
    },
  },
  {
    id: 3,
    date: "2024-01-01",
    score: 45,
    level: "Bajo",
    trend: "down",
    details: {
      stressLevel: 45,
      emotionalWellbeing: 60,
      timeManagement: 40,
      socialSupport: 65,
      notes: "Período de vacaciones, menor estrés académico",
    },
  },
]

const recommendations = [
  {
    id: 1,
    type: "urgente",
    title: "Técnicas de respiración",
    description:
      "Practica ejercicios de respiración profunda 10 minutos al día para reducir el estrés y mejorar tu concentración",
    icon: Brain,
    category: "Bienestar Mental",
    benefits: ["Reduce ansiedad", "Mejora concentración", "Disminuye estrés"],
    instructions: "Inhala por 4 segundos, mantén por 7, exhala por 8. Repite 5 veces.",
    estimatedTime: "10 minutos diarios",
    difficulty: "Fácil",
  },
  {
    id: 2,
    type: "importante",
    title: "Organización del tiempo",
    description:
      "Implementa técnicas de planificación para mejorar tu productividad académica y reducir la procrastinación",
    icon: Clock,
    category: "Productividad",
    benefits: ["Mejor productividad", "Menos procrastinación", "Balance vida-estudio"],
    instructions: "Usa la técnica Pomodoro: 25 minutos de trabajo, 5 minutos de descanso.",
    estimatedTime: "Planificación semanal",
    difficulty: "Medio",
  },
  {
    id: 3,
    type: "sugerencia",
    title: "Actividad física regular",
    description:
      "Incorpora ejercicio ligero en tu rutina para mejorar tu estado de ánimo y reducir el estrés académico",
    icon: Target,
    category: "Salud Física",
    benefits: ["Mejora estado de ánimo", "Reduce estrés", "Aumenta energía"],
    instructions: "Caminar, trotar suave, bicicleta o natación por 30 minutos.",
    estimatedTime: "30 min, 3 veces/semana",
    difficulty: "Fácil",
  },
]

const notifications = [
  {
    id: 1,
    title: "Nueva recomendación disponible",
    message: "Se ha generado una nueva recomendación personalizada para ti",
    time: "Hace 5 min",
    read: false,
    type: "recommendation",
  },
  {
    id: 2,
    title: "Recordatorio de evaluación",
    message: "Tu próxima evaluación está programada para mañana",
    time: "Hace 2 horas",
    read: false,
    type: "reminder",
  },
  {
    id: 3,
    title: "Mensaje de tu supervisor",
    message: "Dr. Mendoza ha enviado un mensaje sobre tu progreso",
    time: "Hace 1 día",
    read: true,
    type: "message",
  },
]

export default function StudentDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [unreadNotifications, setUnreadNotifications] = useState(notifications.filter((n) => !n.read).length)
  const [selectedRecommendation, setSelectedRecommendation] = useState(null)
  const [selectedEvaluation, setSelectedEvaluation] = useState(null)

  // Cargar preferencia de modo oscuro desde localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true"
    setDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const handleEvaluationClick = () => {
    router.push("/evaluation")
  }

  const handleLogout = () => {
    router.push("/login")
  }

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem("darkMode", newDarkMode.toString())
    document.documentElement.classList.toggle("dark", newDarkMode)
  }

  const handleViewRecommendationDetails = (recommendation) => {
    setSelectedRecommendation(recommendation)
  }

  const handleExportData = () => {
    // Simular exportación de datos
    const data = {
      evaluations: evaluationHistory,
      recommendations: recommendations,
      studentInfo: studentData,
      exportDate: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `bienestar-data-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    alert("📊 Datos exportados exitosamente")
  }

  const handleViewEvaluationDetails = (evaluation) => {
    setSelectedEvaluation(evaluation)
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${darkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-blue-50 via-purple-50 to-green-50"} relative overflow-hidden`}
    >
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Modal para detalles de recomendación */}
      {selectedRecommendation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className={`w-full max-w-2xl ${darkMode ? "bg-gray-800" : "bg-white"} shadow-2xl`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <selectedRecommendation.icon className="h-6 w-6 text-blue-600" />
                  <span>{selectedRecommendation.title}</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedRecommendation(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-2 mb-4">
                <Badge
                  className={
                    selectedRecommendation.type === "urgente"
                      ? "bg-gradient-to-r from-red-400 to-red-500 text-white"
                      : selectedRecommendation.type === "importante"
                        ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-white"
                        : "bg-gradient-to-r from-blue-400 to-blue-500 text-white"
                  }
                >
                  {selectedRecommendation.type === "urgente"
                    ? "🚨 Urgente"
                    : selectedRecommendation.type === "importante"
                      ? "⚡ Importante"
                      : "💡 Sugerencia"}
                </Badge>
                <Badge className="bg-gray-100 text-gray-700">{selectedRecommendation.category}</Badge>
              </div>

              <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} leading-relaxed`}>
                {selectedRecommendation.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className={`font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"} mb-2`}>
                      ⏱️ Tiempo estimado
                    </h4>
                    <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                      {selectedRecommendation.estimatedTime}
                    </p>
                  </div>

                  <div>
                    <h4 className={`font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"} mb-2`}>
                      📊 Dificultad
                    </h4>
                    <Badge
                      className={
                        selectedRecommendation.difficulty === "Fácil"
                          ? "bg-green-100 text-green-700"
                          : selectedRecommendation.difficulty === "Medio"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }
                    >
                      {selectedRecommendation.difficulty}
                    </Badge>
                  </div>
                </div>

                <div>
                  <h4 className={`font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"} mb-2`}>
                    ✨ Beneficios
                  </h4>
                  <ul className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} space-y-1`}>
                    {selectedRecommendation.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={`${darkMode ? "bg-blue-900/20" : "bg-blue-50"} p-4 rounded-xl`}>
                <h4 className={`font-semibold ${darkMode ? "text-blue-200" : "text-blue-800"} mb-2`}>
                  📋 Cómo implementarlo
                </h4>
                <p className={`text-sm ${darkMode ? "text-blue-300" : "text-blue-700"}`}>
                  {selectedRecommendation.instructions}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal para detalles de evaluación */}
      {selectedEvaluation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card
            className={`w-full max-w-3xl ${darkMode ? "bg-gray-800" : "bg-white"} shadow-2xl max-h-[90vh] overflow-y-auto`}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                  <span>Evaluación del {selectedEvaluation.date}</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedEvaluation(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600">{selectedEvaluation.score}%</div>
                  <div className="text-sm text-blue-700">Puntuación General</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                  <Badge
                    className={
                      selectedEvaluation.level === "Alto"
                        ? "bg-red-500"
                        : selectedEvaluation.level === "Medio"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                    }
                  >
                    {selectedEvaluation.level}
                  </Badge>
                  <div className="text-sm text-green-700 mt-2">Nivel de Riesgo</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className={`font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"}`}>
                  📊 Detalles por Área
                </h4>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">🧠 Estrés Académico</span>
                    <span className="font-bold">{selectedEvaluation.details.stressLevel}%</span>
                  </div>
                  <Progress value={selectedEvaluation.details.stressLevel} className="h-2" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">😊 Bienestar Emocional</span>
                    <span className="font-bold">{selectedEvaluation.details.emotionalWellbeing}%</span>
                  </div>
                  <Progress value={selectedEvaluation.details.emotionalWellbeing} className="h-2" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">⏰ Manejo del Tiempo</span>
                    <span className="font-bold">{selectedEvaluation.details.timeManagement}%</span>
                  </div>
                  <Progress value={selectedEvaluation.details.timeManagement} className="h-2" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">🤝 Apoyo Social</span>
                    <span className="font-bold">{selectedEvaluation.details.socialSupport}%</span>
                  </div>
                  <Progress value={selectedEvaluation.details.socialSupport} className="h-2" />
                </div>
              </div>

              {selectedEvaluation.details.notes && (
                <div className={`${darkMode ? "bg-gray-700" : "bg-gray-50"} p-4 rounded-xl`}>
                  <h4 className={`font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"} mb-2`}>📝 Notas</h4>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    {selectedEvaluation.details.notes}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Navbar del Dashboard */}
      <nav
        className={`${darkMode ? "bg-gray-800/90 border-gray-700/50" : "bg-white/90 border-gray-200/50"} backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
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
              <div className="hidden md:ml-8 md:flex md:space-x-8">
                <Link
                  href="/dashboard"
                  className="text-blue-600 border-b-2 border-blue-600 px-1 pt-1 pb-4 text-sm font-semibold flex items-center space-x-1"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span>Inicio</span>
                </Link>
                <Link
                  href="/evaluations"
                  className={`${darkMode ? "text-gray-300 hover:text-white" : "text-gray-500 hover:text-gray-700"} px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300`}
                >
                  📝 Evaluaciones
                </Link>
                <Link
                  href="/progress"
                  className={`${darkMode ? "text-gray-300 hover:text-white" : "text-gray-500 hover:text-gray-700"} px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300`}
                >
                  📊 Mi Progreso
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Toggle Dark Mode */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"} transition-colors`}
              >
                {darkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-blue-600" />}
              </Button>

              {/* Notificaciones */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"} transition-colors relative`}
                  >
                    <Bell className={`h-4 w-4 ${darkMode ? "text-gray-300" : "text-blue-600"}`} />
                    {unreadNotifications > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                        {unreadNotifications}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-80" align="end">
                  <DropdownMenuLabel className="flex items-center space-x-2">
                    <BellRing className="h-4 w-4" />
                    <span>Notificaciones</span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {notifications.map((notification) => (
                    <DropdownMenuItem key={notification.id} className="flex flex-col items-start p-4 cursor-pointer">
                      <div className="flex items-start space-x-3 w-full">
                        <div
                          className={`p-2 rounded-lg ${
                            notification.type === "recommendation"
                              ? "bg-purple-100"
                              : notification.type === "reminder"
                                ? "bg-yellow-100"
                                : "bg-blue-100"
                          }`}
                        >
                          {notification.type === "recommendation" ? (
                            <Lightbulb className="h-4 w-4 text-purple-600" />
                          ) : notification.type === "reminder" ? (
                            <Clock className="h-4 w-4 text-yellow-600" />
                          ) : (
                            <Mail className="h-4 w-4 text-blue-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                        </div>
                        {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      </div>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-center text-blue-600 font-medium">
                    Ver todas las notificaciones
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Perfil */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-green-50"} transition-colors`}
                  >
                    <User className={`h-4 w-4 ${darkMode ? "text-gray-300" : "text-green-600"}`} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel className="flex items-center space-x-2">
                    <UserCircle className="h-4 w-4" />
                    <span>{studentData.name}</span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/profile")}>
                    <User className="h-4 w-4 mr-2" />
                    Mi Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/settings")}>
                    <Settings className="h-4 w-4 mr-2" />
                    Configuración
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/chat")}>
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat con Supervisor
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Cerrar Sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header de bienvenida */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-2 rounded-xl">
                <Star className="h-6 w-6 text-white animate-spin" />
              </div>
              <h1
                className={`text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent ${darkMode ? "text-white" : ""}`}
              >
                ¡Hola, {studentData.name}! 👋
              </h1>
            </div>
            <Button
              onClick={() => router.push("/survey")}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              📝 Realizar Encuesta
            </Button>
          </div>
          <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            🌟 Aquí tienes un resumen de tu bienestar académico actual
          </p>
        </div>

        {/* Cards de resumen */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card
            className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-orange-50 to-red-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                🧠 Nivel de Estrés Actual
              </CardTitle>
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
                <Brain className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{studentData.currentStressLevel}%</div>
              <div className="flex items-center space-x-2 mt-2">
                <TrendingUp className="h-4 w-4 text-red-500" />
                <span className="text-xs text-red-600 font-medium">+7% desde la última semana</span>
              </div>
              <Progress value={studentData.currentStressLevel} className="mt-3 h-2" />
            </CardContent>
          </Card>

          <Card
            className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-green-50 to-emerald-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                ✅ Evaluaciones Completadas
              </CardTitle>
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                <CheckCircle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{studentData.totalEvaluations}</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>
                📊 Total este semestre
              </p>
            </CardContent>
          </Card>

          <Card
            className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-blue-50 to-cyan-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                📅 Próxima Evaluación
              </CardTitle>
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                <Calendar className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">22</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>🗓️ Enero 2024</p>
            </CardContent>
          </Card>

          <Card
            className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-yellow-50 to-amber-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                ⚠️ Nivel de Riesgo
              </CardTitle>
              <div className="bg-gradient-to-r from-yellow-500 to-amber-500 p-2 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-white animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <Badge className="bg-gradient-to-r from-yellow-400 to-amber-400 text-white font-semibold">
                {studentData.riskLevel.toUpperCase()}
              </Badge>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>
                🔍 Requiere atención
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Contenido principal con tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList
            className={`grid w-full grid-cols-3 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0`}
          >
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              📊 Resumen
            </TabsTrigger>
            <TabsTrigger
              value="recommendations"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              💡 Sugerencias
            </TabsTrigger>
            <TabsTrigger
              value="support"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              🤝 Apoyo
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Gráfico de tendencia */}
              <Card
                className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300`}
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        📈 Historial de Evaluaciones
                      </span>
                    </div>
                    <Button onClick={handleExportData} size="sm" variant="outline" className="text-xs bg-transparent">
                      <Download className="h-3 w-3 mr-1" />
                      Exportar
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {evaluationHistory.slice(0, 3).map((evaluation, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-4 ${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-gray-50 to-blue-50"} rounded-xl hover:shadow-md transition-all duration-300 cursor-pointer`}
                        onClick={() => handleViewEvaluationDetails(evaluation)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"} font-medium`}>
                            📅 {evaluation.date}
                          </div>
                          {evaluation.trend === "up" ? (
                            <div className="bg-red-100 p-1 rounded-full">
                              <TrendingUp className="h-4 w-4 text-red-500" />
                            </div>
                          ) : (
                            <div className="bg-green-100 p-1 rounded-full">
                              <TrendingDown className="h-4 w-4 text-green-500" />
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge
                            className={
                              evaluation.level === "Alto"
                                ? "bg-gradient-to-r from-red-400 to-red-500 text-white"
                                : evaluation.level === "Medio"
                                  ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-white"
                                  : "bg-gradient-to-r from-green-400 to-green-500 text-white"
                            }
                          >
                            {evaluation.level}
                          </Badge>
                          <span className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-800"}`}>
                            {evaluation.score}%
                          </span>
                          <Eye className="h-4 w-4 text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-center">
                    <Button onClick={() => router.push("/evaluations")} variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      Ver Historial Completo
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Estado actual detallado */}
              <Card
                className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300`}
              >
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                      🎯 Estado Actual de Bienestar
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div
                      className={`p-4 ${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-orange-50 to-red-50"} rounded-xl`}
                    >
                      <div className="flex justify-between text-sm mb-2">
                        <span className={`font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                          🧠 Estrés Académico
                        </span>
                        <span className="font-bold text-orange-600">65%</span>
                      </div>
                      <Progress value={65} className="h-3" />
                    </div>
                    <div
                      className={`p-4 ${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-blue-50 to-cyan-50"} rounded-xl`}
                    >
                      <div className="flex justify-between text-sm mb-2">
                        <span className={`font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                          😊 Bienestar Emocional
                        </span>
                        <span className="font-bold text-blue-600">45%</span>
                      </div>
                      <Progress value={45} className="h-3" />
                    </div>
                    <div
                      className={`p-4 ${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-purple-50 to-pink-50"} rounded-xl`}
                    >
                      <div className="flex justify-between text-sm mb-2">
                        <span className={`font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                          ⏰ Manejo del Tiempo
                        </span>
                        <span className="font-bold text-purple-600">30%</span>
                      </div>
                      <Progress value={30} className="h-3" />
                    </div>
                    <div
                      className={`p-4 ${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-green-50 to-emerald-50"} rounded-xl`}
                    >
                      <div className="flex justify-between text-sm mb-2">
                        <span className={`font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                          🤝 Apoyo Social
                        </span>
                        <span className="font-bold text-green-600">70%</span>
                      </div>
                      <Progress value={70} className="h-3" />
                    </div>
                  </div>

                  <div
                    className={`${darkMode ? "bg-gray-700/50 border-gray-600" : "bg-gradient-to-r from-orange-50 to-red-50 border-orange-200"} p-6 rounded-2xl border`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-white animate-pulse" />
                      </div>
                      <div>
                        <h4 className={`font-bold ${darkMode ? "text-orange-300" : "text-orange-900"} mb-2`}>
                          ⚠️ Atención Requerida
                        </h4>
                        <p className={`text-sm ${darkMode ? "text-orange-200" : "text-orange-700"} leading-relaxed`}>
                          Tu nivel de estrés ha aumentado significativamente. Te recomendamos hablar con tu supervisor
                          asignado lo antes posible.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-6">
            <div className="grid gap-6">
              <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
                <CardHeader
                  className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-purple-50 to-pink-50"} rounded-t-lg`}
                >
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                      <Lightbulb className="h-5 w-5 text-white animate-pulse" />
                    </div>
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      💡 Sugerencias de Bienestar
                    </span>
                  </CardTitle>
                  <CardDescription className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    🎯 Consejos personalizados para mejorar tu bienestar académico
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {recommendations.map((rec) => (
                      <div
                        key={rec.id}
                        className={`flex items-start space-x-4 p-6 border-0 ${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-gray-50 to-purple-50"} rounded-2xl hover:shadow-lg transition-all duration-300 hover:scale-105`}
                      >
                        <div
                          className={`p-3 rounded-2xl ${
                            rec.type === "urgente"
                              ? "bg-gradient-to-r from-red-400 to-red-500"
                              : rec.type === "importante"
                                ? "bg-gradient-to-r from-yellow-400 to-orange-400"
                                : "bg-gradient-to-r from-blue-400 to-blue-500"
                          }`}
                        >
                          <rec.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className={`font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>{rec.title}</h4>
                            <div className="flex items-center space-x-2">
                              <Badge
                                className={
                                  rec.type === "urgente"
                                    ? "bg-gradient-to-r from-red-400 to-red-500 text-white animate-pulse"
                                    : rec.type === "importante"
                                      ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-white"
                                      : "bg-gradient-to-r from-blue-400 to-blue-500 text-white"
                                }
                              >
                                {rec.type === "urgente"
                                  ? "🚨 Urgente"
                                  : rec.type === "importante"
                                    ? "⚡ Importante"
                                    : "💡 Sugerencia"}
                              </Badge>
                            </div>
                          </div>
                          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} mb-4 leading-relaxed`}>
                            {rec.description}
                          </p>
                          <div className="flex justify-end">
                            <Button
                              onClick={() => handleViewRecommendationDetails(rec)}
                              size="sm"
                              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 hover:scale-105 transition-all duration-300"
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              Ver Detalles
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="support" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
                <CardHeader
                  className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-green-50 to-blue-50"} rounded-t-lg`}
                >
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg">
                      <MessageCircle className="h-5 w-5 text-white" />
                    </div>
                    <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                      💬 Chat con Supervisor
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl flex items-center justify-center">
                        <User className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-800"}`}>
                          Dr. Carlos Mendoza
                        </h3>
                        <p className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>Psicólogo Educativo</p>
                        <Badge className="bg-gradient-to-r from-green-400 to-green-500 text-white mt-2">
                          🟢 En línea
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} leading-relaxed mt-4 mb-6`}>
                    Tu supervisor está disponible para ayudarte con cualquier inquietud sobre tu bienestar académico.
                  </p>
                  <Button
                    onClick={() => router.push("/chat")}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />💬 Iniciar Chat
                  </Button>
                </CardContent>
              </Card>

              <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
                <CardHeader
                  className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-purple-50 to-pink-50"} rounded-t-lg`}
                >
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                      <Calendar className="h-5 w-5 text-white" />
                    </div>
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      📅 Solicitar Cita
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center">
                        <Calendar className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-800"}`}>
                          Sesión Personalizada
                        </h3>
                        <p className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>Presencial o Virtual</p>
                      </div>
                    </div>
                  </div>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} leading-relaxed mt-4 mb-6`}>
                    Programa una sesión individual con tu supervisor para recibir apoyo personalizado.
                  </p>
                  <Button
                    onClick={() => router.push("/appointment")}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <Calendar className="h-4 w-4 mr-2" />📅 Agendar Cita
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Próxima evaluación */}
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
              <CardHeader
                className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-blue-50 to-cyan-50"} rounded-t-lg`}
              >
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    📝 Próxima Evaluación
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center">
                      <CheckCircle className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-800"}`}>
                        Evaluación de Bienestar Semanal
                      </h3>
                      <p className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                        📅 Programada para: 22 de Enero, 2024
                      </p>
                      <Badge className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white mt-2">⏰ En 2 días</Badge>
                    </div>
                  </div>
                  <Button
                    onClick={handleEvaluationClick}
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />📝 Realizar Ahora
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  )
}
