"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { RescheduleModal } from "@/components/ui/reschedule-modal"
import {
  Heart,
  ArrowLeft,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Sparkles,
  Moon,
  Sun,
  User,
  Eye,
  MessageCircle,
  Filter,
  Target,
} from "lucide-react"
import Link from "next/link"

// Datos de ejemplo para evaluaciones
const evaluationsData = {
  student: {
    id: 1,
    name: "María González",
    email: "maria.gonzalez@upn.edu.pe",
    program: "Ingeniería de Sistemas",
    semester: 8,
    currentStressLevel: 75,
    riskLevel: "alto",
  },
  evaluations: [
    {
      id: 1,
      date: "2024-01-15",
      type: "Bienestar",
      stressLevel: 75,
      wellnessScore: 65,
      mood: "Estresada",
      sleepQuality: 6,
      academicPressure: 8,
      socialSupport: 7,
      status: "completed",
      notes: "Incremento significativo en el nivel de estrés académico",
    },
    {
      id: 2,
      date: "2024-01-08",
      type: "Estrés",
      stressLevel: 68,
      wellnessScore: 72,
      mood: "Ansiosa",
      sleepQuality: 7,
      academicPressure: 7,
      socialSupport: 8,
      status: "completed",
      notes: "Mejora en el bienestar general, pero aún presenta ansiedad",
    },
    {
      id: 3,
      date: "2024-01-01",
      type: "Ansiedad",
      stressLevel: 72,
      wellnessScore: 70,
      mood: "Estable",
      sleepQuality: 8,
      academicPressure: 6,
      socialSupport: 8,
      status: "completed",
      notes: "Estado emocional estable, buen apoyo social",
    },
    {
      id: 4,
      date: "2024-12-25",
      type: "Depresión",
      stressLevel: 65,
      wellnessScore: 75,
      mood: "Relajada",
      sleepQuality: 9,
      academicPressure: 5,
      socialSupport: 9,
      status: "completed",
      notes: "Período de vacaciones, bienestar mejorado",
    },
  ],
  upcoming: [
    {
      id: 5,
      date: "2024-01-22",
      type: "Bienestar",
      status: "pending",
    },
    {
      id: 6,
      date: "2024-01-29",
      type: "Estrés",
      status: "pending",
    },
  ],
}

export default function EvaluationsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const studentId = searchParams.get("student")
  const [darkMode, setDarkMode] = useState(false)
  const [selectedEvaluation, setSelectedEvaluation] = useState<any>(null)
  const [showReminderModal, setShowReminderModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [selectedUpcomingEvaluation, setSelectedUpcomingEvaluation] = useState<any>(null)

  // Cargar preferencia de modo oscuro desde localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true"
    setDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem("darkMode", newDarkMode.toString())
    document.documentElement.classList.toggle("dark", newDarkMode)
  }

  const getStressColor = (level: number) => {
    if (level >= 80) return "bg-red-500"
    if (level >= 60) return "bg-orange-500"
    if (level >= 40) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getWellnessColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    if (score >= 40) return "text-orange-600"
    return "text-red-600"
  }

  const getMoodIcon = (mood: string) => {
    switch (mood.toLowerCase()) {
      case "estresada":
      case "ansiosa":
        return "😰"
      case "estable":
        return "😐"
      case "relajada":
        return "😌"
      default:
        return "😊"
    }
  }

  const handleViewEvaluationDetails = (evaluation: any) => {
    setSelectedEvaluation(evaluation)
  }

  const [showRescheduleModal, setShowRescheduleModal] = useState(false)
  const [selectedEvaluationForReschedule, setSelectedEvaluationForReschedule] = useState<any>(null)

  const handleRescheduleEvaluation = (evaluation: any) => {
    setSelectedEvaluationForReschedule(evaluation)
    setShowRescheduleModal(true)
  }

  const handleConfirmReschedule = async (newDate: string, reason?: string) => {
    alert(`✅ Evaluación ${selectedEvaluationForReschedule?.type} reprogramada para el ${newDate}${reason ? `\nMotivo: ${reason}` : ''}`)
  }

  const handleViewUpcomingEvaluationDetails = (evaluation: any) => {
    setSelectedUpcomingEvaluation(evaluation)
  }

  const handleSendReminder = (evaluation: any) => {
    setSelectedUpcomingEvaluation(evaluation)
    setShowReminderModal(true)
  }

  const handleConfirmReminder = () => {
    alert(`✅ Recordatorio enviado para la evaluación ${selectedUpcomingEvaluation?.type}`)
    setShowReminderModal(false)
    setSelectedUpcomingEvaluation(null)
  }

  const handleScheduleEvaluation = () => {
    setShowScheduleModal(true)
  }

  const handleConfirmSchedule = () => {
    alert("✅ Evaluación programada exitosamente")
    setShowScheduleModal(false)
  }

  const handleStartEvaluation = (evaluation: any) => {
    // Simular inicio de evaluación
    alert(`🚀 Iniciando evaluación de ${evaluation.type}...\n\nSerás redirigido al formulario de evaluación.`)
    
    // Aquí se podría redirigir a la página de evaluación específica
    // router.push(`/evaluation/${evaluation.id}`)
    
    // Por ahora, simulamos completar la evaluación
    setTimeout(() => {
      alert(`✅ Evaluación de ${evaluation.type} completada exitosamente!\n\nTus respuestas han sido guardadas y serán revisadas por tu supervisor.`)
    }, 2000)
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-blue-50 via-purple-50 to-green-50"} relative overflow-hidden`}>
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <div className={`${darkMode ? "bg-gray-800/90 border-gray-700/50" : "bg-white/90 border-gray-200/50"} backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg transition-all duration-300`}>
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
              📊 Evaluaciones
            </h1>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"} transition-colors`}
              >
                {darkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-blue-600" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header del estudiante */}
        <div className="mb-8 animate-fade-in">
          <Card className="border-0 bg-white/90 backdrop-blur-lg shadow-2xl hover:shadow-3xl transition-all duration-500">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-green-400 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-xl">
                    {evaluationsData.student.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-red-500 w-6 h-6 rounded-full border-4 border-white animate-pulse"></div>
                </div>

                {/* Información básica */}
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{evaluationsData.student.name}</h1>
                  <p className="text-lg text-gray-600 mb-4">{evaluationsData.student.program}</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-4">
                    <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                      Semestre {evaluationsData.student.semester}
                    </Badge>
                    <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white">
                      {evaluationsData.student.currentStressLevel}% Estrés
                    </Badge>
                    <Badge className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                      {evaluationsData.evaluations.length} Evaluaciones
                    </Badge>
                  </div>
                  <div className={`flex items-center justify-center md:justify-start space-x-6 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Última evaluación: {evaluationsData.evaluations[0]?.date}</span>
                    </div>
                  </div>
                </div>

                {/* Estadísticas rápidas */}
                <div className="grid grid-cols-2 gap-4">
                  <div className={`text-center p-4 ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-red-50 to-red-100"} rounded-2xl`}>
                    <div className={`text-2xl font-bold ${darkMode ? "text-red-400" : "text-red-600"}`}>{evaluationsData.student.currentStressLevel}%</div>
                    <div className={`text-xs ${darkMode ? "text-gray-300" : "text-gray-600"}`}>Nivel de Estrés</div>
                  </div>
                  <div className={`text-center p-4 ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-green-50 to-green-100"} rounded-2xl`}>
                    <div className={`text-2xl font-bold ${darkMode ? "text-green-400" : "text-green-600"}`}>72%</div>
                    <div className={`text-xs ${darkMode ? "text-gray-300" : "text-gray-600"}`}>Bienestar Promedio</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Botón Programar Evaluación */}
        <div className="mb-6 flex justify-end">
          <Button
            onClick={handleScheduleEvaluation}
            className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Calendar className="h-5 w-5 mr-2" />
            📝 Programar Evaluación
          </Button>
        </div>

        {/* Contenido principal */}
        <Tabs defaultValue="completed" className="space-y-6">
          <TabsList className={`grid w-full grid-cols-2 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0`}>
            <TabsTrigger
              value="completed"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              ✅ Completadas
            </TabsTrigger>
            <TabsTrigger
              value="upcoming"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              📅 Próximas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="completed" className="space-y-6">
            <div className="grid gap-6">
              {evaluationsData.evaluations.map((evaluation) => (
                <Card
                  key={evaluation.id}
                  className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-2`}>
                          Evaluación {evaluation.type} - {evaluation.date}
                        </h3>
                        <div className={`flex items-center space-x-4 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                          <span className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>Completada</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            {getMoodIcon(evaluation.mood)}
                            <span>{evaluation.mood}</span>
                          </span>
                        </div>
                      </div>
                      <Badge className="bg-green-500 text-white">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Completada
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className={`p-4 ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-red-50 to-red-100"} rounded-xl`}>
                        <div className="flex items-center space-x-2 mb-2">
                          <div className={`w-3 h-3 ${getStressColor(evaluation.stressLevel)} rounded-full`}></div>
                          <span className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>Estrés</span>
                        </div>
                        <div className={`text-2xl font-bold ${darkMode ? "text-red-400" : "text-red-600"}`}>{evaluation.stressLevel}%</div>
                      </div>

                      <div className={`p-4 ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-green-50 to-green-100"} rounded-xl`}>
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>Bienestar</span>
                        </div>
                        <div className={`text-2xl font-bold ${getWellnessColor(evaluation.wellnessScore)}`}>
                          {evaluation.wellnessScore}%
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span className="font-semibold text-gray-800">Sueño</span>
                        </div>
                        <div className="text-2xl font-bold text-blue-600">{evaluation.sleepQuality}/10</div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                          <span className="font-semibold text-gray-800">Apoyo Social</span>
                        </div>
                        <div className="text-2xl font-bold text-purple-600">{evaluation.socialSupport}/10</div>
                      </div>
                    </div>

                    {evaluation.notes && (
                      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
                        <h4 className="font-semibold text-gray-800 mb-2">📝 Notas del Supervisor</h4>
                        <p className="text-gray-600">{evaluation.notes}</p>
                      </div>
                    )}

                    <div className="flex space-x-3 mt-4">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleViewEvaluationDetails(evaluation)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalles
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600"
                        onClick={() => router.push(`/chat?student=${evaluation.id}`)}
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Contactar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid gap-6">
              {evaluationsData.upcoming.map((evaluation) => (
                <Card
                  key={evaluation.id}
                  className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-2`}>
                          Evaluación {evaluation.type} - {evaluation.date}
                        </h3>
                        <div className={`flex items-center space-x-4 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                          <span className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>Programada</span>
                          </span>
                        </div>
                      </div>
                      <Badge className="bg-blue-500 text-white">
                        <Clock className="h-4 w-4 mr-1" />
                        Pendiente
                      </Badge>
                    </div>

                    <div className={`p-4 ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-blue-50 to-blue-100"} rounded-xl`}>
                      <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                        Esta evaluación está programada para el {evaluation.date}. 
                        Se enviará un recordatorio automático al estudiante.
                      </p>
                    </div>

                    <div className="flex space-x-3 mt-4">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleViewUpcomingEvaluationDetails(evaluation)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalles
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                        onClick={() => handleStartEvaluation(evaluation)}
                      >
                        <Target className="h-4 w-4 mr-2" />
                        Realizar Ahora
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleRescheduleEvaluation(evaluation)}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Reprogramar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modal para detalles de evaluación completada */}
      {selectedEvaluation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <span>📊 Detalles de Evaluación</span>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">📅 Fecha</span>
                    <span className="font-bold">{selectedEvaluation.date}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">📝 Tipo</span>
                    <span className="font-bold">{selectedEvaluation.type}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">😊 Estado de Ánimo</span>
                    <span className="font-bold">{selectedEvaluation.mood}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-xl">
                    <div className="text-3xl font-bold text-red-600">{selectedEvaluation.stressLevel}%</div>
                    <div className="text-sm text-gray-600">Nivel de Estrés</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                    <div className={`text-3xl font-bold ${getWellnessColor(selectedEvaluation.wellnessScore)}`}>
                      {selectedEvaluation.wellnessScore}%
                    </div>
                    <div className="text-sm text-gray-600">Puntuación de Bienestar</div>
                  </div>
                </div>
              </div>
              
              {selectedEvaluation.notes && (
                <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
                  <h4 className="font-semibold text-gray-800 mb-2">📝 Notas del Supervisor</h4>
                  <p className="text-gray-600">{selectedEvaluation.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal para detalles de evaluación próxima */}
      {selectedUpcomingEvaluation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <Calendar className="h-6 w-6 text-blue-600" />
                  <span>📅 Detalles de Evaluación Próxima</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedUpcomingEvaluation(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">📅 Fecha Programada</span>
                    <span className="font-bold">{selectedUpcomingEvaluation.date}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">📝 Tipo</span>
                    <span className="font-bold">{selectedUpcomingEvaluation.type}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">⏰ Estado</span>
                    <span className="font-bold text-blue-600">Pendiente</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600">📋</div>
                    <div className="text-sm text-gray-600">Evaluación Programada</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                    <div className="text-3xl font-bold text-green-600">✅</div>
                    <div className="text-sm text-gray-600">Lista para Realizar</div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                <h4 className="font-semibold text-gray-800 mb-2">📝 Descripción</h4>
                <p className="text-gray-600">
                  Esta evaluación está programada para el {selectedUpcomingEvaluation.date}. 
                  Se enviará un recordatorio automático al estudiante antes de la fecha programada.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal para reprogramar evaluación */}
      <RescheduleModal
        isOpen={showRescheduleModal}
        onClose={() => {
          setShowRescheduleModal(false)
          setSelectedEvaluationForReschedule(null)
        }}
        evaluation={selectedEvaluationForReschedule}
        onConfirm={handleConfirmReschedule}
      />

      {/* Modal para programar evaluación */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <Calendar className="h-6 w-6 text-blue-600" />
                  <span>📝 Programar Nueva Evaluación</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowScheduleModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="evalType" className="font-medium">📝 Tipo de Evaluación</Label>
                    <select
                      id="evalType"
                      className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    >
                      <option value="bienestar">Evaluación de Bienestar</option>
                      <option value="estres">Evaluación de Estrés</option>
                      <option value="ansiedad">Evaluación de Ansiedad</option>
                      <option value="depresion">Evaluación de Depresión</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="evalDate" className="font-medium">📅 Fecha</Label>
                    <Input
                      id="evalDate"
                      type="date"
                      className="h-12 border-2 border-gray-200 focus:border-blue-500 transition-colors rounded-xl"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="evalDuration" className="font-medium">⏱️ Duración Estimada</Label>
                    <select
                      id="evalDuration"
                      className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    >
                      <option value="15">15 minutos</option>
                      <option value="30">30 minutos</option>
                      <option value="45">45 minutos</option>
                      <option value="60">1 hora</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="evalPriority" className="font-medium">🎯 Prioridad</Label>
                    <select
                      id="evalPriority"
                      className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    >
                      <option value="baja">Baja</option>
                      <option value="media">Media</option>
                      <option value="alta">Alta</option>
                      <option value="urgente">Urgente</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="evalNotes" className="font-medium">📝 Notas Adicionales</Label>
                <textarea
                  id="evalNotes"
                  rows={3}
                  placeholder="Agregar notas o instrucciones especiales..."
                  className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors resize-none"
                />
              </div>
              
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowScheduleModal(false)}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-blue-500 to-green-500"
                  onClick={handleConfirmSchedule}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Programar Evaluación
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  )
}
