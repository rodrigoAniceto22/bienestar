"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
  ArrowLeft,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Calendar,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Sparkles,
  Moon,
  Sun,
  Shield,
  Activity,
  Target,
  Zap,
  Eye,
  Brain,
  Smile,
  Frown,
  Bell,
  User,
  LogOut,
  Settings,
  UserCircle,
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

const alertsData = [
  {
    id: 1,
    studentName: "María González",
    message: "Nivel de estrés crítico detectado",
    severity: "high",
    time: "Hace 2 horas",
  },
  {
    id: 2,
    studentName: "Carlos Ruiz",
    message: "Evaluación pendiente de revisión",
    severity: "medium",
    time: "Hace 4 horas",
  },
  {
    id: 3,
    studentName: "Ana Pérez",
    message: "Mejora significativa en bienestar",
    severity: "low",
    time: "Hace 6 horas",
  },
]

// Datos de ejemplo para análisis
const analyticsData = {
  overview: {
    totalStudents: 24,
    activeAlerts: 5,
    averageWellnessScore: 72,
    improvementRate: 15,
    responseTime: "2.3 horas",
    satisfactionRate: 89,
  },
  trends: {
    weekly: [
      { week: "Semana 1", wellness: 65, stress: 35, participation: 78 },
      { week: "Semana 2", wellness: 68, stress: 32, participation: 82 },
      { week: "Semana 3", wellness: 72, stress: 28, participation: 85 },
      { week: "Semana 4", wellness: 75, stress: 25, participation: 89 },
    ],
    monthly: [
      { month: "Ene", wellness: 60, stress: 40, participation: 70 },
      { month: "Feb", wellness: 65, stress: 35, participation: 75 },
      { month: "Mar", wellness: 70, stress: 30, participation: 80 },
      { month: "Abr", wellness: 72, stress: 28, participation: 85 },
    ],
  },
  insights: [
    {
      id: 1,
      type: "positive",
      title: "Mejora General en Bienestar",
      description: "El 78% de los estudiantes muestran mejoras en su bienestar general",
      percentage: 78,
      icon: <TrendingUp className="h-5 w-5 text-green-600" />,
    },
    {
      id: 2,
      type: "warning",
      title: "Alto Nivel de Estrés",
      description: "5 estudiantes requieren atención inmediata por niveles críticos de estrés",
      percentage: 21,
      icon: <AlertTriangle className="h-5 w-5 text-red-600" />,
    },
    {
      id: 3,
      type: "info",
      title: "Participación Activa",
      description: "La tasa de participación en evaluaciones ha aumentado un 15%",
      percentage: 85,
      icon: <Users className="h-5 w-5 text-blue-600" />,
    },
  ],
  riskDistribution: {
    high: 5,
    medium: 8,
    low: 11,
  },
  programStats: [
    {
      program: "Ingeniería de Sistemas",
      students: 8,
      averageScore: 75,
      trend: "increasing",
    },
    {
      program: "Administración",
      students: 6,
      averageScore: 68,
      trend: "stable",
    },
    {
      program: "Psicología",
      students: 5,
      averageScore: 82,
      trend: "increasing",
    },
    {
      program: "Medicina",
      students: 5,
      averageScore: 70,
      trend: "decreasing",
    },
  ],
}

export default function AnalyticsPage() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [selectedAnalytics, setSelectedAnalytics] = useState<any>(null)
  const [selectedProgram, setSelectedProgram] = useState<any>(null)
  const [selectedPeriod, setSelectedPeriod] = useState("month")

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

  const handleLogout = () => {
    // Simular logout
    router.push("/")
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "increasing":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "decreasing":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <div className="h-4 w-4 bg-yellow-500 rounded-full"></div>
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "positive":
        return "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200"
      case "warning":
        return "bg-gradient-to-r from-red-50 to-orange-50 border-red-200"
      case "info":
        return "bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200"
      default:
        return "bg-gray-50 border-gray-200"
    }
  }

  const handleViewAnalyticsDetails = (type: string) => {
    let details = ""
    let icon = null
    let color = ""
    
    switch (type) {
      case "Mejora General en Bienestar":
        details = "Análisis detallado de las mejoras en el bienestar estudiantil, incluyendo métricas de progreso, factores de mejora y recomendaciones específicas."
        icon = <TrendingUp className="h-6 w-6 text-green-600" />
        color = "green"
        break
      case "Alto Nivel de Estrés":
        details = "Reporte completo de estudiantes con niveles críticos de estrés, incluyendo causas identificadas, intervenciones aplicadas y seguimiento requerido."
        icon = <AlertTriangle className="h-6 w-6 text-red-600" />
        color = "red"
        break
      case "Participación Activa":
        details = "Estadísticas detalladas de participación en evaluaciones, tendencias temporales y estrategias para mejorar la engagement."
        icon = <Users className="h-6 w-6 text-blue-600" />
        color = "blue"
        break
      default:
        details = "Información detallada no disponible"
        icon = <BarChart3 className="h-6 w-6 text-gray-600" />
        color = "gray"
    }
    
    setSelectedAnalytics({
      type,
      details,
      icon,
      color
    })
  }

  const handleViewProgramDetails = (program: string) => {
    const programData = analyticsData.programStats.find(p => p.program === program)
    setSelectedProgram({
      name: program,
      duration: "5 años",
      credits: 240,
      modality: "Presencial",
      coordinator: "Dr. Juan Pérez",
      status: "Activo",
      students: programData?.students || 0,
      averageScore: programData?.averageScore || 0,
      trend: programData?.trend || "stable"
    })
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-green-50 via-blue-50 to-purple-50"} relative overflow-hidden`}>
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Navbar */}
      <nav className={`${darkMode ? "bg-gray-800/90 border-gray-700/50" : "bg-white/90 border-gray-200/50"} backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="hover:bg-green-50 transition-colors mr-4"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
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
                  className="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300"
                >
                  <Shield className="h-4 w-4 inline mr-1" />
                  Panel Supervisor
                </Link>
                <Link
                  href="/supervisor/reports"
                  className="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300 hidden"
                >
                  📊 Reportes
                </Link>
                <Link
                  href="/supervisor/analytics"
                  className="text-green-600 border-b-2 border-green-600 px-1 pt-1 pb-4 text-sm font-semibold flex items-center space-x-1"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span>📈 Análisis</span>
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
              <BarChart3 className="h-6 w-6 text-white animate-pulse" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              📈 Análisis de Datos
            </h1>
          </div>
          <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            🔍 Análisis profundo y estadísticas del bienestar estudiantil
          </p>
        </div>

        {/* Cards de resumen */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-blue-50 to-cyan-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>📊 Puntuación Promedio</CardTitle>
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                <Target className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${darkMode ? "text-blue-400" : "text-blue-600"}`}>{analyticsData.overview.averageWellnessScore}%</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>📈 Bienestar general</p>
            </CardContent>
          </Card>

          <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-green-50 to-emerald-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>📈 Tasa de Mejora</CardTitle>
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${darkMode ? "text-green-400" : "text-green-600"}`}>+{analyticsData.overview.improvementRate}%</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>📊 Este período</p>
            </CardContent>
          </Card>

          <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-purple-50 to-pink-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-700"}`}>😊 Satisfacción</CardTitle>
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                <Smile className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${darkMode ? "text-purple-400" : "text-purple-600"}`}>{analyticsData.overview.satisfactionRate}%</div>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"} mt-2 font-medium`}>📊 Estudiantes satisfechos</p>
            </CardContent>
          </Card>
        </div>

        {/* Contenido principal */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className={`grid w-full grid-cols-4 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0`}>
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              📊 Resumen
            </TabsTrigger>
            <TabsTrigger
              value="trends"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              📈 Tendencias
            </TabsTrigger>
            <TabsTrigger
              value="insights"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              💡 Perspectivas
            </TabsTrigger>
            <TabsTrigger
              value="programs"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              🎓 Programas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <span>👥 Distribución de Riesgo</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                        <span className="font-medium">Riesgo Alto</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-600">{analyticsData.riskDistribution.high}</div>
                        <div className="text-sm text-gray-600">{Math.round((analyticsData.riskDistribution.high / analyticsData.overview.totalStudents) * 100)}%</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                        <span className="font-medium">Riesgo Medio</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-yellow-600">{analyticsData.riskDistribution.medium}</div>
                        <div className="text-sm text-gray-600">{Math.round((analyticsData.riskDistribution.medium / analyticsData.overview.totalStudents) * 100)}%</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <span className="font-medium">Riesgo Bajo</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">{analyticsData.riskDistribution.low}</div>
                        <div className="text-sm text-gray-600">{Math.round((analyticsData.riskDistribution.low / analyticsData.overview.totalStudents) * 100)}%</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                      <Activity className="h-6 w-6 text-white" />
                    </div>
                    <span>⚡ Métricas de Rendimiento</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                      <div className="text-3xl font-bold text-blue-600">{analyticsData.overview.totalStudents}</div>
                      <div className="text-sm text-gray-600">Total Estudiantes</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-xl">
                      <div className="text-3xl font-bold text-red-600">{analyticsData.overview.activeAlerts}</div>
                      <div className="text-sm text-gray-600">Alertas Activas</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl">
                      <div className="text-3xl font-bold text-purple-600">{analyticsData.overview.responseTime}</div>
                      <div className="text-sm text-gray-600">Tiempo de Respuesta</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <span>📈 Tendencias Temporales</span>
                </CardTitle>
                <CardDescription>Evolución del bienestar estudiantil a lo largo del tiempo</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex justify-end mb-4">
                  <div className="flex space-x-2">
                    <Button
                      variant={selectedPeriod === "week" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedPeriod("week")}
                      className={selectedPeriod === "week" ? "bg-green-500" : ""}
                    >
                      Semanal
                    </Button>
                    <Button
                      variant={selectedPeriod === "month" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedPeriod("month")}
                      className={selectedPeriod === "month" ? "bg-green-500" : ""}
                    >
                      Mensual
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {selectedPeriod === "week" 
                    ? analyticsData.trends.weekly.map((week, index) => (
                        <div key={index} className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-800">{week.week}</h4>
                            <Badge className="bg-green-500 text-white">+{week.wellness - 65}%</Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Bienestar:</span>
                              <div className="font-bold text-green-600">{week.wellness}%</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Estrés:</span>
                              <div className="font-bold text-red-600">{week.stress}%</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Participación:</span>
                              <div className="font-bold text-blue-600">{week.participation}%</div>
                            </div>
                          </div>
                        </div>
                      ))
                    : analyticsData.trends.monthly.map((month, index) => (
                        <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-800">{month.month}</h4>
                            <Badge className="bg-blue-500 text-white">+{month.wellness - 60}%</Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Bienestar:</span>
                              <div className="font-bold text-green-600">{month.wellness}%</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Estrés:</span>
                              <div className="font-bold text-red-600">{month.stress}%</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Participación:</span>
                              <div className="font-bold text-blue-600">{month.participation}%</div>
                            </div>
                          </div>
                        </div>
                      ))
                  }
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {analyticsData.insights.map((insight) => (
                <Card key={insight.id} className="border-0 bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <CardHeader className={`${getInsightColor(insight.type)} rounded-t-lg`}>
                    <CardTitle className="flex items-center space-x-2">
                      <div className="p-2 rounded-lg bg-white/50">
                        {insight.icon}
                      </div>
                      <span>{insight.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-gray-600 mb-4">{insight.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-3xl font-bold text-gray-800">{insight.percentage}%</div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleViewAnalyticsDetails(insight.title)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalles
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="programs" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <span>🎓 Análisis por Programa</span>
                </CardTitle>
                <CardDescription>Estadísticas comparativas entre programas académicos</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {analyticsData.programStats.map((program, index) => (
                    <div key={index} className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-400 rounded-xl flex items-center justify-center text-white font-bold">
                            {program.program.split(" ").map(word => word[0]).join("")}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-gray-800">{program.program}</h3>
                            <p className="text-gray-600">{program.students} estudiantes</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-gray-800">{program.averageScore}%</div>
                            <div className="text-sm text-gray-600">Promedio</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {getTrendIcon(program.trend)}
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleViewProgramDetails(program.program)}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              Detalles
                            </Button>
                          </div>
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

      {/* Modal para detalles de análisis */}
      {selectedAnalytics && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  {selectedAnalytics.icon}
                  <span>📊 {selectedAnalytics.type}</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedAnalytics(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className={`p-4 rounded-xl ${
                selectedAnalytics.color === "green" ? "bg-green-50 border-green-200" :
                selectedAnalytics.color === "red" ? "bg-red-50 border-red-200" :
                selectedAnalytics.color === "blue" ? "bg-blue-50 border-blue-200" :
                "bg-gray-50 border-gray-200"
              } border`}>
                <p className="text-gray-700 leading-relaxed">
                  {selectedAnalytics.details}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">📈</div>
                  <div className="text-sm text-gray-600">Análisis Detallado</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">🎯</div>
                  <div className="text-sm text-gray-600">Recomendaciones</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal para detalles de programa */}
      {selectedProgram && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <Brain className="h-6 w-6 text-orange-600" />
                  <span>📚 {selectedProgram.name}</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedProgram(null)}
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
                    <span className="text-sm font-medium">📅 Duración</span>
                    <span className="font-bold">{selectedProgram.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">🎓 Créditos</span>
                    <span className="font-bold">{selectedProgram.credits}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">🏫 Modalidad</span>
                    <span className="font-bold">{selectedProgram.modality}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">👨‍🏫 Coordinador</span>
                    <span className="font-bold">{selectedProgram.coordinator}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl">
                    <div className="text-3xl font-bold text-orange-600">{selectedProgram.students}</div>
                    <div className="text-sm text-gray-600">Estudiantes Activos</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600">{selectedProgram.averageScore}%</div>
                    <div className="text-sm text-gray-600">Promedio de Bienestar</div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                <span className="font-medium">Estado del Programa</span>
                <Badge className="bg-gradient-to-r from-green-400 to-green-500 text-white">
                  {selectedProgram.status}
                </Badge>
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