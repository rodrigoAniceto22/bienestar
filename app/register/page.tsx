"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Heart,
  User,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle,
  UserPlus,
  Mail,
  Lock,
  FileText,
  Moon,
  Sun,
} from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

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

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!acceptTerms) {
      alert("Debes aceptar los términos y condiciones")
      return
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Las contraseñas no coinciden")
      return
    }

    setIsLoading(true)

    // Simulamos una llamada a la API
    setTimeout(() => {
      setIsLoading(false)
      // Redirigir al login después del registro exitoso
      router.push("/login")
    }, 2000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${darkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-blue-50 via-purple-50 to-green-50"} flex items-center justify-center p-4 relative overflow-hidden`}
    >
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-pink-300/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo y título */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <Link href="/" className="inline-flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-gradient-to-r from-blue-500 to-green-500 p-3 rounded-2xl">
                  <Heart className="h-8 w-8 text-white animate-pulse" />
                </div>
                <Sparkles className="h-5 w-5 text-yellow-400 absolute -top-1 -right-1 animate-bounce" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                BienEstar
              </span>
            </Link>
            {/* Toggle Dark Mode */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"} transition-colors`}
            >
              {darkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-blue-600" />}
            </Button>
          </div>
          <h1 className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-3`}>
            ¡Únete a BienEstar! 🎓
          </h1>
          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} text-lg`}>
            Registro exclusivo para estudiantes
          </p>
        </div>

        <Card
          className={`shadow-2xl border-0 ${darkMode ? "bg-gray-800/90" : "bg-white/90"} backdrop-blur-lg hover:shadow-3xl transition-all duration-500`}
        >
          <CardHeader
            className={`pb-4 ${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-blue-50 to-green-50"} rounded-t-lg`}
          >
            <CardTitle className="text-center text-xl flex items-center justify-center space-x-2">
              <div className="bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-lg">
                <UserPlus className="h-6 w-6 text-white" />
              </div>
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Registro de Estudiante
              </span>
            </CardTitle>
            <CardDescription className={`text-center ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
              🌟 Completa todos los campos para crear tu cuenta
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div
              className={`${darkMode ? "bg-gray-700/50 border-gray-600" : "bg-gradient-to-r from-blue-50 to-green-50 border-blue-200"} p-6 rounded-2xl mb-8 border`}
            >
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-6 w-6 text-blue-600 mt-0.5 flex-shrink-0 animate-pulse" />
                <div>
                  <p className={`text-sm ${darkMode ? "text-blue-300" : "text-blue-800"} font-medium`}>
                    🎯 <strong>Solo para estudiantes:</strong> Este formulario es exclusivamente para estudiantes. Los
                    supervisores y administradores son creados por el administrador del sistema.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="fullname"
                  className={`${darkMode ? "text-gray-300" : "text-gray-700"} font-medium flex items-center space-x-2`}
                >
                  <User className="h-4 w-4 text-blue-600" />
                  <span>Nombre Completo</span>
                </Label>
                <Input
                  id="fullname"
                  name="fullName"
                  type="text"
                  placeholder="Ingresa tu nombre completo"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white" : "border-blue-200 bg-blue-50/50"} focus:border-blue-500 rounded-xl h-12 transition-all duration-300 hover:bg-blue-50`}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className={`${darkMode ? "text-gray-300" : "text-gray-700"} font-medium flex items-center space-x-2`}
                >
                  <Mail className="h-4 w-4 text-green-600" />
                  <span>Correo Institucional</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tu.correo@universidad.edu.co"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white" : "border-green-200 bg-green-50/50"} focus:border-green-500 rounded-xl h-12 transition-all duration-300 hover:bg-green-50`}
                  required
                />
                <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"} flex items-center space-x-1`}>
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  <span>Debe ser tu correo institucional oficial</span>
                </p>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className={`${darkMode ? "text-gray-300" : "text-gray-700"} font-medium flex items-center space-x-2`}
                >
                  <Lock className="h-4 w-4 text-purple-600" />
                  <span>Contraseña</span>
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Mínimo 8 caracteres"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white" : "border-purple-200 bg-purple-50/50"} focus:border-purple-500 rounded-xl h-12 pr-12 transition-all duration-300 hover:bg-purple-50`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${darkMode ? "text-gray-400 hover:text-purple-400" : "text-gray-500 hover:text-purple-600"} transition-colors`}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="confirm-password"
                  className={`${darkMode ? "text-gray-300" : "text-gray-700"} font-medium flex items-center space-x-2`}
                >
                  <Lock className="h-4 w-4 text-orange-600" />
                  <span>Confirmar Contraseña</span>
                </Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Repite tu contraseña"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={`border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white" : "border-orange-200 bg-orange-50/50"} focus:border-orange-500 rounded-xl h-12 pr-12 transition-all duration-300 hover:bg-orange-50`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${darkMode ? "text-gray-400 hover:text-orange-400" : "text-gray-500 hover:text-orange-600"} transition-colors`}
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-3 py-4">
                <Checkbox
                  id="terms"
                  checked={acceptTerms}
                  onCheckedChange={setAcceptTerms}
                  className="border-2 border-blue-300 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-500 data-[state=checked]:to-green-500"
                />
                <Label
                  htmlFor="terms"
                  className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-700"} cursor-pointer flex items-center space-x-1`}
                >
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span>
                    Acepto los{" "}
                    <Link
                      href="#"
                      className="text-blue-600 hover:text-blue-800 hover:underline font-semibold transition-colors"
                    >
                      términos y condiciones
                    </Link>{" "}
                    del sistema BienEstar
                  </span>
                </Label>
              </div>

              <Button
                type="submit"
                disabled={isLoading || !acceptTerms}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 h-14 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Creando tu cuenta...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <UserPlus className="h-6 w-6" />
                    <span>🎓 Crear Cuenta de Estudiante</span>
                  </div>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                ¿Ya tienes una cuenta?{" "}
                <Link
                  href="/login"
                  className="text-blue-600 hover:text-blue-800 hover:underline font-semibold transition-colors"
                >
                  🔑 Inicia sesión aquí
                </Link>
              </p>
            </div>

            <div
              className={`mt-6 ${darkMode ? "bg-gray-700/50 border-gray-600" : "bg-gradient-to-r from-green-50 to-blue-50 border-green-200"} p-6 rounded-2xl border`}
            >
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className={`font-semibold ${darkMode ? "text-green-300" : "text-green-900"} mb-2`}>
                    🌟 ¿Qué obtienes al registrarte?
                  </h4>
                  <p className={`text-sm ${darkMode ? "text-green-200" : "text-green-800"}`}>
                    Al registrarte, podrás acceder a evaluaciones de bienestar personalizadas, recibir recomendaciones
                    inteligentes y obtener apoyo profesional de nuestros supervisores especializados las 24 horas.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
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
