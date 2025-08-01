"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
  Users,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  MessageCircle,
  Search,
  Filter,
  Bell,
  User,
  LogOut,
  BarChart3,
  Clock,
  Shield,
  Sparkles,
  CheckCircle,
  Settings,
  UserCircle,
  Eye,
  Moon,
  Sun,
  BookOpen,
} from "lucide-react"
import Link from "next/link"

// Datos de ejemplo para el supervisor
const supervisorData = {
  name: "Dr. Carlos Mendoza",
  role: "Psicólogo Educativo",
  assignedStudents: 24,
  activeAlerts: 5,
  totalEvaluations: 156,
  averageResponseTime: "2.3 horas",
}

const studentsData = [
  {
    id: 1,
    name: "María González",
    email: "maria.gonzalez@upn.edu.pe",
    program: "Ingeniería de Sistemas",
    semester: 8,
    currentStressLevel: 75,
    riskLevel: "alto",
    lastEvaluation: "2024-01-15",
    trend: "increasing",
    status: "online",
    unreadMessages: 3,
  },
  {
    id: 2,
    name: "Carlos Ruiz",
    email: "carlos.ruiz@upn.edu.pe",
    program: "Administración",
    semester: 6,
    currentStressLevel: 45,
    riskLevel: "medio",
    lastEvaluation: "2024-01-14",
    trend: "stable",
    status: "offline",
    unreadMessages: 0,
  },
  {
    id: 3,
    name: "Ana Pérez",
    email: "ana.perez@upn.edu.pe",
    program: "Psicología",
    semester: 4,
    currentStressLevel: 85,
    riskLevel: "alto",
    lastEvaluation: "2024-01-16",
    trend: "increasing",
    status: "online",
    unreadMessages: 1,
  },
  {
    id: 4,
    name: "Luis Torres",
    email: "luis.torres@upn.edu.pe",
    program: "Medicina",
    semester: 10,
    currentStressLevel: 30,
    riskLevel: "bajo",
    lastEvaluation: "2024-01-13",
    trend: "decreasing",
    status: "away",
    unreadMessages: 0,
  },
  {
    id: 5,
    name: "Sofia Vargas",
    email: "sofia.vargas@upn.edu.pe",
    program: "Derecho",
    semester: 7,
    currentStressLevel: 60,
    riskLevel: "medio",
    lastEvaluation: "2024-01-15",
    trend: "stable",
    status: "online",
    unreadMessages: 2,
  },
]

const alertsData = [
  {
    id: 1,
    studentName: "María González",
    type: "stress_spike",
    message: "Incremento significativo en el nivel de estrés (75%)",
    time: "Hace 30 min",
    severity: "high",
  },
  {
    id: 2,
    studentName: "Ana Pérez",
    type: "missed_evaluation",
    message: "No ha completado la evaluación semanal",
    time: "Hace 2 horas",
    severity: "medium",
  },
  {
    id: 3,
    studentName: "Carlos Ruiz",
    type: "improvement",
    message: "Mejora notable en el bienestar general",
    time: "Hace 4 horas",
    severity: "low",
  },
]

export default function SupervisorDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRisk, setFilterRisk] = useState("todos")
  const [darkMode, setDarkMode] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<any>(null)
  const [selectedAlert, setSelectedAlert] = useState<any>(null)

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

  const handleViewStudentProfile = (student: any) => {
    // Mostrar modal con opciones de contacto
    const contactOptions = [
      { label: "💬 Chat Directo", action: () => router.push(`/chat?student=${student.id}`) },
      { label: "📧 Enviar Email", action: () => window.open(`mailto:${student.email}?subject=Contacto desde BienEstar`, '_blank') },
      { label: "📞 Llamar", action: () => window.open(`tel:${student.phone || '+51 300 123 4567'}`, '_blank') },
      { label: "📅 Programar Cita", action: () => router.push(`/appointment?student=${student.id}`) },
    ]

    const selectedOption = prompt(
      `👤 Perfil de ${student.name}\n\n` +
      `Programa: ${student.program}\n` +
      `Semestre: ${student.semester}\n` +
      `Email: ${student.email}\n` +
      `Nivel de estrés: ${student.currentStressLevel}%\n` +
      `Riesgo: ${student.riskLevel}\n\n` +
      `¿Cómo deseas contactar al estudiante?\n\n` +
      `1. Chat Directo\n` +
      `2. Enviar Email\n` +
      `3. Llamar\n` +
      `4. Programar Cita\n\n` +
      `Ingresa el número de la opción:`
    )

    const optionIndex = parseInt(selectedOption || "1") - 1
    if (optionIndex >= 0 && optionIndex < contactOptions.length) {
      contactOptions[optionIndex].action()
    }
  }

  const handleViewAlertDetails = (alert: any) => {
    setSelectedAlert(alert)
  }

  const handleMarkAlertAsRead = (alertId: any) => {
    // Simular marcar alerta como leída
    alert(`✅ Alerta ${alertId} marcada como leída`)
  }

  const handleLogout = () => {
    router.push("/login")
  }

  const handleViewEvaluations = (studentId: number) => {
    setSelectedStudent(null)
    router.push(`/evaluations?student=${studentId}`)
  }

  const handleViewProgramDetails = (program: string) => {
    alert(`📚 Detalles del programa: ${program}\n\n• Duración: 5 años\n• Créditos: 240\n• Modalidad: Presencial\n• Coordinador: Dr. Juan Pérez\n• Estado: Activo`)
  }

  const handleViewAnalyticsDetails = (type: string) => {
    let details = ""
    switch (type) {
      case "Mejora General en Bienestar":
        details = "Análisis detallado de las mejoras en el bienestar estudiantil, incluyendo métricas de progreso, factores de mejora y recomendaciones específicas."
        break
      case "Alto Nivel de Estrés":
        details = "Reporte completo de estudiantes con niveles críticos de estrés, incluyendo causas identificadas, intervenciones aplicadas y seguimiento requerido."
        break
      case "Participación Activa":
        details = "Estadísticas detalladas de participación en evaluaciones, tendencias temporales y estrategias para mejorar la engagement."
        break
      default:
        details = "Información detallada no disponible"
    }
    alert(`📊 Detalles de ${type}:\n\n${details}`)
  }

  const filteredStudents = studentsData.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.program.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterRisk === "todos" || student.riskLevel === filterRisk

    return matchesSearch && matchesFilter
  })

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "alto":
        return "bg-gradient-to-r from-red-500 to-red-600 text-white"
      case "medio":
        return "bg-gradient-to-r from-yellow-500 to-orange-500 text-white"
      case "bajo":
        return "bg-gradient-to-r from-green-500 to-green-600 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "away":
        return "bg-yellow-500"
      case "offline":
        return "bg-gray-400"
      default:
        return "bg-gray-400"
    }
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-green-50 via-blue-50 to-purple-50"} relative overflow-hidden`}>
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Navbar del Supervisor */}
      <nav className={`${darkMode ? "bg-gray-800/90 border-gray-700/50" : "bg-white/90 border-gray-200/50"} backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl blur-lg opacity-75"></div>
                  <div className="relative bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-2xl">
                    <Heart className="h-6 w-6 text-white animate-pulse" />
                  </div>
                  <Sparkles className="h-4 w-4 text-yellow-400 absolute -top-1 -right-1 animate-bounce" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  BienEstar
                </span>
              </Link>
              <div className="hidden md:ml-8 md:flex md:space-x-8">
                <Link
                  href="/supervisor"
                  className="text-green-600 border-b-2 border-green-600 px-1 pt-1 pb-4 text-sm font-semibold flex items-center space-x-1"
                >
                  <Shield className="h-4 w-4" />
                  <span>Panel Supervisor</span>
                </Link>
                <Link
                  href="/supervisor/reports"
                  className="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300 hidden"
                >
                  📊 Reportes
                </Link>
                <Link
                  href="/supervisor/analytics"
                  className="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300"
                >
                  📈 Análisis
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Toggle Dark Mode */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-green-50"} transition-colors`}
              >
                {darkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-green-600" />}
              </Button>
              {/* Notificaciones */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:bg-green-50 transition-colors relative">
                    <Bell className="h-4 w-4 text-green-600" />
                    {alertsData.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                        {alertsData.length}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-80" align="end">
                  <DropdownMenuLabel>🚨 Alertas Activas</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {alertsData.map((alert) => (
                    <DropdownMenuItem key={alert.id} className="flex flex-col items-start p-4 cursor-pointer">
                      <div className="flex items-start space-x-3 w-full">
                        <div
                          className={`p-2 rounded-lg ${
                            alert.severity === "high"
                              ? "bg-red-100"
                              : alert.severity === "medium"
                                ? "bg-yellow-100"
                                : "bg-green-100"
                          }`}
                        >
                          {alert.severity === "high" ? (
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                          ) : alert.severity === "medium" ? (
                            <Clock className="h-4 w-4 text-yellow-600" />
                          ) : (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{alert.studentName}</p>
                          <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{alert.time}</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Perfil */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:bg-blue-50 transition-colors">
                    <User className="h-4 w-4 text-blue-600" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel className="flex items-center space-x-2">
                    <UserCircle className="h-4 w-4" />
                    <span>{supervisorData.name}</span>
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
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-xl">
              <Shield className="h-6 w-6 text-white animate-pulse" />
            </div>
            <h1 className={`text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent ${darkMode ? "text-white" : ""}`}>
              Panel de Supervisor 👨‍⚕️
            </h1>
          </div>
          <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            🌟 Bienvenido, {supervisorData.name}. Aquí puedes monitorear el bienestar de tus estudiantes asignados.
          </p>
        </div>

        {/* Cards de resumen */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-green-50 to-emerald-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>👥 Estudiantes Asignados</CardTitle>
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                <Users className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${darkMode ? "text-green-400" : "text-green-600"}`}>{supervisorData.assignedStudents}</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>📊 Total bajo supervisión</p>
            </CardContent>
          </Card>

          <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-red-50 to-orange-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>🚨 Alertas Activas</CardTitle>
              <div className="bg-gradient-to-r from-red-500 to-orange-500 p-2 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-white animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${darkMode ? "text-red-400" : "text-red-600"}`}>{supervisorData.activeAlerts}</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>⚠️ Requieren atención</p>
            </CardContent>
          </Card>

          <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-blue-50 to-cyan-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>📝 Evaluaciones Revisadas</CardTitle>
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                <BarChart3 className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${darkMode ? "text-blue-400" : "text-blue-600"}`}>{supervisorData.totalEvaluations}</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>📈 Este semestre</p>
            </CardContent>
          </Card>

          <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-purple-50 to-pink-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>⏱️ Tiempo de Respuesta</CardTitle>
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                <Clock className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${darkMode ? "text-purple-400" : "text-purple-600"}`}>{supervisorData.averageResponseTime}</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>📊 Promedio</p>
            </CardContent>
          </Card>
        </div>

        {/* Contenido principal */}
        <Tabs defaultValue="students" className="space-y-6">
          <TabsList className={`grid w-full grid-cols-2 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0`}>
            <TabsTrigger
              value="students"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              👥 Estudiantes
            </TabsTrigger>
            <TabsTrigger
              value="alerts"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-red-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              🚨 Alertas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="space-y-6">
            {/* Filtros y búsqueda */}
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${darkMode ? "text-gray-500" : "text-gray-400"}`} />
                      <Input
                        placeholder="Buscar estudiantes por nombre, email o programa..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`pl-10 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "border-gray-200"} focus:border-green-500 rounded-xl`}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className={`border-2 ${darkMode ? "border-gray-600 hover:bg-gray-700 text-gray-300" : "border-gray-200 hover:bg-gray-50"} bg-transparent`}>
                          <Filter className="h-4 w-4 mr-2" />
                          Filtrar por Riesgo
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => setFilterRisk("todos")}>Todos los niveles</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterRisk("alto")}>🔴 Riesgo Alto</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterRisk("medio")}>🟡 Riesgo Medio</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterRisk("bajo")}>🟢 Riesgo Bajo</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lista de estudiantes */}
            <div className="grid gap-6">
              {filteredStudents.map((student) => (
                <Card
                  key={student.id}
                  className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                            {student.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div
                            className={`absolute -bottom-1 -right-1 w-5 h-5 ${getStatusColor(student.status)} rounded-full border-2 border-white`}
                          ></div>
                        </div>
                        <div>
                          <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>{student.name}</h3>
                          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                            {student.program} - Semestre {student.semester}
                          </p>
                          <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{student.email}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge className={getRiskColor(student.riskLevel)}>{student.riskLevel.toUpperCase()}</Badge>
                            <span className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Última evaluación: {student.lastEvaluation}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>{student.currentStressLevel}%</div>
                          <div className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Estrés</div>
                          <div className="flex items-center justify-center mt-1">
                            {student.trend === "increasing" ? (
                              <TrendingUp className="h-4 w-4 text-red-500" />
                            ) : student.trend === "decreasing" ? (
                              <TrendingDown className="h-4 w-4 text-green-500" />
                            ) : (
                              <div className="h-4 w-4 bg-yellow-500 rounded-full"></div>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col space-y-2">
                          <Button
                            size="sm"
                            onClick={() => router.push(`/chat?student=${student.id}`)}
                            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 relative"
                          >
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Chat
                            {student.unreadMessages > 0 && (
                              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {student.unreadMessages}
                              </span>
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-green-300 text-green-600 hover:bg-green-50 bg-transparent"
                            onClick={() => handleViewStudentProfile(student)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Ver Perfil
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 p-2 rounded-lg">
                    <AlertTriangle className="h-6 w-6 text-white animate-pulse" />
                  </div>
                  <span>🚨 Alertas Activas</span>
                </CardTitle>
                <CardDescription>Estudiantes que requieren atención inmediata</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {alertsData.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-6 rounded-2xl border-l-4 ${
                        alert.severity === "high"
                          ? "bg-red-50 border-red-500"
                          : alert.severity === "medium"
                            ? "bg-yellow-50 border-yellow-500"
                            : "bg-green-50 border-green-500"
                      } hover:shadow-lg transition-all duration-300`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <div
                            className={`p-3 rounded-xl ${
                              alert.severity === "high"
                                ? "bg-red-100"
                                : alert.severity === "medium"
                                  ? "bg-yellow-100"
                                  : "bg-green-100"
                            }`}
                          >
                            {alert.severity === "high" ? (
                              <AlertTriangle className="h-6 w-6 text-red-600" />
                            ) : alert.severity === "medium" ? (
                              <Clock className="h-6 w-6 text-yellow-600" />
                            ) : (
                              <CheckCircle className="h-6 w-6 text-green-600" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-gray-800">{alert.studentName}</h3>
                            <p className="text-gray-600 mt-1">{alert.message}</p>
                            <p className="text-sm text-gray-500 mt-2">{alert.time}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Contactar
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewAlertDetails(alert)}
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
          </TabsContent>


        </Tabs>
      </div>

      {/* Modal para detalles del estudiante */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className={`w-full max-w-2xl ${darkMode ? "bg-gray-800" : "bg-white"} shadow-2xl`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <User className="h-6 w-6 text-blue-600" />
                  <span>Perfil de {selectedStudent.name}</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedStudent(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">{selectedStudent.currentStressLevel}%</div>
                  <div className="text-sm text-blue-700">Nivel de Estrés</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                  <Badge className={getRiskColor(selectedStudent.riskLevel)}>
                    {selectedStudent.riskLevel.toUpperCase()}
                  </Badge>
                  <div className="text-sm text-green-700 mt-2">Nivel de Riesgo</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">📧 Información de Contacto</h4>
                  <p className="text-sm text-gray-600">{selectedStudent.email}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">🎓 Información Académica</h4>
                  <p className="text-sm text-gray-600">{selectedStudent.program} - Semestre {selectedStudent.semester}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">📊 Última Evaluación</h4>
                  <p className="text-sm text-gray-600">{selectedStudent.lastEvaluation}</p>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contactar
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleViewEvaluations(selectedStudent.id)}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Ver Evaluaciones
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal para detalles de alerta */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className={`w-full max-w-2xl ${darkMode ? "bg-gray-800" : "bg-white"} shadow-2xl`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                  <span>Detalles de Alerta</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedAlert(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className={`p-4 rounded-xl ${
                selectedAlert.severity === "high" 
                  ? "bg-red-50 border border-red-200" 
                  : selectedAlert.severity === "medium"
                    ? "bg-yellow-50 border border-yellow-200"
                    : "bg-green-50 border border-green-200"
              }`}>
                <h4 className="font-semibold mb-2">{selectedAlert.studentName}</h4>
                <p className="text-sm text-gray-600">{selectedAlert.message}</p>
                <p className="text-xs text-gray-500 mt-2">{selectedAlert.time}</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">📋 Acciones Recomendadas</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Contactar al estudiante lo antes posible</li>
                    <li>• Programar una sesión de seguimiento</li>
                    <li>• Revisar evaluaciones recientes</li>
                  </ul>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button 
                  className="flex-1 bg-gradient-to-r from-red-500 to-red-600"
                  onClick={() => handleMarkAlertAsRead(selectedAlert.id)}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Marcar como Leída
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contactar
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
