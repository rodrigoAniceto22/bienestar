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
  ArrowLeft,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Calendar,
  Download,
  Filter,
  Search,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Sparkles,
  Moon,
  Sun,
  Shield,
  Eye,
} from "lucide-react"
import Link from "next/link"

// Datos de ejemplo para reportes
const reportsData = {
  summary: {
    totalStudents: 24,
    activeAlerts: 5,
    completedEvaluations: 156,
    averageResponseTime: "2.3 horas",
    improvementRate: 12,
  },
  studentReports: [
    {
      id: 1,
      studentName: "María González",
      program: "Ingeniería de Sistemas",
      semester: 8,
      evaluationsCompleted: 8,
      averageScore: 75,
      trend: "increasing",
      lastEvaluation: "2024-01-15",
      riskLevel: "alto",
      alerts: 2,
    },
    {
      id: 2,
      studentName: "Carlos Ruiz",
      program: "Administración",
      semester: 6,
      evaluationsCompleted: 6,
      averageScore: 65,
      trend: "stable",
      lastEvaluation: "2024-01-14",
      riskLevel: "medio",
      alerts: 0,
    },
    {
      id: 3,
      studentName: "Ana Pérez",
      program: "Psicología",
      semester: 4,
      evaluationsCompleted: 4,
      averageScore: 85,
      trend: "increasing",
      lastEvaluation: "2024-01-16",
      riskLevel: "alto",
      alerts: 1,
    },
  ],
  alertReports: [
    {
      id: 1,
      type: "stress_spike",
      count: 8,
      percentage: 33,
      trend: "increasing",
      description: "Incrementos significativos en niveles de estrés",
    },
    {
      id: 2,
      type: "missed_evaluation",
      count: 3,
      percentage: 12,
      trend: "decreasing",
      description: "Estudiantes que no completaron evaluaciones programadas",
    },
    {
      id: 3,
      type: "low_wellness",
      count: 5,
      percentage: 21,
      trend: "stable",
      description: "Niveles bajos de bienestar general",
    },
  ],
}

export default function ReportsPage() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("todos")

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

  const handleDownloadReport = (type: string) => {
    alert(`📥 Descargando reporte de ${type}...`)
  }

  const handleViewReportDetails = (reportType: string) => {
    let details = ""
    let icon = null
    let color = ""
    
    switch (reportType) {
      case "alertas":
        details = "Reporte detallado de todas las alertas activas, incluyendo estudiantes afectados, niveles de riesgo, intervenciones aplicadas y seguimiento requerido."
        icon = <AlertTriangle className="h-6 w-6 text-red-600" />
        color = "red"
        break
      case "evaluaciones":
        details = "Análisis completo de las evaluaciones realizadas, tendencias de bienestar, áreas de mejora y recomendaciones específicas por estudiante."
        icon = <BarChart3 className="h-6 w-6 text-blue-600" />
        color = "blue"
        break
      case "tendencias":
        details = "Reporte de tendencias temporales del bienestar estudiantil, patrones identificados, factores de influencia y proyecciones futuras."
        icon = <TrendingUp className="h-6 w-6 text-green-600" />
        color = "green"
        break
      default:
        details = "Información detallada no disponible"
        icon = <BarChart3 className="h-6 w-6 text-gray-600" />
        color = "gray"
    }
    
    alert(`📊 Detalles del reporte de ${reportType}:\n\n${details}`)
  }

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
                  className="text-green-600 border-b-2 border-green-600 px-1 pt-1 pb-4 text-sm font-semibold flex items-center space-x-1"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span>📊 Reportes</span>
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
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-green-50"} transition-colors`}
              >
                {darkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-green-600" />}
              </Button>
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
              📊 Reportes
            </h1>
          </div>
          <p className="text-lg text-gray-600">
            📋 Reportes detallados y análisis del bienestar estudiantil
          </p>
        </div>

        {/* Cards de resumen */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">👥 Total Estudiantes</CardTitle>
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                <Users className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{reportsData.summary.totalStudents}</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">📊 Registrados</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-red-50 to-orange-50 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">🚨 Alertas Activas</CardTitle>
              <div className="bg-gradient-to-r from-red-500 to-orange-500 p-2 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{reportsData.summary.activeAlerts}</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">⚠️ Requieren atención</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">✅ Evaluaciones</CardTitle>
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                <CheckCircle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{reportsData.summary.completedEvaluations}</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">📝 Completadas</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">📈 Mejora</CardTitle>
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">+{reportsData.summary.improvementRate}%</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">📊 Este período</p>
            </CardContent>
          </Card>
        </div>

        {/* Contenido principal */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              📊 Resumen
            </TabsTrigger>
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

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                      <BarChart3 className="h-6 w-6 text-white" />
                    </div>
                    <span>📊 Métricas Generales</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5 text-blue-600" />
                        <span className="font-medium">Total Estudiantes</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">{reportsData.summary.totalStudents}</div>
                        <div className="text-sm text-gray-600">Registrados</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                        <span className="font-medium">Alertas Activas</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-600">{reportsData.summary.activeAlerts}</div>
                        <div className="text-sm text-gray-600">Requieren atención</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-medium">Evaluaciones</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">{reportsData.summary.completedEvaluations}</div>
                        <div className="text-sm text-gray-600">Completadas</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <span>📈 Tendencias</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl">
                      <div className="text-3xl font-bold text-purple-600">+{reportsData.summary.improvementRate}%</div>
                      <div className="text-sm text-gray-600">Tasa de Mejora</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                      <div className="text-3xl font-bold text-blue-600">{reportsData.summary.averageResponseTime}</div>
                      <div className="text-sm text-gray-600">Tiempo de Respuesta</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                      <div className="text-3xl font-bold text-green-600">85%</div>
                      <div className="text-sm text-gray-600">Satisfacción</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <span>👥 Reporte de Estudiantes</span>
                </CardTitle>
                <CardDescription>Análisis detallado por estudiante</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {reportsData.studentReports.map((student) => (
                    <div key={student.id} className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-xl flex items-center justify-center text-white font-bold">
                            {student.studentName.split(" ").map(word => word[0]).join("")}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-gray-800">{student.studentName}</h3>
                            <p className="text-gray-600">{student.program} - Semestre {student.semester}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Badge className={getRiskColor(student.riskLevel)}>{student.riskLevel.toUpperCase()}</Badge>
                              <span className="text-sm text-gray-600">{student.alerts} alertas</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-gray-800">{student.averageScore}%</div>
                            <div className="text-sm text-gray-600">Promedio</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {getTrendIcon(student.trend)}
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleViewReportDetails("evaluaciones")}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              Ver Detalles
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

          <TabsContent value="alerts" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 p-2 rounded-lg">
                    <AlertTriangle className="h-6 w-6 text-white" />
                  </div>
                  <span>🚨 Reporte de Alertas</span>
                </CardTitle>
                <CardDescription>Análisis de alertas y situaciones críticas</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {reportsData.alertReports.map((alert) => (
                    <div key={alert.id} className="p-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-red-400 to-orange-400 rounded-xl flex items-center justify-center text-white">
                            <AlertTriangle className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-gray-800">{alert.description}</h3>
                            <p className="text-gray-600">{alert.count} estudiantes afectados</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Badge className="bg-red-500 text-white">{alert.percentage}%</Badge>
                              <span className="text-sm text-gray-600">del total</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-gray-800">{alert.count}</div>
                            <div className="text-sm text-gray-600">Casos</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {getTrendIcon(alert.trend)}
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleViewReportDetails("alertas")}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              Ver Detalles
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