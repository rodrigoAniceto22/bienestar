"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Heart,
  ArrowLeft,
  User,
  Bell,
  Palette,
  Shield,
  Save,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Sparkles,
  Moon,
  Sun,
  Mail,
  MessageCircle,
  Calendar,
  SettingsIcon,
  Users,
  GraduationCap,
  BookOpen,
  Clock,
  Target,
} from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [userRole, setUserRole] = useState("student") // "student" o "supervisor"
  
  // Configuración para estudiantes
  const [studentSettings, setStudentSettings] = useState({
    // Notificaciones específicas del estudiante
    evaluationReminders: true,
    supervisorMessages: true,
    weeklyReports: true,
    emailNotifications: false,
    appointmentReminders: true,

    // Apariencia
    darkMode: false,
    language: "es",

    // Perfil específico del estudiante
    name: "María González",
    email: "maria.gonzalez@upn.edu.pe",
    phone: "+51 300 123 4567",
    studentId: "2021-12345",
    program: "Ingeniería de Sistemas",
    semester: 8,
    supervisor: "Dr. Carlos Mendoza",
  })

  // Configuración para supervisores
  const [supervisorSettings, setSupervisorSettings] = useState({
    // Notificaciones específicas del supervisor
    alertNotifications: true,
    weeklyReports: true,
    emailNotifications: false,
    studentAlerts: true,
    evaluationReminders: true,

    // Apariencia
    darkMode: false,
    language: "es",

    // Perfil específico del supervisor
    name: "Dr. Carlos Mendoza",
    email: "carlos.mendoza@upn.edu.pe",
    phone: "+51 300 123 4567",
    role: "Psicólogo Educativo",
    department: "Bienestar Estudiantil",
    assignedStudents: 24,
    experience: "8 años",
  })

  const [isLoading, setIsLoading] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  // Cargar configuraciones desde localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true"
    const savedRole = localStorage.getItem("userRole") || "student"
    const savedSettings = localStorage.getItem("userSettings")

    setUserRole(savedRole)
    setDarkMode(savedDarkMode)

    if (savedSettings) {
      const parsedSettings = JSON.parse(savedSettings)
      if (savedRole === "student") {
        setStudentSettings({ ...studentSettings, ...parsedSettings, darkMode: savedDarkMode })
      } else {
        setSupervisorSettings({ ...supervisorSettings, ...parsedSettings, darkMode: savedDarkMode })
      }
    } else {
      if (savedRole === "student") {
        setStudentSettings({ ...studentSettings, darkMode: savedDarkMode })
      } else {
        setSupervisorSettings({ ...supervisorSettings, darkMode: savedDarkMode })
      }
    }

    if (savedDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const handleSettingChange = (key: string, value: any) => {
    if (userRole === "student") {
      const newSettings = { ...studentSettings, [key]: value }
      setStudentSettings(newSettings)

      // Manejar cambio de modo oscuro
      if (key === "darkMode") {
        setDarkMode(value)
        localStorage.setItem("darkMode", value.toString())
        document.documentElement.classList.toggle("dark", value)
      }
    } else {
      const newSettings = { ...supervisorSettings, [key]: value }
      setSupervisorSettings(newSettings)

      // Manejar cambio de modo oscuro
      if (key === "darkMode") {
        setDarkMode(value)
        localStorage.setItem("darkMode", value.toString())
        document.documentElement.classList.toggle("dark", value)
      }
    }
  }

  const handleSave = async () => {
    setIsLoading(true)

    // Simular guardado
    setTimeout(() => {
      const settingsToSave = userRole === "student" ? studentSettings : supervisorSettings
      localStorage.setItem("userSettings", JSON.stringify(settingsToSave))
      localStorage.setItem("userRole", userRole)
      setIsLoading(false)
      setIsSaved(true)

      // Ocultar mensaje de éxito después de 3 segundos
      setTimeout(() => setIsSaved(false), 3000)
    }, 1000)
  }

  const currentSettings = userRole === "student" ? studentSettings : supervisorSettings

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

      {/* Header */}
      <div
        className={`${darkMode ? "bg-gray-800/90 border-gray-700/50" : "bg-white/90 border-gray-200/50"} backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"} transition-colors`}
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
              ⚙️ Configuración
            </h1>
            <div className="flex items-center space-x-4">
              {/* Toggle Dark Mode en header */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSettingChange("darkMode", !darkMode)}
                className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"} transition-colors`}
              >
                {darkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-blue-600" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header de la página */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-xl">
              <SettingsIcon className="h-6 w-6 text-white animate-spin" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Configuración ⚙️
            </h1>
          </div>
          <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            🎛️ Personaliza tu experiencia en BienEstar - {userRole === "student" ? "Panel de Estudiante" : "Panel de Supervisor"}
          </p>
        </div>

        {/* Mensaje de éxito */}
        {isSaved && (
          <Alert className="border-green-200 bg-green-50 mb-6 animate-slide-down">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-700">✅ Configuración guardada exitosamente</AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList
            className={`grid w-full grid-cols-2 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0`}
          >
            <TabsTrigger
              value="notifications"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              🔔 Notificaciones
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              👤 Perfil
            </TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="space-y-6">
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
              <CardHeader
                className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-blue-50 to-cyan-50"} rounded-t-lg`}
              >
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                    <Bell className="h-5 w-5 text-white" />
                  </div>
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    🔔 Configuración de Notificaciones
                  </span>
                </CardTitle>
                <CardDescription className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                  Personaliza cómo y cuándo recibir notificaciones
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-6">
                  {userRole === "student" ? (
                    // Configuración de notificaciones para estudiantes
                    <>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg">
                            <Calendar className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                              📝 Recordatorios de Evaluaciones
                            </Label>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              Notificaciones antes de evaluaciones programadas
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={currentSettings.evaluationReminders}
                          onCheckedChange={(checked) => handleSettingChange("evaluationReminders", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-800/20 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                            <MessageCircle className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                              💬 Mensajes del Supervisor
                            </Label>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              Notificaciones cuando tu supervisor te envía mensajes
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={currentSettings.supervisorMessages}
                          onCheckedChange={(checked) => handleSettingChange("supervisorMessages", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-100 dark:from-purple-900/20 dark:to-pink-800/20 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                            <Calendar className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                              📅 Recordatorios de Citas
                            </Label>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              Recordatorios para citas programadas con tu supervisor
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={currentSettings.appointmentReminders}
                          onCheckedChange={(checked) => handleSettingChange("appointmentReminders", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-100 dark:from-yellow-900/20 dark:to-orange-800/20 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-2 rounded-lg">
                            <BookOpen className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                              📊 Reportes Semanales
                            </Label>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              Resumen semanal de tu progreso y bienestar
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={currentSettings.weeklyReports}
                          onCheckedChange={(checked) => handleSettingChange("weeklyReports", checked)}
                        />
                      </div>
                    </>
                  ) : (
                    // Configuración de notificaciones para supervisores
                    <>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-orange-100 dark:from-red-900/20 dark:to-orange-800/20 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-to-r from-red-500 to-orange-500 p-2 rounded-lg">
                            <AlertTriangle className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                              🚨 Alertas de Emergencia
                            </Label>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              Notificaciones inmediatas de casos críticos
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={currentSettings.alertNotifications}
                          onCheckedChange={(checked) => handleSettingChange("alertNotifications", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-800/20 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                              👥 Alertas de Estudiantes
                            </Label>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              Notificaciones cuando estudiantes requieren atención
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={currentSettings.studentAlerts}
                          onCheckedChange={(checked) => handleSettingChange("studentAlerts", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-800/20 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                            <MessageCircle className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                              📊 Reportes Semanales
                            </Label>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              Resumen semanal de estudiantes y alertas
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={currentSettings.weeklyReports}
                          onCheckedChange={(checked) => handleSettingChange("weeklyReports", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-100 dark:from-purple-900/20 dark:to-pink-800/20 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                            <Calendar className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                              📝 Recordatorios de Evaluaciones
                            </Label>
                            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                              Recordatorios para revisar evaluaciones pendientes
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={currentSettings.evaluationReminders}
                          onCheckedChange={(checked) => handleSettingChange("evaluationReminders", checked)}
                        />
                      </div>
                    </>
                  )}

                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg">
                        <Mail className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                          📧 Notificaciones por Email
                        </Label>
                        <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                          Recibe alertas importantes por correo electrónico
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={currentSettings.emailNotifications}
                      onCheckedChange={(checked) => handleSettingChange("emailNotifications", checked)}
                    />
                  </div>
                </div>

                <Alert className={`${darkMode ? "border-blue-700 bg-blue-900/20" : "border-blue-200 bg-blue-50"}`}>
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                  <AlertDescription className={`${darkMode ? "text-blue-300" : "text-blue-700"}`}>
                    💡 <strong>Tip:</strong> Mantén las notificaciones activadas para no perderte recordatorios
                    importantes sobre tu bienestar académico.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
              <CardHeader
                className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-green-50 to-blue-50"} rounded-t-lg`}
              >
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    👤 Información del Perfil
                  </span>
                </CardTitle>
                <CardDescription className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                  Actualiza tu información personal
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      👤 Nombre Completo
                    </Label>
                    <Input
                      id="name"
                      value={currentSettings.name}
                      onChange={(e) => handleSettingChange("name", e.target.value)}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📧 Correo Electrónico
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={currentSettings.email}
                      onChange={(e) => handleSettingChange("email", e.target.value)}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📱 Teléfono
                    </Label>
                    <Input
                      id="phone"
                      value={currentSettings.phone}
                      onChange={(e) => handleSettingChange("phone", e.target.value)}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                    />
                  </div>

                  {userRole === "student" ? (
                    // Campos específicos para estudiantes
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="studentId" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                          🆔 Código de Estudiante
                        </Label>
                        <Input
                          id="studentId"
                          value={currentSettings.studentId}
                          onChange={(e) => handleSettingChange("studentId", e.target.value)}
                          className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="program" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                          🎓 Programa Académico
                        </Label>
                        <Input
                          id="program"
                          value={currentSettings.program}
                          onChange={(e) => handleSettingChange("program", e.target.value)}
                          className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="semester" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                          📚 Semestre
                        </Label>
                        <Input
                          id="semester"
                          type="number"
                          value={currentSettings.semester}
                          onChange={(e) => handleSettingChange("semester", e.target.value)}
                          className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="supervisor" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                          👨‍🏫 Supervisor Asignado
                        </Label>
                        <Input
                          id="supervisor"
                          value={currentSettings.supervisor}
                          onChange={(e) => handleSettingChange("supervisor", e.target.value)}
                          className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                        />
                      </div>
                    </>
                  ) : (
                    // Campos específicos para supervisores
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="role" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                          🎓 Cargo
                        </Label>
                        <Input
                          id="role"
                          value={currentSettings.role}
                          onChange={(e) => handleSettingChange("role", e.target.value)}
                          className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="department" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                          🏢 Departamento
                        </Label>
                        <Input
                          id="department"
                          value={currentSettings.department}
                          onChange={(e) => handleSettingChange("department", e.target.value)}
                          className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="experience" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                          ⏰ Experiencia
                        </Label>
                        <Input
                          id="experience"
                          value={currentSettings.experience}
                          onChange={(e) => handleSettingChange("experience", e.target.value)}
                          className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-green-500 transition-colors rounded-xl`}
                        />
                      </div>
                    </>
                  )}
                </div>

                {userRole === "supervisor" && (
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg">
                        <Users className="h-4 w-4 text-white" />
                      </div>
                      <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-800"}`}>
                        👥 Estudiantes Asignados
                      </Label>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">{currentSettings.assignedStudents}</div>
                    <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                      Total de estudiantes bajo tu supervisión
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Botón de guardar */}
        <div className="flex justify-end space-x-4 pt-6">
          <Button
            onClick={() => router.back()}
            variant="outline"
            className={`${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"} transition-all duration-300`}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            disabled={isLoading}
            className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold px-8 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Guardando...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Save className="h-4 w-4" />
                <span>💾 Guardar Cambios</span>
              </div>
            )}
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-slide-down {
          animation: slide-down 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}
