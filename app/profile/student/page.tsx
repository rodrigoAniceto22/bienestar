"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  ArrowLeft,
  User,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  BookOpen,
  Sparkles,
  Moon,
  Sun,
  Edit,
  Save,
  CheckCircle,
  AlertCircle,
  Target,
  Award,
  MapPin,
  Building,
  UserCircle,
  Shield,
} from "lucide-react"
import Link from "next/link"

interface StudentProfile {
  name: string
  email: string
  phone: string
  studentId: string
  program: string
  semester: number
  enrollmentDate: string
  academicStatus: string
  gpa: number
  totalCredits: number
  remainingCredits: number
  evaluationsCompleted: number
  lastEvaluation: string
  stressLevel: number
  riskLevel: string
}

export default function StudentProfilePage() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  // Datos del estudiante
  const [studentProfile, setStudentProfile] = useState<StudentProfile>({
    name: "María González",
    email: "maria.gonzalez@upn.edu.pe",
    phone: "+51 300 123 4567",
    studentId: "2021-12345",
    program: "Ingeniería de Sistemas",
    semester: 8,
    enrollmentDate: "2021-03-15",
    academicStatus: "Activo",
    gpa: 3.8,
    totalCredits: 180,
    remainingCredits: 60,
    evaluationsCompleted: 12,
    lastEvaluation: "2024-01-15",
    stressLevel: 65,
    riskLevel: "medio",
  })

  // Información personal y académica separada
  const [personalInfo, setPersonalInfo] = useState({
    name: "María González",
    email: "maria.gonzalez@upn.edu.pe",
    phone: "+51 300 123 4567",
    address: "Lima, Perú",
    emergencyContact: "Juan González",
    emergencyPhone: "+51 300 987 6543",
  })

  const [academicInfo, setAcademicInfo] = useState({
    studentId: "2021-12345",
    program: "Ingeniería de Sistemas",
    semester: 8,
    enrollmentDate: "2021-03-15",
    academicStatus: "Activo",
    gpa: 3.8,
    totalCredits: 180,
    remainingCredits: 60,
    faculty: "Ingeniería",
    campus: "Campus Principal",
  })

  // Cargar preferencias desde localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true"
    const savedPersonalInfo = localStorage.getItem("studentPersonalInfo")
    const savedAcademicInfo = localStorage.getItem("studentAcademicInfo")
    
    setDarkMode(savedDarkMode)
    
    if (savedDarkMode) {
      document.documentElement.classList.add("dark")
    }
    
    if (savedPersonalInfo) {
      setPersonalInfo(JSON.parse(savedPersonalInfo))
    }
    
    if (savedAcademicInfo) {
      setAcademicInfo(JSON.parse(savedAcademicInfo))
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem("darkMode", newDarkMode.toString())
    document.documentElement.classList.toggle("dark", newDarkMode)
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    // Simular guardado
    setTimeout(() => {
      // Guardar en localStorage
      localStorage.setItem("studentPersonalInfo", JSON.stringify(personalInfo))
      localStorage.setItem("studentAcademicInfo", JSON.stringify(academicInfo))
      
      setIsSaving(false)
      setIsSaved(true)
      setIsEditing(false)
      
      // Ocultar mensaje de éxito después de 3 segundos
      setTimeout(() => setIsSaved(false), 3000)
    }, 1000)
  }

  const handleInputChange = (field: keyof StudentProfile, value: string | number) => {
    setStudentProfile(prev => ({ ...prev, [field]: value }))
  }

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
              👤 Mi Perfil - Estudiante
            </h1>
            <div className="flex items-center space-x-4">
              {/* Toggle Dark Mode en header */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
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
              <User className="h-6 w-6 text-white animate-pulse" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Mi Perfil 👤
            </h1>
          </div>
          <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            🎓 Información personal y académica
          </p>
        </div>

        {/* Mensaje de éxito */}
        {isSaved && (
          <div className={`mb-6 p-4 rounded-xl border-2 ${darkMode ? "bg-green-900/20 border-green-700" : "bg-green-50 border-green-200"} animate-slide-down`}>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className={`font-medium ${darkMode ? "text-green-300" : "text-green-700"}`}>
                ✅ Perfil actualizado exitosamente
              </span>
            </div>
          </div>
        )}

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList
            className={`grid w-full grid-cols-2 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0`}
          >
            <TabsTrigger
              value="personal"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              👤 Información Personal
            </TabsTrigger>
            <TabsTrigger
              value="academic"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              🎓 Información Académica
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-6">
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
              <CardHeader
                className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-blue-50 to-cyan-50"} rounded-t-lg`}
              >
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      👤 Información Personal
                    </span>
                  </div>
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant="outline"
                    size="sm"
                    className={`${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"} transition-all duration-300`}
                  >
                    {isEditing ? (
                      <>
                        <AlertCircle className="h-4 w-4 mr-2" />
                        Cancelar
                      </>
                    ) : (
                      <>
                        <Edit className="h-4 w-4 mr-2" />
                        Editar
                      </>
                    )}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      👤 Nombre Completo
                    </Label>
                    <Input
                      id="name"
                      value={personalInfo.name}
                      onChange={(e) => setPersonalInfo({...personalInfo, name: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📧 Correo Electrónico
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={personalInfo.email}
                      onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📱 Teléfono
                    </Label>
                    <Input
                      id="phone"
                      value={personalInfo.phone}
                      onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      🏠 Dirección
                    </Label>
                    <Input
                      id="address"
                      value={personalInfo.address}
                      onChange={(e) => setPersonalInfo({...personalInfo, address: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      🚨 Contacto de Emergencia
                    </Label>
                    <Input
                      id="emergencyContact"
                      value={personalInfo.emergencyContact}
                      onChange={(e) => setPersonalInfo({...personalInfo, emergencyContact: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📞 Teléfono de Emergencia
                    </Label>
                    <Input
                      id="emergencyPhone"
                      value={personalInfo.emergencyPhone}
                      onChange={(e) => setPersonalInfo({...personalInfo, emergencyPhone: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex justify-end space-x-3 pt-4">
                    <Button
                      onClick={() => setIsEditing(false)}
                      variant="outline"
                      className={`${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"} transition-all duration-300`}
                    >
                      Cancelar
                    </Button>
                    <Button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      {isSaving ? (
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
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="academic" className="space-y-6">
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
              <CardHeader
                className={`${darkMode ? "bg-gray-700/50" : "bg-gradient-to-r from-green-50 to-blue-50"} rounded-t-lg`}
              >
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg">
                      <GraduationCap className="h-5 w-5 text-white" />
                    </div>
                    <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                      🎓 Información Académica
                    </span>
                  </div>
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant="outline"
                    size="sm"
                    className={`${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"} transition-all duration-300`}
                  >
                    {isEditing ? (
                      <>
                        <AlertCircle className="h-4 w-4 mr-2" />
                        Cancelar
                      </>
                    ) : (
                      <>
                        <Edit className="h-4 w-4 mr-2" />
                        Editar
                      </>
                    )}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="studentId" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      🆔 Código de Estudiante
                    </Label>
                    <Input
                      id="studentId"
                      value={academicInfo.studentId}
                      onChange={(e) => setAcademicInfo({...academicInfo, studentId: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="program" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      🎓 Programa Académico
                    </Label>
                    <Input
                      id="program"
                      value={academicInfo.program}
                      onChange={(e) => setAcademicInfo({...academicInfo, program: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="semester" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📚 Semestre Actual
                    </Label>
                    <Input
                      id="semester"
                      type="number"
                      value={academicInfo.semester}
                      onChange={(e) => setAcademicInfo({...academicInfo, semester: parseInt(e.target.value)})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="faculty" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      🏛️ Facultad
                    </Label>
                    <Input
                      id="faculty"
                      value={academicInfo.faculty}
                      onChange={(e) => setAcademicInfo({...academicInfo, faculty: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="campus" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      🏫 Campus
                    </Label>
                    <Input
                      id="campus"
                      value={academicInfo.campus}
                      onChange={(e) => setAcademicInfo({...academicInfo, campus: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="enrollmentDate" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📅 Fecha de Matrícula
                    </Label>
                    <Input
                      id="enrollmentDate"
                      type="date"
                      value={academicInfo.enrollmentDate}
                      onChange={(e) => setAcademicInfo({...academicInfo, enrollmentDate: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="academicStatus" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📊 Estado Académico
                    </Label>
                    <Input
                      id="academicStatus"
                      value={academicInfo.academicStatus}
                      onChange={(e) => setAcademicInfo({...academicInfo, academicStatus: e.target.value})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gpa" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      📈 Promedio General (GPA)
                    </Label>
                    <Input
                      id="gpa"
                      type="number"
                      step="0.01"
                      min="0"
                      max="4"
                      value={academicInfo.gpa}
                      onChange={(e) => setAcademicInfo({...academicInfo, gpa: parseFloat(e.target.value)})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="totalCredits" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      🎯 Créditos Totales
                    </Label>
                    <Input
                      id="totalCredits"
                      type="number"
                      value={academicInfo.totalCredits}
                      onChange={(e) => setAcademicInfo({...academicInfo, totalCredits: parseInt(e.target.value)})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="remainingCredits" className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      ⏳ Créditos Pendientes
                    </Label>
                    <Input
                      id="remainingCredits"
                      type="number"
                      value={academicInfo.remainingCredits}
                      onChange={(e) => setAcademicInfo({...academicInfo, remainingCredits: parseInt(e.target.value)})}
                      disabled={!isEditing}
                      className={`h-12 border-2 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 transition-colors rounded-xl`}
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex justify-end space-x-3 pt-4">
                    <Button
                      onClick={() => setIsEditing(false)}
                      variant="outline"
                      className={`${darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"} transition-all duration-300`}
                    >
                      Cancelar
                    </Button>
                    <Button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      {isSaving ? (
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
                )}
                    <div className={`p-3 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gray-50"} border border-gray-200`}>
                      <p className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>{studentProfile.enrollmentDate}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className={`font-medium ${darkMode ? "text-white" : "text-gray-700"}`}>
                      🏆 Estado Académico
                    </Label>
                    <div className={`p-3 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gray-50"} border border-gray-200`}>
                      <Badge className="bg-green-100 text-green-800">
                        {studentProfile.academicStatus}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className={`p-4 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-blue-50 to-blue-100"} border border-blue-200`}>
                    <div className={`text-2xl font-bold ${darkMode ? "text-blue-400" : "text-blue-600"}`}>{studentProfile.gpa}</div>
                    <div className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Promedio GPA</div>
                  </div>

                  <div className={`p-4 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-green-50 to-green-100"} border border-green-200`}>
                    <div className={`text-2xl font-bold ${darkMode ? "text-green-400" : "text-green-600"}`}>{studentProfile.totalCredits}</div>
                    <div className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Créditos Aprobados</div>
                  </div>

                  <div className={`p-4 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-purple-50 to-purple-100"} border border-purple-200`}>
                    <div className={`text-2xl font-bold ${darkMode ? "text-purple-400" : "text-purple-600"}`}>{studentProfile.remainingCredits}</div>
                    <div className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Créditos Restantes</div>
                  </div>
                </div>

                <div className={`p-4 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gradient-to-r from-yellow-50 to-orange-50"} border border-yellow-200`}>
                  <div className="flex items-center space-x-3 mb-3">
                    <Target className="h-5 w-5 text-yellow-600" />
                    <h4 className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>📊 Progreso Académico</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Evaluaciones Completadas</p>
                      <p className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-800"}`}>{studentProfile.evaluationsCompleted}</p>
                    </div>
                    <div>
                      <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Última Evaluación</p>
                      <p className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-800"}`}>{studentProfile.lastEvaluation}</p>
                    </div>
                  </div>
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