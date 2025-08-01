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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
  Eye,
  EyeOff,
  Lock,
  Smartphone,
  Monitor,
  BarChart3,
  AlertTriangle,
  UserCheck,
  FileText,
  Database,
  Zap,
} from "lucide-react"
import Link from "next/link"

export default function SupervisorSettingsPage() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  // Configuración específica para supervisores
  const [supervisorSettings, setSupervisorSettings] = useState({
    // Notificaciones específicas del supervisor
    alertNotifications: true,
    weeklyReports: true,
    emailNotifications: false,
    studentAlerts: true,
    evaluationReminders: true,
    criticalAlerts: true,
    systemUpdates: true,

    // Apariencia
    darkMode: false,
    language: "es",
    fontSize: "medium",
    compactMode: false,
    dashboardLayout: "standard",

    // Privacidad y seguridad
    profileVisibility: "students",
    dataSharing: "standard",
    autoLogout: true,
    sessionTimeout: 30,
    twoFactorAuth: false,

    // Configuración profesional
    maxStudents: 30,
    autoAssignStudents: true,
    evaluationFrequency: "weekly",
    reportGeneration: "automatic",
    alertThreshold: "medium",

    // Accesibilidad
    highContrast: false,
    screenReader: false,
    keyboardNavigation: true,
  })

  // Cargar configuraciones desde localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true"
    const savedSettings = localStorage.getItem("supervisorSettings")

    setDarkMode(savedDarkMode)
    if (savedSettings) {
      setSupervisorSettings(JSON.parse(savedSettings))
    }
    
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

  const handleSettingChange = (key: string, value: any) => {
    setSupervisorSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleSave = async () => {
    setIsLoading(true)
    
    // Simular guardado
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    localStorage.setItem("supervisorSettings", JSON.stringify(supervisorSettings))
    setIsSaved(true)
    setIsLoading(false)
    
    setTimeout(() => setIsSaved(false), 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/supervisor">
                <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-300">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Configuraciones - Supervisor
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Configuración administrativa y profesional
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className="text-gray-600 dark:text-gray-300"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Panel principal */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="notifications" className="w-full">
              <TabsList className="grid w-full grid-cols-5 bg-white dark:bg-gray-800">
                <TabsTrigger value="notifications" className="text-xs">
                  <Bell className="h-4 w-4 mr-2" />
                  Notificaciones
                </TabsTrigger>
                <TabsTrigger value="professional" className="text-xs">
                  <Users className="h-4 w-4 mr-2" />
                  Profesional
                </TabsTrigger>
                <TabsTrigger value="appearance" className="text-xs">
                  <Palette className="h-4 w-4 mr-2" />
                  Apariencia
                </TabsTrigger>
                <TabsTrigger value="privacy" className="text-xs">
                  <Shield className="h-4 w-4 mr-2" />
                  Privacidad
                </TabsTrigger>
                <TabsTrigger value="accessibility" className="text-xs">
                  <Eye className="h-4 w-4 mr-2" />
                  Accesibilidad
                </TabsTrigger>
              </TabsList>

              {/* Notificaciones */}
              <TabsContent value="notifications" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-900 dark:text-white">
                      <Bell className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
                      Notificaciones
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      Configura las alertas y notificaciones del sistema
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Alertas de estudiantes
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Notificaciones sobre el estado de tus estudiantes
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.studentAlerts}
                          onCheckedChange={(checked) => handleSettingChange("studentAlerts", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Alertas críticas
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Notificaciones urgentes sobre situaciones críticas
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.criticalAlerts}
                          onCheckedChange={(checked) => handleSettingChange("criticalAlerts", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Recordatorios de evaluaciones
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Notificaciones sobre evaluaciones pendientes
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.evaluationReminders}
                          onCheckedChange={(checked) => handleSettingChange("evaluationReminders", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Reportes semanales
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Resúmenes semanales de actividad
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.weeklyReports}
                          onCheckedChange={(checked) => handleSettingChange("weeklyReports", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Actualizaciones del sistema
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Notificaciones sobre nuevas funciones
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.systemUpdates}
                          onCheckedChange={(checked) => handleSettingChange("systemUpdates", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Notificaciones por email
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Recibe notificaciones importantes por correo
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.emailNotifications}
                          onCheckedChange={(checked) => handleSettingChange("emailNotifications", checked)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Configuración Profesional */}
              <TabsContent value="professional" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-900 dark:text-white">
                      <Users className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                      Configuración Profesional
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      Configuraciones específicas para tu rol de supervisor
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Máximo de estudiantes
                        </Label>
                        <Input
                          type="number"
                          value={supervisorSettings.maxStudents}
                          onChange={(e) => handleSettingChange("maxStudents", parseInt(e.target.value))}
                          className="w-32"
                          min="1"
                          max="100"
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Número máximo de estudiantes que puedes supervisar
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Asignación automática
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Asigna automáticamente nuevos estudiantes
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.autoAssignStudents}
                          onCheckedChange={(checked) => handleSettingChange("autoAssignStudents", checked)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Frecuencia de evaluaciones
                        </Label>
                        <Select
                          value={supervisorSettings.evaluationFrequency}
                          onValueChange={(value) => handleSettingChange("evaluationFrequency", value)}
                        >
                          <SelectTrigger className="w-48">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="daily">Diaria</SelectItem>
                            <SelectItem value="weekly">Semanal</SelectItem>
                            <SelectItem value="biweekly">Quincenal</SelectItem>
                            <SelectItem value="monthly">Mensual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Generación de reportes
                        </Label>
                        <Select
                          value={supervisorSettings.reportGeneration}
                          onValueChange={(value) => handleSettingChange("reportGeneration", value)}
                        >
                          <SelectTrigger className="w-48">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="automatic">Automática</SelectItem>
                            <SelectItem value="manual">Manual</SelectItem>
                            <SelectItem value="scheduled">Programada</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Umbral de alertas
                        </Label>
                        <Select
                          value={supervisorSettings.alertThreshold}
                          onValueChange={(value) => handleSettingChange("alertThreshold", value)}
                        >
                          <SelectTrigger className="w-48">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Bajo</SelectItem>
                            <SelectItem value="medium">Medio</SelectItem>
                            <SelectItem value="high">Alto</SelectItem>
                            <SelectItem value="critical">Crítico</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Apariencia */}
              <TabsContent value="appearance" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-900 dark:text-white">
                      <Palette className="h-5 w-5 mr-2 text-purple-600 dark:text-purple-400" />
                      Apariencia
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      Personaliza la apariencia del dashboard
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Modo oscuro
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Cambia entre tema claro y oscuro
                          </p>
                        </div>
                        <Switch
                          checked={darkMode}
                          onCheckedChange={toggleDarkMode}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Tamaño de fuente
                        </Label>
                        <div className="grid grid-cols-3 gap-2">
                          {["pequeño", "medio", "grande"].map((size) => (
                            <Button
                              key={size}
                              variant={supervisorSettings.fontSize === size ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleSettingChange("fontSize", size)}
                              className="text-xs"
                            >
                              {size}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Layout del dashboard
                        </Label>
                        <div className="grid grid-cols-2 gap-2">
                          {["estándar", "compacto"].map((layout) => (
                            <Button
                              key={layout}
                              variant={supervisorSettings.dashboardLayout === layout ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleSettingChange("dashboardLayout", layout)}
                              className="text-xs"
                            >
                              {layout}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Modo compacto
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Reduce el espaciado para mostrar más contenido
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.compactMode}
                          onCheckedChange={(checked) => handleSettingChange("compactMode", checked)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Privacidad */}
              <TabsContent value="privacy" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-900 dark:text-white">
                      <Shield className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                      Privacidad y Seguridad
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      Configuraciones de seguridad y privacidad
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Visibilidad del perfil
                        </Label>
                        <div className="grid grid-cols-2 gap-2">
                          {["estudiantes", "público"].map((visibility) => (
                            <Button
                              key={visibility}
                              variant={supervisorSettings.profileVisibility === visibility ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleSettingChange("profileVisibility", visibility)}
                              className="text-xs"
                            >
                              {visibility}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Compartir datos
                        </Label>
                        <div className="grid grid-cols-3 gap-2">
                          {["mínimo", "estándar", "completo"].map((level) => (
                            <Button
                              key={level}
                              variant={supervisorSettings.dataSharing === level ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleSettingChange("dataSharing", level)}
                              className="text-xs"
                            >
                              {level}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Autenticación de dos factores
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Añade una capa extra de seguridad
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.twoFactorAuth}
                          onCheckedChange={(checked) => handleSettingChange("twoFactorAuth", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Cerrar sesión automática
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Cierra sesión automáticamente después de inactividad
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.autoLogout}
                          onCheckedChange={(checked) => handleSettingChange("autoLogout", checked)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Tiempo de sesión (minutos)
                        </Label>
                        <Input
                          type="number"
                          value={supervisorSettings.sessionTimeout}
                          onChange={(e) => handleSettingChange("sessionTimeout", parseInt(e.target.value))}
                          className="w-32"
                          min="5"
                          max="120"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Accesibilidad */}
              <TabsContent value="accessibility" className="space-y-6">
                <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-900 dark:text-white">
                      <Eye className="h-5 w-5 mr-2 text-orange-600 dark:text-orange-400" />
                      Accesibilidad
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      Configuraciones para mejorar la accesibilidad
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Alto contraste
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Mejora la visibilidad del texto y elementos
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.highContrast}
                          onCheckedChange={(checked) => handleSettingChange("highContrast", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Lector de pantalla
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Optimiza la experiencia para lectores de pantalla
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.screenReader}
                          onCheckedChange={(checked) => handleSettingChange("screenReader", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Navegación por teclado
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Habilita navegación completa con teclado
                          </p>
                        </div>
                        <Switch
                          checked={supervisorSettings.keyboardNavigation}
                          onCheckedChange={(checked) => handleSettingChange("keyboardNavigation", checked)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Panel lateral */}
          <div className="space-y-6">
            {/* Guardar configuración */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">
                  Guardar cambios
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  Aplica todas las configuraciones
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleSave}
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Guardando...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Guardar cambios
                    </>
                  )}
                </Button>
                
                {isSaved && (
                  <Alert className="mt-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                    <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <AlertDescription className="text-green-800 dark:text-green-200">
                      Configuraciones guardadas exitosamente
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Información */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">
                  Información
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Users className="h-4 w-4" />
                  <span>Configuraciones específicas para supervisores</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Shield className="h-4 w-4" />
                  <span>Acceso administrativo completo</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <SettingsIcon className="h-4 w-4" />
                  <span>Cambios se aplican inmediatamente</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
} 