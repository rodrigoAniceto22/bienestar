"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Heart,
  User,
  Shield,
  Settings,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Mail,
  Lock,
  Zap,
  Star,
  Globe,
  Award,
  Moon,
  Sun,
} from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState("estudiante")
  const [isLoading, setIsLoading] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [error, setError] = useState("")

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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Validación básica
    if (!formData.email || !formData.password) {
      setError("Por favor, completa todos los campos")
      setIsLoading(false)
      return
    }

    // Simulamos una llamada a la API
    setTimeout(() => {
      setIsLoading(false)

      // Redirigir según el tipo de usuario seleccionado
      switch (activeTab) {
        case "estudiante":
          router.push("/dashboard")
          break
        case "supervisor":
          router.push("/supervisor")
          break
        case "admin":
          router.push("/admin")
          break
        default:
          router.push("/dashboard")
      }
    }, 2000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const userTypes = [
    {
      id: "estudiante",
      label: "Estudiante",
      icon: User,
      color: "from-blue-500 to-blue-600",
      description: "Accede a tu panel de bienestar personal",
      features: ["📊 Dashboard personalizado", "📝 Evaluaciones", "💡 Recomendaciones", "🤝 Chat con supervisor"],
    },
    {
      id: "supervisor",
      label: "Supervisor",
      icon: Shield,
      color: "from-green-500 to-green-600",
      description: "Gestiona y supervisa estudiantes",
      features: ["👥 Panel de estudiantes", "📈 Análisis de datos", "🚨 Alertas", "📋 Reportes"],
    },
    {
      id: "admin",
      label: "Administrador",
      icon: Settings,
      color: "from-purple-500 to-purple-600",
      description: "Control total del sistema",
      features: ["⚙️ Configuración", "👤 Gestión de usuarios", "📊 Estadísticas", "🔧 Mantenimiento"],
    },
  ]

  const currentUserType = userTypes.find((type) => type.id === activeTab)

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${darkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-blue-50 via-purple-50 to-green-50"} flex items-center justify-center p-4 relative overflow-hidden`}
    >
      {/* Elementos decorativos animados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-pink-300/20 rounded-full blur-3xl animate-pulse delay-500"></div>

        {/* Elementos flotantes */}
        <div className="absolute top-1/4 left-1/4 animate-float">
          <Star className="h-6 w-6 text-yellow-400/60" />
        </div>
        <div className="absolute top-1/3 right-1/4 animate-float-delay">
          <Zap className="h-8 w-8 text-blue-400/60" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-float-slow">
          <Globe className="h-7 w-7 text-green-400/60" />
        </div>
        <div className="absolute top-1/2 right-1/3 animate-float-delay-2">
          <Award className="h-6 w-6 text-purple-400/60" />
        </div>
      </div>

      <div className="w-full max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Panel izquierdo - Información */}
          <div className="hidden lg:block space-y-8 animate-slide-in-left">
            <div className="text-center lg:text-left">
              <Link href="/" className="inline-flex items-center space-x-3 mb-8 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative bg-gradient-to-r from-blue-500 to-green-500 p-3 rounded-2xl">
                    <Heart className="h-8 w-8 text-white animate-pulse" />
                  </div>
                  <Sparkles className="h-5 w-5 text-yellow-400 absolute -top-1 -right-1 animate-bounce" />
                </div>
                <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  BienEstar
                </span>
              </Link>

              <h1
                className={`text-5xl font-bold ${darkMode ? "text-white" : "bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent"} mb-6 leading-tight`}
              >
                Bienvenido de
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Vuelta! 👋
                </span>
              </h1>

              <p className={`text-xl ${darkMode ? "text-gray-300" : "text-gray-600"} mb-8 leading-relaxed`}>
                🌟 Accede a tu plataforma de bienestar académico y continúa tu journey hacia el éxito universitario
              </p>
            </div>

            {/* Información del tipo de usuario seleccionado */}
            {currentUserType && (
              <Card
                className={`border-0 ${darkMode ? "bg-gray-800/90" : "bg-white/90"} backdrop-blur-lg shadow-2xl rounded-3xl overflow-hidden animate-fade-in`}
              >
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-r ${currentUserType.color} shadow-lg`}>
                      <currentUserType.icon className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>
                        {currentUserType.label}
                      </h3>
                      <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>{currentUserType.description}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className={`font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"} mb-3`}>
                      ✨ Características principales:
                    </h4>
                    {currentUserType.features.map((feature, index) => (
                      <div
                        key={index}
                        className={`flex items-center space-x-3 ${darkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Panel derecho - Formulario */}
          <div className="animate-slide-in-right">
            {/* Logo móvil */}
            <div className="lg:hidden text-center mb-8">
              <Link href="/" className="inline-flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-2xl blur-lg opacity-75"></div>
                  <div className="relative bg-gradient-to-r from-blue-500 to-green-500 p-3 rounded-2xl">
                    <Heart className="h-8 w-8 text-white animate-pulse" />
                  </div>
                  <Sparkles className="h-5 w-5 text-yellow-400 absolute -top-1 -right-1 animate-bounce" />
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  BienEstar
                </span>
              </Link>
              <h1 className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-2`}>
                ¡Bienvenido de vuelta! 👋
              </h1>
              <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>Inicia sesión para continuar</p>
            </div>

            <Card
              className={`border-0 ${darkMode ? "bg-gray-800/95" : "bg-white/95"} backdrop-blur-lg shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-3xl overflow-hidden`}
            >
              <CardHeader
                className={`space-y-1 pb-6 ${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-blue-50 to-green-50"}`}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    🔐 Iniciar Sesión
                  </CardTitle>
                  {/* Toggle Dark Mode */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleDarkMode}
                    className={`${darkMode ? "hover:bg-gray-600" : "hover:bg-blue-50"} transition-colors`}
                  >
                    {darkMode ? (
                      <Sun className="h-4 w-4 text-yellow-500" />
                    ) : (
                      <Moon className="h-4 w-4 text-blue-600" />
                    )}
                  </Button>
                </div>
                <CardDescription className={`text-center ${darkMode ? "text-gray-400" : "text-gray-600"} text-lg`}>
                  Selecciona tu tipo de usuario y accede al sistema
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-8 p-8">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList
                    className={`grid w-full grid-cols-3 mb-8 ${darkMode ? "bg-gray-700/80" : "bg-gray-100/80"} p-1 rounded-2xl h-16`}
                  >
                    {userTypes.map((type) => (
                      <TabsTrigger
                        key={type.id}
                        value={type.id}
                        className={`flex flex-col items-center space-y-1 data-[state=active]:bg-gradient-to-r data-[state=active]:${type.color} data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium h-14`}
                      >
                        <type.icon className="h-5 w-5" />
                        <span className="text-xs">{type.label}</span>
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {userTypes.map((type) => (
                    <TabsContent key={type.id} value={type.id}>
                      <form onSubmit={handleLogin} className="space-y-6">
                        {/* Campo de email */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="email"
                            className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"} flex items-center space-x-2`}
                          >
                            <Mail className="h-4 w-4 text-blue-600" />
                            <span>Correo Electrónico</span>
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder={`tu.correo@${type.id === "estudiante" ? "estudiante." : ""}upn.edu.pe`}
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white" : "border-gray-200 bg-gradient-to-r from-gray-50 to-white"} focus:border-${type.id === "estudiante" ? "blue" : type.id === "supervisor" ? "green" : "purple"}-500 rounded-xl h-12 transition-all duration-300 hover:shadow-md`}
                            required
                          />
                        </div>

                        {/* Campo de contraseña */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="password"
                            className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"} flex items-center space-x-2`}
                          >
                            <Lock className="h-4 w-4 text-green-600" />
                            <span>Contraseña</span>
                          </Label>
                          <div className="relative">
                            <Input
                              id="password"
                              name="password"
                              type={showPassword ? "text" : "password"}
                              placeholder="••••••••"
                              value={formData.password}
                              onChange={handleInputChange}
                              className={`border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white" : "border-gray-200 bg-gradient-to-r from-gray-50 to-white"} focus:border-${type.id === "estudiante" ? "blue" : type.id === "supervisor" ? "green" : "purple"}-500 rounded-xl h-12 pr-12 transition-all duration-300 hover:shadow-md`}
                              required
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className={`absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 ${darkMode ? "hover:bg-gray-600" : "hover:bg-gray-100"} rounded-lg`}
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4 text-gray-500" />
                              ) : (
                                <Eye className="h-4 w-4 text-gray-500" />
                              )}
                            </Button>
                          </div>
                        </div>

                        {/* Enlace de contraseña olvidada */}
                        <div className="flex justify-end">
                          <Link
                            href="/forgot-password"
                            className={`text-sm text-${type.id === "estudiante" ? "blue" : type.id === "supervisor" ? "green" : "purple"}-600 hover:text-${type.id === "estudiante" ? "blue" : type.id === "supervisor" ? "green" : "purple"}-800 transition-colors hover:underline font-medium`}
                          >
                            🔑 ¿Olvidaste tu contraseña?
                          </Link>
                        </div>

                        {/* Mensaje de error */}
                        {error && (
                          <Alert className="border-red-200 bg-red-50 animate-shake">
                            <AlertCircle className="h-4 w-4 text-red-600" />
                            <AlertDescription className="text-red-700">{error}</AlertDescription>
                          </Alert>
                        )}

                        {/* Botón de envío */}
                        <Button
                          type="submit"
                          disabled={isLoading}
                          className={`w-full h-14 bg-gradient-to-r ${type.color} hover:shadow-xl text-white font-bold rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 text-lg`}
                        >
                          {isLoading ? (
                            <div className="flex items-center space-x-3">
                              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                              <span>Iniciando sesión...</span>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-2">
                              <type.icon className="h-5 w-5" />
                              <span>🚀 Iniciar Sesión como {type.label}</span>
                            </div>
                          )}
                        </Button>
                      </form>
                    </TabsContent>
                  ))}
                </Tabs>

                {/* Información adicional */}
                <div className="space-y-6 pt-6 border-t border-gray-200">
                  <div
                    className={`${darkMode ? "bg-gray-700/50 border-gray-600" : "bg-gradient-to-r from-blue-50 to-green-50 border-blue-200"} p-6 rounded-2xl border`}
                  >
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-6 w-6 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className={`text-sm ${darkMode ? "text-blue-300" : "text-blue-800"} font-medium`}>
                          📝 <strong>Nota importante:</strong> Solo los estudiantes pueden registrarse desde la web.
                          Supervisores y administradores deben ser creados por el administrador del sistema.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                      ¿Eres estudiante y no tienes cuenta?{" "}
                      <Link
                        href="/register"
                        className="text-blue-600 hover:text-blue-800 hover:underline font-semibold transition-colors"
                      >
                        🎓 Regístrate aquí
                      </Link>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Información adicional en la parte inferior */}
        <div
          className={`mt-12 text-center text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} animate-fade-in-delay space-y-4`}
        >
          <div className="flex items-center justify-center space-x-6">
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4 text-green-500" />
              <span>🔒 Conexión segura</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-blue-500" />
              <span>✅ Datos protegidos</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="h-4 w-4 text-purple-500" />
              <span>🏆 Certificado de calidad</span>
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-180deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(90deg); }
        }
        @keyframes float-delay-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-90deg); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out;
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.3s both;
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float-delay 8s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
        .animate-float-delay-2 {
          animation: float-delay-2 7s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
