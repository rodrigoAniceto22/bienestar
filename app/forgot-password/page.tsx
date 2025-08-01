"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Heart, Mail, ArrowLeft, CheckCircle, AlertCircle, Sparkles } from "lucide-react"
import Link from "next/link"

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simular envío de email
    setTimeout(() => {
      if (email) {
        setIsSuccess(true)
      } else {
        setError("Por favor, ingresa tu correo electrónico")
      }
      setIsLoading(false)
    }, 2000)
  }

  const handleBackToLogin = () => {
    router.push("/login")
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Elementos decorativos de fondo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="w-full max-w-md relative z-10">
          <Card className="border-0 bg-white/90 backdrop-blur-lg shadow-2xl hover:shadow-3xl transition-all duration-500 animate-slide-up">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="bg-gradient-to-r from-green-400 to-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-10 w-10 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">¡Email Enviado! 📧</h1>
                <p className="text-gray-600">Hemos enviado las instrucciones para restablecer tu contraseña a:</p>
                <p className="font-semibold text-blue-600 mt-2">{email}</p>
              </div>

              <div className="space-y-4">
                <Alert className="border-blue-200 bg-blue-50">
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                  <AlertDescription className="text-blue-700">
                    Revisa tu bandeja de entrada y carpeta de spam. El enlace expira en 24 horas.
                  </AlertDescription>
                </Alert>

                <Button
                  onClick={handleBackToLogin}
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Volver al Login
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setIsSuccess(false)}
                  className="w-full border-2 border-gray-300 hover:bg-gray-50 rounded-xl transition-all duration-300"
                >
                  Enviar a otro correo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header con logo */}
        <div className="text-center mb-8 animate-fade-in">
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
          <h1 className="text-2xl font-bold text-gray-800 mb-2">¿Olvidaste tu contraseña? 🔐</h1>
          <p className="text-gray-600">No te preocupes, te ayudamos a recuperarla</p>
        </div>

        <Card className="border-0 bg-white/90 backdrop-blur-lg shadow-2xl hover:shadow-3xl transition-all duration-500 animate-slide-up">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Recuperar Contraseña
            </CardTitle>
            <CardDescription className="text-center text-gray-600">
              Ingresa tu correo electrónico y te enviaremos las instrucciones
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Campo de email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span>Correo Electrónico</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu.email@universidad.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 border-2 border-gray-200 focus:border-blue-500 transition-colors rounded-xl"
                  required
                />
              </div>

              {/* Mensaje de error */}
              {error && (
                <Alert className="border-red-200 bg-red-50 animate-shake">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-700">{error}</AlertDescription>
                </Alert>
              )}

              {/* Información adicional */}
              <Alert className="border-blue-200 bg-blue-50">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-700">
                  Te enviaremos un enlace seguro para restablecer tu contraseña. Revisa tu bandeja de entrada y carpeta
                  de spam.
                </AlertDescription>
              </Alert>

              {/* Botón de envío */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Enviando...</span>
                  </div>
                ) : (
                  "📧 Enviar Instrucciones"
                )}
              </Button>
            </form>

            {/* Enlace de vuelta al login */}
            <div className="text-center pt-4 border-t border-gray-200">
              <Button
                variant="ghost"
                onClick={handleBackToLogin}
                className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver al Login
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Información adicional */}
        <div className="mt-8 text-center text-sm text-gray-600 animate-fade-in-delay">
          <p>🔒 Tu información está protegida y segura</p>
          <p className="mt-2">
            ¿Necesitas ayuda?{" "}
            <a href="mailto:soporte@bienestar.upn.pe" className="text-blue-600 hover:underline">
              Contacta soporte
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.3s both;
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  )
}
