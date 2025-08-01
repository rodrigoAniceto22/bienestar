"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Heart,
  Calendar,
  Clock,
  User,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  Moon,
  Sun,
  Sparkles,
  Video,
  MapPin,
  Phone,
  Mail,
} from "lucide-react"
import Link from "next/link"

// Datos del supervisor
const supervisorData = {
  name: "Dr. Carlos Mendoza",
  title: "Psicólogo Educativo",
  specialties: ["Estrés académico", "Ansiedad", "Técnicas de relajación"],
  availability: "Lun-Vie 9:00-17:00",
  phone: "+51 (1) 234-5678",
  email: "c.mendoza@upn.pe",
  experience: "8 años de experiencia",
}

// Horarios disponibles por fecha
const availableSlots = {
  "2024-01-25": [
    { time: "09:00", available: true },
    { time: "10:30", available: true },
    { time: "12:00", available: false },
    { time: "14:00", available: false },
    { time: "15:30", available: true },
    { time: "16:30", available: true },
  ],
  "2024-01-26": [
    { time: "08:30", available: true },
    { time: "09:00", available: true },
    { time: "11:00", available: true },
    { time: "13:30", available: false },
    { time: "15:00", available: true },
    { time: "16:00", available: true },
  ],
  "2024-01-27": [
    { time: "08:30", available: true },
    { time: "10:00", available: true },
    { time: "11:30", available: true },
    { time: "14:30", available: true },
    { time: "16:30", available: false },
    { time: "17:00", available: true },
  ],
  "2024-01-28": [
    { time: "09:30", available: true },
    { time: "11:30", available: true },
    { time: "13:00", available: true },
    { time: "15:00", available: true },
    { time: "16:30", available: true },
    { time: "17:00", available: true },
  ],
  "2024-01-29": [
    { time: "08:00", available: true },
    { time: "09:30", available: true },
    { time: "11:00", available: true },
    { time: "14:00", available: true },
    { time: "15:30", available: true },
    { time: "17:00", available: false },
  ],
}

export default function AppointmentPage() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [appointmentType, setAppointmentType] = useState("presencial")
  const [reason, setReason] = useState("")
  const [additionalNotes, setAdditionalNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")
  const [darkMode, setDarkMode] = useState(false)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!selectedDate || !selectedTime || !reason) {
      setError("Por favor, completa todos los campos obligatorios")
      setIsLoading(false)
      return
    }

    // Simular envío de solicitud
    setTimeout(() => {
      setIsSuccess(true)
      setIsLoading(false)
    }, 2000)
  }

  // Verificar si el formulario está completo para habilitar el botón
  const isFormComplete = selectedDate && selectedTime && reason.trim() !== ""

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  // Obtener horarios disponibles para la fecha seleccionada
  const getAvailableTimesForDate = (date: string) => {
    // Si no hay datos específicos para la fecha, generar horarios por defecto
    const defaultTimes = [
      { time: "09:00", available: true },
      { time: "10:30", available: true },
      { time: "12:00", available: false },
      { time: "14:00", available: true },
      { time: "15:30", available: true },
      { time: "16:30", available: true },
    ]
    
    return (availableSlots as Record<string, { time: string; available: boolean }[]>)[date] || defaultTimes
  }

  // Generar fechas disponibles para los próximos 14 días
  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      
      // Solo días laborables (lunes a viernes)
      if (date.getDay() >= 1 && date.getDay() <= 5) {
        const dateString = date.toISOString().split('T')[0]
        dates.push(dateString)
      }
    }
    
    return dates
  }

  if (isSuccess) {
    return (
      <div className={`min-h-screen transition-all duration-500 ${darkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-blue-50 via-purple-50 to-green-50"} flex items-center justify-center p-4`}>
        <Card className={`w-full max-w-2xl ${darkMode ? "bg-gray-800" : "bg-white"} shadow-2xl`}>
          <CardContent className="p-8 text-center">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <h2 className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-4`}>
              ¡Cita Agendada Exitosamente! 🎉
            </h2>
            <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-600"} mb-6`}>
              Tu cita ha sido programada para el {formatDate(selectedDate)} a las {selectedTime}.
            </p>
            <div className={`${darkMode ? "bg-gray-700" : "bg-gray-50"} p-6 rounded-xl mb-6`}>
              <h3 className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"} mb-2`}>
                📋 Detalles de la Cita
              </h3>
              <div className="space-y-2 text-left">
                <p className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                  <strong>Fecha:</strong> {formatDate(selectedDate)}
                </p>
                <p className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                  <strong>Hora:</strong> {selectedTime}
                </p>
                <p className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                  <strong>Tipo:</strong> {appointmentType === "presencial" ? "Presencial" : "Virtual"}
                </p>
                <p className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                  <strong>Supervisor:</strong> {supervisorData.name}
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <Button
                onClick={() => router.push("/dashboard")}
                className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
              >
                🏠 Volver al Dashboard
              </Button>
              <Button
                onClick={() => router.push("/chat")}
                variant="outline"
                className="w-full"
              >
                💬 Iniciar Chat con Supervisor
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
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
            <div className="flex items-center space-x-4">
              {/* Toggle Dark Mode */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"} transition-colors`}
              >
                {darkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-blue-600" />}
              </Button>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                📅 Agendar Cita
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Información del supervisor */}
          <div className="lg:col-span-1">
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl sticky top-24`}>
              <CardHeader className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-blue-50 to-green-50"} rounded-t-lg`}>
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-lg">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <span>👨‍⚕️ Tu Supervisor</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-12 w-12 text-white" />
                  </div>
                  <h3 className={`font-bold text-xl ${darkMode ? "text-white" : "text-gray-800"}`}>
                    {supervisorData.name}
                  </h3>
                  <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} mb-2`}>
                    {supervisorData.title}
                  </p>
                  <Badge className="bg-gradient-to-r from-green-400 to-green-500 text-white">
                    🟢 Disponible
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Clock className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        Horario de Atención
                      </p>
                      <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                        {supervisorData.availability}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Phone className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        Teléfono
                      </p>
                      <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                        {supervisorData.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <Mail className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        Email
                      </p>
                      <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                        {supervisorData.email}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className={`font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"} mb-3`}>
                    🎯 Especialidades
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {supervisorData.specialties.map((specialty, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Formulario de cita */}
          <div className="lg:col-span-2">
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
              <CardHeader className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-purple-50 to-pink-50"} rounded-t-lg`}>
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  <span>📅 Solicitar Cita</span>
                </CardTitle>
                <CardDescription className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                  Completa el formulario para agendar tu sesión personalizada
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Tipo de cita */}
                  <div className="space-y-3">
                    <Label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                      🎯 Tipo de Sesión
                    </Label>
                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        type="button"
                        variant={appointmentType === "presencial" ? "default" : "outline"}
                        onClick={() => setAppointmentType("presencial")}
                        className={`h-16 flex flex-col items-center justify-center space-y-2 ${
                          appointmentType === "presencial"
                            ? "bg-gradient-to-r from-blue-500 to-blue-600"
                            : `${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"}`
                        }`}
                      >
                        <MapPin className="h-5 w-5" />
                        <span className="text-sm">Presencial</span>
                      </Button>
                      <Button
                        type="button"
                        variant={appointmentType === "virtual" ? "default" : "outline"}
                        onClick={() => setAppointmentType("virtual")}
                        className={`h-16 flex flex-col items-center justify-center space-y-2 ${
                          appointmentType === "virtual"
                            ? "bg-gradient-to-r from-green-500 to-green-600"
                            : `${darkMode ? "hover:bg-gray-700" : "hover:bg-green-50"}`
                        }`}
                      >
                        <Video className="h-5 w-5" />
                        <span className="text-sm">Virtual</span>
                      </Button>
                    </div>
                  </div>

                  {/* Fecha */}
                  <div className="space-y-3">
                    <Label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                      📅 Seleccionar Fecha
                    </Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {getAvailableDates().slice(0, 8).map((date) => (
                        <Button
                          key={date}
                          type="button"
                          variant={selectedDate === date ? "default" : "outline"}
                          onClick={() => {
                            setSelectedDate(date)
                            setSelectedTime("")
                          }}
                          className={`h-16 flex flex-col items-center justify-center space-y-1 ${
                            selectedDate === date
                              ? "bg-gradient-to-r from-purple-500 to-pink-500"
                              : `${darkMode ? "hover:bg-gray-700" : "hover:bg-purple-50"}`
                          }`}
                        >
                          <span className="text-xs font-medium">
                            {new Date(date).toLocaleDateString("es-ES", { weekday: "short" })}
                          </span>
                          <span className="text-sm font-bold">
                            {new Date(date).getDate()}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Hora */}
                  {selectedDate && (
                    <div className="space-y-3">
                      <Label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        ⏰ Seleccionar Hora
                      </Label>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                                 {getAvailableTimesForDate(selectedDate).map((slot: { time: string; available: boolean }) => (
                          <Button
                            key={slot.time}
                            type="button"
                            variant={selectedTime === slot.time ? "default" : "outline"}
                            disabled={!slot.available}
                            onClick={() => setSelectedTime(slot.time)}
                            className={`h-12 ${
                              selectedTime === slot.time
                                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                                : !slot.available
                                  ? "opacity-50 cursor-not-allowed"
                                  : `${darkMode ? "hover:bg-gray-700" : "hover:bg-blue-50"}`
                            }`}
                          >
                            {slot.time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Motivo */}
                  <div className="space-y-3">
                    <Label htmlFor="reason" className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                      💭 Motivo de la Consulta
                    </Label>
                    <Textarea
                      id="reason"
                      placeholder="Describe brevemente el motivo de tu consulta..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className={`min-h-[100px] border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white" : "border-gray-200 bg-gradient-to-r from-gray-50 to-white"} focus:border-purple-500 rounded-xl transition-all duration-300`}
                      required
                    />
                  </div>

                  {/* Notas adicionales */}
                  <div className="space-y-3">
                    <Label htmlFor="notes" className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                      📝 Notas Adicionales (Opcional)
                    </Label>
                    <Textarea
                      id="notes"
                      placeholder="Información adicional que consideres relevante..."
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      className={`min-h-[80px] border-2 ${darkMode ? "border-gray-600 bg-gray-700 text-white" : "border-gray-200 bg-gradient-to-r from-gray-50 to-white"} focus:border-purple-500 rounded-xl transition-all duration-300`}
                    />
                  </div>

                  {/* Mensaje de error */}
                  {error && (
                    <Alert className="border-red-200 bg-red-50">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-700">{error}</AlertDescription>
                    </Alert>
                  )}

                  {/* Botón de envío */}
                  <Button
                    type="submit"
                    disabled={isLoading || !isFormComplete}
                    className={`w-full h-14 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg ${
                      isFormComplete
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 hover:scale-105"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-3">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                        <span>Agendando cita...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5" />
                        <span>📅 Confirmar Cita</span>
                      </div>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
