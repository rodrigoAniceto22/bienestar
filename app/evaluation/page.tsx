"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Heart,
  Brain,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Clock,
  AlertCircle,
  TrendingUp,
  Star,
} from "lucide-react"
import Link from "next/link"

const evaluationQuestions = [
  {
    id: 1,
    category: "Estrés Académico",
    question: "¿Con qué frecuencia te sientes abrumado/a por la carga académica?",
    options: [
      { value: "1", label: "Nunca", score: 1 },
      { value: "2", label: "Raramente", score: 2 },
      { value: "3", label: "A veces", score: 3 },
      { value: "4", label: "Frecuentemente", score: 4 },
      { value: "5", label: "Siempre", score: 5 },
    ],
    icon: Brain,
    color: "from-red-400 to-orange-400",
  },
  {
    id: 2,
    category: "Bienestar Emocional",
    question: "¿Cómo calificarías tu estado de ánimo general en las últimas dos semanas?",
    options: [
      { value: "1", label: "Muy positivo", score: 1 },
      { value: "2", label: "Positivo", score: 2 },
      { value: "3", label: "Neutral", score: 3 },
      { value: "4", label: "Negativo", score: 4 },
      { value: "5", label: "Muy negativo", score: 5 },
    ],
    icon: Heart,
    color: "from-pink-400 to-purple-400",
  },
  {
    id: 3,
    category: "Manejo del Tiempo",
    question: "¿Qué tan difícil te resulta organizar tu tiempo de estudio?",
    options: [
      { value: "1", label: "Muy fácil", score: 1 },
      { value: "2", label: "Fácil", score: 2 },
      { value: "3", label: "Moderado", score: 3 },
      { value: "4", label: "Difícil", score: 4 },
      { value: "5", label: "Muy difícil", score: 5 },
    ],
    icon: Clock,
    color: "from-blue-400 to-cyan-400",
  },
  {
    id: 4,
    category: "Síntomas Físicos",
    question:
      "¿Has experimentado síntomas físicos relacionados con el estrés (dolores de cabeza, tensión muscular, problemas de sueño)?",
    options: [
      { value: "1", label: "Nunca", score: 1 },
      { value: "2", label: "Raramente", score: 2 },
      { value: "3", label: "A veces", score: 3 },
      { value: "4", label: "Frecuentemente", score: 4 },
      { value: "5", label: "Constantemente", score: 5 },
    ],
    icon: AlertCircle,
    color: "from-yellow-400 to-orange-400",
  },
  {
    id: 5,
    category: "Apoyo Social",
    question: "¿Sientes que tienes suficiente apoyo de familia, amigos o compañeros?",
    options: [
      { value: "1", label: "Completamente", score: 1 },
      { value: "2", label: "Bastante", score: 2 },
      { value: "3", label: "Moderadamente", score: 3 },
      { value: "4", label: "Poco", score: 4 },
      { value: "5", label: "Nada", score: 5 },
    ],
    icon: Heart,
    color: "from-green-400 to-emerald-400",
  },
  {
    id: 6,
    category: "Rendimiento Académico",
    question: "¿Cómo percibes tu rendimiento académico actual comparado con tus expectativas?",
    options: [
      { value: "1", label: "Muy por encima", score: 1 },
      { value: "2", label: "Por encima", score: 2 },
      { value: "3", label: "Según lo esperado", score: 3 },
      { value: "4", label: "Por debajo", score: 4 },
      { value: "5", label: "Muy por debajo", score: 5 },
    ],
    icon: TrendingUp,
    color: "from-purple-400 to-pink-400",
  },
]

export default function EvaluationPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [additionalComments, setAdditionalComments] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const progress = ((currentQuestion + 1) / evaluationQuestions.length) * 100
  const currentQ = evaluationQuestions[currentQuestion]

  const handleAnswerChange = (value: string) => {
    setAnswers({ ...answers, [currentQ.id]: value })
  }

  const handleNext = () => {
    if (currentQuestion < evaluationQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Mostrar sección de comentarios adicionales
      setCurrentQuestion(evaluationQuestions.length)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateResults = () => {
    const totalScore = Object.entries(answers).reduce((sum, [questionId, answer]) => {
      const question = evaluationQuestions.find((q) => q.id === Number.parseInt(questionId))
      const option = question?.options.find((opt) => opt.value === answer)
      return sum + (option?.score || 0)
    }, 0)

    const maxScore = evaluationQuestions.length * 5
    const percentage = Math.round((totalScore / maxScore) * 100)

    let level = "Bajo"
    let color = "from-green-400 to-green-500"
    let message = "¡Excelente! Tu nivel de estrés está bajo control."

    if (percentage > 60) {
      level = "Alto"
      color = "from-red-400 to-red-500"
      message = "Tu nivel de estrés es alto. Te recomendamos hablar con tu supervisor."
    } else if (percentage > 40) {
      level = "Medio"
      color = "from-yellow-400 to-orange-400"
      message = "Tu nivel de estrés es moderado. Considera aplicar algunas técnicas de manejo del estrés."
    }

    return { percentage, level, color, message, totalScore, maxScore }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simular envío de datos
    setTimeout(() => {
      setIsSubmitting(false)
      setShowResults(true)
    }, 2000)
  }

  const results = showResults ? calculateResults() : null

  if (showResults && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 relative overflow-hidden">
        {/* Elementos decorativos */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/dashboard" className="inline-flex items-center space-x-3 mb-6 group">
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
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-2xl">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                ¡Evaluación Completada! 🎉
              </h1>
            </div>
            <p className="text-gray-600 text-lg">Aquí están tus resultados personalizados</p>
          </div>

          {/* Resultados */}
          <div className="grid gap-8">
            {/* Resultado Principal */}
            <Card className="border-0 bg-white/90 backdrop-blur-lg shadow-2xl hover:shadow-3xl transition-all duration-500">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 rounded-t-lg">
                <CardTitle className="text-center text-2xl flex items-center justify-center space-x-3">
                  <div className={`bg-gradient-to-r ${results.color} p-3 rounded-2xl`}>
                    <Brain className="h-8 w-8 text-white" />
                  </div>
                  <span>Tu Nivel de Estrés: {results.level}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="text-6xl font-bold text-gray-800 mb-2">{results.percentage}%</div>
                  <Progress value={results.percentage} className="h-4 mb-4" />
                  <p className="text-lg text-gray-600">{results.message}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600">{results.totalScore}</div>
                    <div className="text-sm text-blue-700">Puntuación Total</div>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-xl">
                    <div className="text-2xl font-bold text-purple-600">{evaluationQuestions.length}</div>
                    <div className="text-sm text-purple-700">Preguntas Respondidas</div>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl">
                    <div className="text-2xl font-bold text-green-600">{new Date().toLocaleDateString()}</div>
                    <div className="text-sm text-green-700">Fecha de Evaluación</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recomendaciones Inmediatas */}
            <Card className="border-0 bg-white/90 backdrop-blur-lg shadow-xl">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                    <Star className="h-6 w-6 text-white animate-pulse" />
                  </div>
                  <span>💡 Recomendaciones Inmediatas</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {results.level === "Alto" && (
                    <>
                      <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-xl border border-red-200">
                        <h4 className="font-bold text-red-900 mb-2">🚨 Acción Inmediata Requerida</h4>
                        <p className="text-red-700">
                          Programa una cita con tu supervisor lo antes posible. Tu bienestar es nuestra prioridad.
                        </p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl">
                        <h4 className="font-bold text-blue-900 mb-2">🧘 Técnicas de Relajación</h4>
                        <p className="text-blue-700">
                          Practica ejercicios de respiración profunda y meditación mindfulness.
                        </p>
                      </div>
                    </>
                  )}
                  {results.level === "Medio" && (
                    <>
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border border-yellow-200">
                        <h4 className="font-bold text-yellow-900 mb-2">⚠️ Atención Preventiva</h4>
                        <p className="text-yellow-700">
                          Considera implementar estrategias de manejo del estrés antes de que se intensifique.
                        </p>
                      </div>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl">
                        <h4 className="font-bold text-green-900 mb-2">📅 Organización del Tiempo</h4>
                        <p className="text-green-700">
                          Crea un horario de estudio estructurado y establece prioridades claras.
                        </p>
                      </div>
                    </>
                  )}
                  {results.level === "Bajo" && (
                    <>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                        <h4 className="font-bold text-green-900 mb-2">✅ ¡Excelente Trabajo!</h4>
                        <p className="text-green-700">
                          Mantén tus estrategias actuales de manejo del estrés. Estás en el camino correcto.
                        </p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
                        <h4 className="font-bold text-blue-900 mb-2">🎯 Mantén el Equilibrio</h4>
                        <p className="text-blue-700">
                          Continúa con tus hábitos saludables y no olvides cuidar tu bienestar físico y mental.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Acciones */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => router.push("/dashboard")}
                className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                📊 Ver Dashboard
              </Button>
              <Button
                onClick={() => router.push("/chat")}
                variant="outline"
                className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 bg-transparent"
              >
                💬 Hablar con Supervisor
              </Button>
              <Button
                onClick={() => window.location.reload()}
                variant="outline"
                className="border-2 border-gray-300 text-gray-600 hover:bg-gray-50 text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 bg-transparent"
              >
                🔄 Nueva Evaluación
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-green-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/dashboard" className="inline-flex items-center space-x-3 mb-6 group">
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
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-4">
            📝 Evaluación de Bienestar Académico
          </h1>
          <p className="text-gray-600 text-lg">Responde honestamente para obtener recomendaciones personalizadas</p>
        </div>

        {/* Barra de Progreso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Pregunta {currentQuestion + 1} de {evaluationQuestions.length}
            </span>
            <span className="text-sm font-medium text-blue-600">{Math.round(progress)}% Completado</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Pregunta Actual */}
        {currentQuestion < evaluationQuestions.length ? (
          <Card className="border-0 bg-white/90 backdrop-blur-lg shadow-2xl hover:shadow-3xl transition-all duration-500 animate-fade-in">
            <CardHeader className={`bg-gradient-to-r ${currentQ.color} rounded-t-lg`}>
              <CardTitle className="text-center text-white flex items-center justify-center space-x-3">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <currentQ.icon className="h-8 w-8 text-white" />
                </div>
                <span>{currentQ.category}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center leading-relaxed">
                {currentQ.question}
              </h2>

              <RadioGroup value={answers[currentQ.id] || ""} onValueChange={handleAnswerChange} className="space-y-4">
                {currentQ.options.map((option, index) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-md hover:scale-105 ${
                      answers[currentQ.id] === option.value
                        ? `bg-gradient-to-r ${currentQ.color} border-transparent text-white`
                        : "bg-gray-50 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <RadioGroupItem
                      value={option.value}
                      id={option.value}
                      className={answers[currentQ.id] === option.value ? "border-white text-white" : ""}
                    />
                    <Label
                      htmlFor={option.value}
                      className={`flex-1 cursor-pointer text-lg font-medium ${
                        answers[currentQ.id] === option.value ? "text-white" : "text-gray-700"
                      }`}
                    >
                      {option.label}
                    </Label>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        answers[currentQ.id] === option.value ? "bg-white/20 text-white" : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {index + 1}
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        ) : (
          // Sección de comentarios adicionales
          <Card className="border-0 bg-white/90 backdrop-blur-lg shadow-2xl animate-fade-in">
            <CardHeader className="bg-gradient-to-r from-purple-400 to-pink-400 rounded-t-lg">
              <CardTitle className="text-center text-white flex items-center justify-center space-x-3">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <span>Comentarios Adicionales</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                ¿Hay algo más que te gustaría compartir sobre tu bienestar académico?
              </h2>
              <p className="text-gray-600 text-center mb-6">
                Esta información nos ayudará a brindarte recomendaciones más personalizadas (opcional)
              </p>

              <Textarea
                placeholder="Comparte cualquier situación específica, preocupación o contexto adicional que consideres importante..."
                value={additionalComments}
                onChange={(e) => setAdditionalComments(e.target.value)}
                className="min-h-32 border-2 border-gray-200 focus:border-purple-400 rounded-xl text-lg p-4"
              />
            </CardContent>
          </Card>
        )}

        {/* Botones de Navegación */}
        <div className="flex justify-between mt-8">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            variant="outline"
            className="flex items-center space-x-2 px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 bg-transparent"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Anterior</span>
          </Button>

          {currentQuestion < evaluationQuestions.length ? (
            <Button
              onClick={handleNext}
              disabled={!answers[currentQ.id]}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <span>Siguiente</span>
              <ArrowRight className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center space-x-2 px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Procesando...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="h-5 w-5" />
                  <span>Finalizar Evaluación</span>
                </>
              )}
            </Button>
          )}
        </div>

        {/* Información adicional */}
        <div className="mt-8 text-center">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
            <p className="text-sm text-blue-800">
              🔒 <strong>Confidencial:</strong> Tus respuestas son completamente privadas y solo serán compartidas con
              tu supervisor asignado para brindarte el mejor apoyo posible.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  )
}
