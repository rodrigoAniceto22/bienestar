"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  ArrowRight,
  Shield,
  BarChart3,
  Users,
  CheckCircle,
  Sparkles,
  Brain,
  Target,
  MessageCircle,
  Globe,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Moon,
  Sun,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  const router = useRouter()
  const [currentFeature, setCurrentFeature] = useState(0)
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

  const features = [
    {
      icon: Brain,
      title: "Evaluación de Bienestar",
      description: "Herramientas científicas para medir tu estado emocional y académico",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Target,
      title: "Recomendaciones Personalizadas",
      description: "Estrategias adaptadas a tu perfil y necesidades específicas",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: MessageCircle,
      title: "Apoyo Profesional",
      description: "Conexión directa con supervisores especializados en bienestar estudiantil",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: BarChart3,
      title: "Seguimiento de Progreso",
      description: "Visualiza tu evolución y mejoras a lo largo del tiempo",
      color: "from-orange-500 to-red-500",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [features.length])

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById("features")
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${darkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-blue-50 via-purple-50 to-green-50"} relative overflow-hidden`}
    >
      {/* Elementos decorativos animados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-pink-300/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Header/Navbar */}
      <nav
        className={`${darkMode ? "bg-gray-800/90 border-gray-700/50" : "bg-white/90 border-gray-200/50"} backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-2xl blur-lg opacity-75"></div>
                <div className="relative bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-2xl">
                  <Heart className="h-6 w-6 text-white animate-pulse" />
                </div>
                <Sparkles className="h-4 w-4 text-yellow-400 absolute -top-1 -right-1 animate-bounce" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                BienEstar
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className={`${darkMode ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-blue-600"} transition-colors font-medium`}
              >
                Características
              </a>
              <a
                href="#about"
                className={`${darkMode ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-blue-600"} transition-colors font-medium`}
              >
                Acerca de
              </a>
              <a
                href="#contact"
                className={`${darkMode ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-blue-600"} transition-colors font-medium`}
              >
                Contacto
              </a>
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
              <Link href="/login">
                <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  Iniciar Sesión
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32">
        {/* Imagen de fondo del estudiante estresado */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/2.jpg"
            alt="Estudiante universitario estresado estudiando"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay para hacer la imagen más transparente y mejorar legibilidad */}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-green-600/30"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8 animate-fade-in">
              <Badge className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-4 py-2 text-sm font-semibold rounded-full mb-6 animate-bounce shadow-lg">
                🚀 Plataforma de Bienestar Estudiantil
              </Badge>
              
              <h1
                className={`text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl`}
              >
                Tu Bienestar
                <br />
                <span className="relative">
                  Académico Importa
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full animate-pulse"></div>
                </span>
              </h1>
              <p
                className={`text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg`}
              >
                🌟 Descubre herramientas personalizadas para gestionar tu estrés académico, mejorar tu bienestar
                emocional y alcanzar tu máximo potencial universitario.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-up">
              <Link href="/register">
                <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-bold px-8 py-4 text-lg rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 transform drop-shadow-lg">
                  🎓 Comenzar Ahora
                  <ArrowRight className="ml-2 h-5 w-5 animate-pulse" />
                </Button>
              </Link>
              <Button
                onClick={scrollToFeatures}
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/20 font-semibold px-8 py-4 text-lg rounded-2xl transition-all duration-300 hover:scale-105 bg-transparent backdrop-blur-sm drop-shadow-lg"
              >
                💡 Conocer Más
                <ChevronDown className="ml-2 h-5 w-5 animate-bounce" />
              </Button>
            </div>
          </div>

          {/* Feature Showcase Dinámico */}
          <div className="relative max-w-4xl mx-auto mt-20">
            <Card
              className={`border-0 ${darkMode ? "bg-gray-800/90" : "bg-white/90"} backdrop-blur-lg shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-3xl overflow-hidden`}
            >
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-r ${features[currentFeature].color} shadow-lg`}>
                    {React.createElement(features[currentFeature].icon, { className: "h-8 w-8 text-white" })}
                  </div>
                </div>
                <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-4 text-center`}>
                  {features[currentFeature].title}
                </h3>
                <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} text-lg leading-relaxed text-center`}>
                  {features[currentFeature].description}
                </p>
                <div className="flex justify-center mt-6 space-x-2">
                  {features.map((_, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentFeature ? "bg-blue-500 scale-125" : darkMode ? "bg-gray-600" : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className={`py-20 ${darkMode ? "bg-gray-800/50" : "bg-white/50"} backdrop-blur-sm relative z-10`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className={`text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-6 ${darkMode ? "text-white" : ""}`}
            >
              🌟 Características Principales
            </h2>
            <p className={`text-xl ${darkMode ? "text-gray-300" : "text-gray-600"} max-w-3xl mx-auto`}>
              Herramientas diseñadas específicamente para el bienestar estudiantil universitario
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-2xl group`}
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    {React.createElement(feature.icon, { className: "h-8 w-8 text-white" })}
                  </div>
                  <CardTitle
                    className={`text-xl font-bold ${darkMode ? "text-white group-hover:text-blue-400" : "text-gray-800 group-hover:text-blue-600"} transition-colors`}
                  >
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription
                    className={`${darkMode ? "text-gray-300" : "text-gray-600"} text-center leading-relaxed`}
                  >
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">📊 Impacto Real</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Resultados comprobados en el bienestar estudiantil
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/30 transition-all duration-300">
                <div className="text-5xl font-bold text-white mb-2">85%</div>
                <div className="text-blue-100 text-lg">Reducción del Estrés</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/30 transition-all duration-300">
                <div className="text-5xl font-bold text-white mb-2">92%</div>
                <div className="text-blue-100 text-lg">Satisfacción Estudiantil</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/30 transition-all duration-300">
                <div className="text-5xl font-bold text-white mb-2">1,500+</div>
                <div className="text-blue-100 text-lg">Estudiantes Beneficiados</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section con imagen */}
      <section
        id="about"
        className={`py-20 ${darkMode ? "bg-gray-800/50" : "bg-white/50"} backdrop-blur-sm relative z-10`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className={`text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-6 ${darkMode ? "text-white" : ""}`}
              >
                🎯 Nuestra Misión
              </h2>
              <p className={`text-xl ${darkMode ? "text-gray-300" : "text-gray-600"} mb-6 leading-relaxed`}>
                En BienEstar, creemos que el éxito académico va de la mano con el bienestar emocional. Nuestra
                plataforma utiliza tecnología avanzada y metodologías científicas para brindar apoyo personalizado a
                cada estudiante.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className={`${darkMode ? "text-gray-300" : "text-gray-700"} font-medium`}>
                    Evaluaciones basadas en evidencia científica
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className={`${darkMode ? "text-gray-300" : "text-gray-700"} font-medium`}>
                    Recomendaciones personalizadas e inteligentes
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className={`${darkMode ? "text-gray-300" : "text-gray-700"} font-medium`}>
                    Apoyo profesional especializado 24/7
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className={`${darkMode ? "text-gray-300" : "text-gray-700"} font-medium`}>
                    Seguimiento continuo de tu progreso
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6">
                  <Image
                    src="/1.jpg"
                    alt="Estudiante feliz y motivada"
                    width={400}
                    height={300}
                    className="rounded-xl mb-4 object-cover"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-800">100%</div>
                      <div className="text-sm text-gray-600">Confidencial</div>
                    </div>
                    <div className="text-center">
                      <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-800">24/7</div>
                      <div className="text-sm text-gray-600">Disponible</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className={`py-20 ${darkMode ? "bg-gray-900/50" : "bg-gradient-to-br from-gray-50 to-blue-50"} relative z-10`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className={`text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-6 ${darkMode ? "text-white" : ""}`}
            >
              📞 Contáctanos
            </h2>
            <p className={`text-xl ${darkMode ? "text-gray-300" : "text-gray-600"} max-w-3xl mx-auto`}>
              Estamos aquí para apoyarte en tu journey hacia el bienestar académico
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card
              className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-2xl`}
            >
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-2`}>📍 Ubicación</h3>
                <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>Universidad Privada del Norte, Perú</p>
              </CardContent>
            </Card>

            <Card
              className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-2xl`}
            >
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-r from-green-500 to-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-2`}>📞 Teléfono</h3>
                <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>+51 (1) 234-5678</p>
              </CardContent>
            </Card>

            <Card
              className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-2xl`}
            >
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-2`}>📧 Email</h3>
                <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>bienestar@upn.pe</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">🚀 ¿Listo para Comenzar?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a miles de estudiantes que ya están mejorando su bienestar académico con BienEstar
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4 text-lg rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110">
                🎓 Registrarse Gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-4 text-lg rounded-2xl transition-all duration-300 hover:scale-105 bg-transparent"
              >
                🔑 Iniciar Sesión
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${darkMode ? "bg-gray-900" : "bg-gray-900"} text-white py-12 relative z-10`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-2xl">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold">BienEstar</span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Plataforma líder en bienestar estudiantil universitario. Comprometidos con tu éxito académico y
                emocional.
              </p>
              <div className="flex space-x-4">
                <div className="bg-blue-600 p-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer">
                  <Globe className="h-5 w-5" />
                </div>
                <div className="bg-green-600 p-2 rounded-lg hover:bg-green-700 transition-colors cursor-pointer">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="bg-purple-600 p-2 rounded-lg hover:bg-purple-700 transition-colors cursor-pointer">
                  <Phone className="h-5 w-5" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Características
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    Acerca de
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contacto
                  </a>
                </li>
                <li>
                  <Link href="/login" className="hover:text-white transition-colors">
                    Iniciar Sesión
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Soporte</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="mailto:soporte@bienestar.upn.pe" className="hover:text-white transition-colors">
                    Centro de Ayuda
                  </a>
                </li>
                <li>
                  <a href="tel:+51123456789" className="hover:text-white transition-colors">
                    Soporte Técnico
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Términos de Uso
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacidad
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BienEstar - Universidad Privada del Norte, Perú. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out 0.3s both;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
