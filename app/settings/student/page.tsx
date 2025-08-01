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
  GraduationCap,
  BookOpen,
  Clock,
  Target,
  Eye,
  EyeOff,
  Lock,
  Smartphone,
  Monitor,
} from "lucide-react"
import Link from "next/link"

export default function StudentSettingsPage() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  // Configuración específica para estudiantes
  const [studentSettings, setStudentSettings] = useState({
    // Notificaciones específicas del estudiante
    evaluationReminders: true,
    supervisorMessages: true,
    weeklyReports: true,
    emailNotifications: false,
    appointmentReminders: true,
    stressAlerts: true,
    academicUpdates: true,

    // Apariencia
    darkMode: false,
    language: "es",
    fontSize: "medium",
    compactMode: false,

    // Privacidad y seguridad
    profileVisibility: "supervisor",
    dataSharing: "minimal",
    autoLogout: true,
    sessionTimeout: 30,

    // Accesibilidad
    highContrast: false,
    screenReader: false,
    keyboardNavigation: true,
  })

  // Cargar configuraciones desde localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true"
    const savedSettings = localStorage.getItem("studentSettings")

    setDarkMode(savedDarkMode)
    if (savedSettings) {
      setStudentSettings(JSON.parse(savedSettings))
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
    setStudentSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleSave = async () => {
    setIsLoading(true)
    
    // Simular guardado
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    localStorage.setItem("studentSettings", JSON.stringify(studentSettings))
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
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-300">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Configuraciones - Estudiante
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Personaliza tu experiencia como estudiante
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
              <TabsList className="grid w-full grid-cols-4 bg-white dark:bg-gray-800">
                <TabsTrigger value="notifications" className="text-xs">
                  <Bell className="h-4 w-4 mr-2" />
                  Notificaciones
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
                      Configura cómo recibir notificaciones sobre tu bienestar académico
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Recordatorios de evaluaciones
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Recibe notificaciones antes de tus evaluaciones programadas
                          </p>
                        </div>
                        <Switch
                          checked={studentSettings.evaluationReminders}
                          onCheckedChange={(checked) => handleSettingChange("evaluationReminders", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Mensajes del supervisor
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Notificaciones cuando tu supervisor te contacte
                          </p>
                        </div>
                        <Switch
                          checked={studentSettings.supervisorMessages}
                          onCheckedChange={(checked) => handleSettingChange("supervisorMessages", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Alertas de estrés
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Notificaciones cuando detectemos niveles altos de estrés
                          </p>
                        </div>
                        <Switch
                          checked={studentSettings.stressAlerts}
                          onCheckedChange={(checked) => handleSettingChange("stressAlerts", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Recordatorios de citas
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Notificaciones antes de tus citas con el supervisor
                          </p>
                        </div>
                        <Switch
                          checked={studentSettings.appointmentReminders}
                          onCheckedChange={(checked) => handleSettingChange("appointmentReminders", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Actualizaciones académicas
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Información sobre tu progreso académico
                          </p>
                        </div>
                        <Switch
                          checked={studentSettings.academicUpdates}
                          onCheckedChange={(checked) => handleSettingChange("academicUpdates", checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium text-gray-900 dark:text-white">
                            Notificaciones por email
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Recibe notificaciones importantes por correo electrónico
                          </p>
                        </div>
                        <Switch
                          checked={studentSettings.emailNotifications}
                          onCheckedChange={(checked) => handleSettingChange("emailNotifications", checked)}
                        />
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
                      Personaliza la apariencia de la aplicación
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
                              variant={studentSettings.fontSize === size ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleSettingChange("fontSize", size)}
                              className="text-xs"
                            >
                              {size}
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
                          checked={studentSettings.compactMode}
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
                      Controla tu privacidad y configuración de seguridad
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Visibilidad del perfil
                        </Label>
                        <div className="grid grid-cols-2 gap-2">
                          {["supervisor", "público"].map((visibility) => (
                            <Button
                              key={visibility}
                              variant={studentSettings.profileVisibility === visibility ? "default" : "outline"}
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
                              variant={studentSettings.dataSharing === level ? "default" : "outline"}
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
                            Cerrar sesión automática
                          </Label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Cierra sesión automáticamente después de inactividad
                          </p>
                        </div>
                        <Switch
                          checked={studentSettings.autoLogout}
                          onCheckedChange={(checked) => handleSettingChange("autoLogout", checked)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-900 dark:text-white">
                          Tiempo de sesión (minutos)
                        </Label>
                        <Input
                          type="number"
                          value={studentSettings.sessionTimeout}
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
                          checked={studentSettings.highContrast}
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
                          checked={studentSettings.screenReader}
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
                          checked={studentSettings.keyboardNavigation}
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
                  <User className="h-4 w-4" />
                  <span>Configuraciones específicas para estudiantes</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Shield className="h-4 w-4" />
                  <span>Tus datos están protegidos</span>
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