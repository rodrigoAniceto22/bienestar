"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Heart,
  Target,
  CheckCircle,
  Sparkles,
  Plus,
  Eye,
  Edit,
  Trash2,
  Save,
  X,
  BarChart3,
  Award,
  Moon,
  Sun,
  User,
  LogOut,
  MessageCircle,
  Settings,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

// Datos de ejemplo para metas
const initialGoals = [
  {
    id: 1,
    title: "Reducir nivel de estrés",
    description: "Disminuir mi nivel de estrés académico del 65% al 40% en las próximas 4 semanas",
    targetValue: 40,
    currentValue: 65,
    startValue: 65,
    deadline: "2024-02-15",
    category: "bienestar",
    status: "en_progreso",
    createdAt: "2024-01-15",
    strategies: [
      "Practicar técnicas de respiración diariamente",
      "Organizar mejor mi tiempo de estudio",
      "Hacer ejercicio 3 veces por semana",
    ],
  },
  {
    id: 2,
    title: "Mejorar manejo del tiempo",
    description: "Aumentar mi eficiencia en el manejo del tiempo del 30% al 70%",
    targetValue: 70,
    currentValue: 45,
    startValue: 30,
    deadline: "2024-02-28",
    category: "productividad",
    status: "en_progreso",
    createdAt: "2024-01-10",
    strategies: [
      "Usar técnica Pomodoro",
      "Crear horarios de estudio estructurados",
      "Eliminar distracciones durante el estudio",
    ],
  },
  {
    id: 3,
    title: "Aumentar apoyo social",
    description: "Fortalecer mi red de apoyo social y participar más en actividades grupales",
    targetValue: 85,
    currentValue: 70,
    startValue: 60,
    deadline: "2024-03-15",
    category: "social",
    status: "completado",
    createdAt: "2024-01-01",
    strategies: [
      "Unirme a grupos de estudio",
      "Participar en actividades extracurriculares",
      "Mantener contacto regular con amigos y familia",
    ],
  },
]

export default function ProgressPage() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [goals, setGoals] = useState(initialGoals)
  const [selectedGoal, setSelectedGoal] = useState(null)
  const [isCreatingGoal, setIsCreatingGoal] = useState(false)
  const [isEditingGoal, setIsEditingGoal] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    targetValue: 50,
    currentValue: 0,
    deadline: "",
    category: "bienestar",
    strategies: [""],
  })

  // Cargar preferencia de modo oscuro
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

  const handleGoalClick = (goal) => {
    setSelectedGoal(goal)
  }

  const handleEditGoal = (goal) => {
    console.log("Editando meta:", goal)
    setEditingGoal({ ...goal })
    setIsEditingGoal(true)
    alert("📝 Abriendo editor de meta...")
  }

  const handleSaveEdit = () => {
    if (!editingGoal.title || !editingGoal.description || !editingGoal.deadline) {
      alert("⚠️ Por favor completa todos los campos obligatorios")
      return
    }

    const updatedGoals = goals.map(goal => 
      goal.id === editingGoal.id ? editingGoal : goal
    )
    setGoals(updatedGoals)
    setIsEditingGoal(false)
    setEditingGoal(null)
    alert("✅ Meta actualizada exitosamente")
  }

  const handleCancelEdit = () => {
    setIsEditingGoal(false)
    setEditingGoal(null)
  }

  const handleCreateGoal = () => {
    if (!newGoal.title || !newGoal.description || !newGoal.deadline) {
      alert("⚠️ Por favor completa todos los campos obligatorios")
      return
    }

    const goal = {
      id: goals.length + 1,
      ...newGoal,
      startValue: newGoal.currentValue,
      status: "en_progreso",
      createdAt: new Date().toISOString().split("T")[0],
      strategies: newGoal.strategies.filter((s) => s.trim() !== ""),
    }

    setGoals([...goals, goal])
    setIsCreatingGoal(false)
    setNewGoal({
      title: "",
      description: "",
      targetValue: 50,
      currentValue: 0,
      deadline: "",
      category: "bienestar",
      strategies: [""],
    })
    alert("✅ Meta creada exitosamente")
  }

  const addStrategy = () => {
    setNewGoal({
      ...newGoal,
      strategies: [...newGoal.strategies, ""],
    })
  }

  const updateStrategy = (index, value) => {
    const updatedStrategies = [...newGoal.strategies]
    updatedStrategies[index] = value
    setNewGoal({
      ...newGoal,
      strategies: updatedStrategies,
    })
  }

  const removeStrategy = (index) => {
    const updatedStrategies = newGoal.strategies.filter((_, i) => i !== index)
    setNewGoal({
      ...newGoal,
      strategies: updatedStrategies,
    })
  }

  const getProgressPercentage = (goal) => {
    if (goal.targetValue === goal.startValue) return 100
    return Math.max(
      0,
      Math.min(100, ((goal.currentValue - goal.startValue) / (goal.targetValue - goal.startValue)) * 100),
    )
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case "bienestar":
        return "🧠"
      case "productividad":
        return "⏰"
      case "social":
        return "🤝"
      case "academico":
        return "📚"
      default:
        return "🎯"
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "bienestar":
        return "from-blue-500 to-cyan-500"
      case "productividad":
        return "from-purple-500 to-pink-500"
      case "social":
        return "from-green-500 to-emerald-500"
      case "academico":
        return "from-orange-500 to-red-500"
      default:
        return "from-gray-500 to-gray-600"
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "completado":
        return <Badge className="bg-gradient-to-r from-green-400 to-green-500 text-white">✅ Completado</Badge>
      case "en_progreso":
        return <Badge className="bg-gradient-to-r from-blue-400 to-blue-500 text-white">🔄 En Progreso</Badge>
      case "pausado":
        return <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white">⏸️ Pausado</Badge>
      default:
        return <Badge className="bg-gradient-to-r from-gray-400 to-gray-500 text-white">❓ Desconocido</Badge>
    }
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

      {/* Modal para detalles de meta */}
      {selectedGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-3xl bg-white dark:bg-gray-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${getCategoryColor(selectedGoal.category)}`}>
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <span>{selectedGoal.title}</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedGoal(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">📝 Descripción</h4>
                    <p className="text-gray-600 dark:text-gray-400">{selectedGoal.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">📊 Progreso</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Valor inicial: {selectedGoal.startValue}%</span>
                        <span>Valor actual: {selectedGoal.currentValue}%</span>
                        <span>Meta: {selectedGoal.targetValue}%</span>
                      </div>
                      <Progress value={getProgressPercentage(selectedGoal)} className="h-3" />
                      <div className="text-center text-sm font-medium">
                        {Math.round(getProgressPercentage(selectedGoal))}% completado
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">📅 Información</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Categoría:</span>
                        <span>
                          {getCategoryIcon(selectedGoal.category)} {selectedGoal.category}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estado:</span>
                        <span>{getStatusBadge(selectedGoal.status)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Fecha límite:</span>
                        <span>{new Date(selectedGoal.deadline).toLocaleDateString("es-ES")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Creada:</span>
                        <span>{new Date(selectedGoal.createdAt).toLocaleDateString("es-ES")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">🎯 Estrategias</h4>
                <div className="space-y-2">
                  {selectedGoal.strategies.map((strategy, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{strategy}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={() => handleEditGoal(selectedGoal)}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Editar Meta
                </Button>
                <Button
                  onClick={() => {
                    if (confirm("¿Estás seguro de que quieres eliminar esta meta?")) {
                      setGoals(goals.filter((g) => g.id !== selectedGoal.id))
                      setSelectedGoal(null)
                      alert("🗑️ Meta eliminada")
                    }
                  }}
                  variant="outline"
                  className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Eliminar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal para crear nueva meta */}
      {isCreatingGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl bg-white dark:bg-gray-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-blue-500">
                    <Plus className="h-6 w-6 text-white" />
                  </div>
                  <span>Establecer Nueva Meta</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsCreatingGoal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="font-medium">
                    🎯 Título de la Meta *
                  </Label>
                  <Input
                    id="title"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                    placeholder="Ej: Reducir nivel de estrés"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="font-medium">
                    📝 Descripción *
                  </Label>
                  <Textarea
                    id="description"
                    value={newGoal.description}
                    onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                    placeholder="Describe tu meta de manera específica y medible..."
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="currentValue" className="font-medium">
                      📊 Valor Actual (%)
                    </Label>
                    <Input
                      id="currentValue"
                      type="number"
                      min="0"
                      max="100"
                      value={newGoal.currentValue}
                      onChange={(e) => setNewGoal({ ...newGoal, currentValue: Number.parseInt(e.target.value) || 0 })}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="targetValue" className="font-medium">
                      🎯 Valor Meta (%)
                    </Label>
                    <Input
                      id="targetValue"
                      type="number"
                      min="0"
                      max="100"
                      value={newGoal.targetValue}
                      onChange={(e) => setNewGoal({ ...newGoal, targetValue: Number.parseInt(e.target.value) || 50 })}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="deadline" className="font-medium">
                      📅 Fecha Límite *
                    </Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={newGoal.deadline}
                      onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                      min={new Date().toISOString().split("T")[0]}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="category" className="font-medium">
                    🏷️ Categoría
                  </Label>
                  <select
                    id="category"
                    value={newGoal.category}
                    onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                    className="w-full mt-1 p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="bienestar">🧠 Bienestar Emocional</option>
                    <option value="productividad">⏰ Productividad</option>
                    <option value="social">🤝 Apoyo Social</option>
                    <option value="academico">📚 Académico</option>
                  </select>
                </div>

                <div>
                  <Label className="font-medium">🎯 Estrategias para Lograr la Meta</Label>
                  <div className="space-y-2 mt-2">
                    {newGoal.strategies.map((strategy, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Input
                          value={strategy}
                          onChange={(e) => updateStrategy(index, e.target.value)}
                          placeholder={`Estrategia ${index + 1}...`}
                          className="flex-1"
                        />
                        {newGoal.strategies.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeStrategy(index)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addStrategy}
                      className="w-full bg-transparent"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Agregar Estrategia
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button onClick={() => setIsCreatingGoal(false)} variant="outline" className="flex-1">
                  Cancelar
                </Button>
                <Button
                  onClick={handleCreateGoal}
                  className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Crear Meta
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal para editar meta */}
      {isEditingGoal && editingGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl bg-white dark:bg-gray-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
                    <Edit className="h-6 w-6 text-white" />
                  </div>
                  <span>Editar Meta</span>
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCancelEdit}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-title" className="font-medium">
                    🎯 Título de la Meta *
                  </Label>
                  <Input
                    id="edit-title"
                    value={editingGoal.title}
                    onChange={(e) => setEditingGoal({ ...editingGoal, title: e.target.value })}
                    placeholder="Ej: Reducir nivel de estrés"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="edit-description" className="font-medium">
                    📝 Descripción *
                  </Label>
                  <Textarea
                    id="edit-description"
                    value={editingGoal.description}
                    onChange={(e) => setEditingGoal({ ...editingGoal, description: e.target.value })}
                    placeholder="Describe tu meta de manera específica y medible..."
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="edit-currentValue" className="font-medium">
                      📊 Valor Actual (%)
                    </Label>
                    <Input
                      id="edit-currentValue"
                      type="number"
                      min="0"
                      max="100"
                      value={editingGoal.currentValue}
                      onChange={(e) => setEditingGoal({ ...editingGoal, currentValue: Number.parseInt(e.target.value) || 0 })}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="edit-targetValue" className="font-medium">
                      🎯 Valor Meta (%)
                    </Label>
                    <Input
                      id="edit-targetValue"
                      type="number"
                      min="0"
                      max="100"
                      value={editingGoal.targetValue}
                      onChange={(e) => setEditingGoal({ ...editingGoal, targetValue: Number.parseInt(e.target.value) || 0 })}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="edit-deadline" className="font-medium">
                      📅 Fecha Límite *
                    </Label>
                    <Input
                      id="edit-deadline"
                      type="date"
                      value={editingGoal.deadline}
                      onChange={(e) => setEditingGoal({ ...editingGoal, deadline: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="edit-category" className="font-medium">
                    📂 Categoría
                  </Label>
                  <select
                    id="edit-category"
                    value={editingGoal.category}
                    onChange={(e) => setEditingGoal({ ...editingGoal, category: e.target.value })}
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="bienestar">🧠 Bienestar</option>
                    <option value="productividad">⏰ Productividad</option>
                    <option value="social">🤝 Social</option>
                    <option value="academico">📚 Académico</option>
                  </select>
                </div>

                <div>
                  <Label className="font-medium">📋 Estrategias</Label>
                  <div className="space-y-2 mt-2">
                    {editingGoal.strategies.map((strategy, index) => (
                      <div key={index} className="flex space-x-2">
                        <Input
                          value={strategy}
                          onChange={(e) => {
                            const updatedStrategies = [...editingGoal.strategies]
                            updatedStrategies[index] = e.target.value
                            setEditingGoal({ ...editingGoal, strategies: updatedStrategies })
                          }}
                          placeholder={`Estrategia ${index + 1}`}
                          className="flex-1"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const updatedStrategies = editingGoal.strategies.filter((_, i) => i !== index)
                            setEditingGoal({ ...editingGoal, strategies: updatedStrategies })
                          }}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditingGoal({
                          ...editingGoal,
                          strategies: [...editingGoal.strategies, ""]
                        })
                      }}
                      className="w-full"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Agregar Estrategia
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button onClick={handleCancelEdit} variant="outline" className="flex-1">
                  Cancelar
                </Button>
                <Button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Guardar Cambios
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Navbar */}
      <nav
        className={`${darkMode ? "bg-gray-800/90 border-gray-700/50" : "bg-white/90 border-gray-200/50"} backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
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
              <div className="hidden md:ml-8 md:flex md:space-x-8">
                <Link
                  href="/dashboard"
                  className={`${darkMode ? "text-gray-300 hover:text-white" : "text-gray-500 hover:text-gray-700"} px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300`}
                >
                  📊 Dashboard
                </Link>
                <Link
                  href="/evaluations"
                  className={`${darkMode ? "text-gray-300 hover:text-white" : "text-gray-500 hover:text-gray-700"} px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300`}
                >
                  📝 Evaluaciones
                </Link>
                <Link
                  href="/progress"
                  className="text-blue-600 border-b-2 border-blue-600 px-1 pt-1 pb-4 text-sm font-semibold flex items-center space-x-1"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span>Mi Progreso</span>
                </Link>
              </div>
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

              {/* Perfil */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`${darkMode ? "hover:bg-gray-700" : "hover:bg-green-50"} transition-colors`}
                  >
                    <User className={`h-4 w-4 ${darkMode ? "text-gray-300" : "text-green-600"}`} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>María González</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/profile")}>
                    <User className="h-4 w-4 mr-2" />
                    Mi Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/settings")}>
                    <Settings className="h-4 w-4 mr-2" />
                    Configuración
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/chat")}>
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat con Supervisor
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/login")} className="text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Cerrar Sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header de la página */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-xl">
                <Target className="h-6 w-6 text-white animate-pulse" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Mi Progreso 📊
              </h1>
            </div>
            <Button
              onClick={() => setIsCreatingGoal(true)}
              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Plus className="h-4 w-4 mr-2" />🎯 Establecer Nueva Meta
            </Button>
          </div>
          <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            🎯 Seguimiento de tus metas de bienestar académico y personal
          </p>
        </div>

        <Tabs defaultValue="goals" className="space-y-6">
          <TabsList
            className={`grid w-full grid-cols-2 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0`}
          >
            <TabsTrigger
              value="goals"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              🎯 Metas
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              📈 Análisis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="goals" className="space-y-6">
            {/* Resumen de metas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card
                className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-green-50 to-emerald-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {goals.filter((g) => g.status === "completado").length}
                  </div>
                  <div className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} font-medium`}>
                    ✅ Metas Completadas
                  </div>
                </CardContent>
              </Card>

              <Card
                className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-blue-50 to-cyan-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {goals.filter((g) => g.status === "en_progreso").length}
                  </div>
                  <div className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} font-medium`}>
                    🔄 En Progreso
                  </div>
                </CardContent>
              </Card>

              <Card
                className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-gradient-to-br from-purple-50 to-pink-50"} hover:shadow-xl transition-all duration-300 hover:scale-105`}
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {Math.round(goals.reduce((acc, goal) => acc + getProgressPercentage(goal), 0) / goals.length) || 0}%
                  </div>
                  <div className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"} font-medium`}>
                    📊 Progreso Promedio
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Lista de metas */}
            <div className="space-y-6">
              {goals.map((goal) => (
                <Card
                  key={goal.id}
                  className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer`}
                  onClick={() => handleGoalClick(goal)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4 flex-1">
                        <div
                          className={`p-3 rounded-2xl bg-gradient-to-r ${getCategoryColor(goal.category)} shadow-lg`}
                        >
                          <Target className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className={`font-bold text-xl ${darkMode ? "text-white" : "text-gray-800"}`}>
                              {getCategoryIcon(goal.category)} {goal.title}
                            </h3>
                            {getStatusBadge(goal.status)}
                          </div>
                          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} mb-4 leading-relaxed`}>
                            {goal.description}
                          </p>

                          <div className="space-y-3">
                            <div className="flex justify-between text-sm font-medium">
                              <span>Progreso: {Math.round(getProgressPercentage(goal))}%</span>
                              <span>Meta: {goal.targetValue}%</span>
                            </div>
                            <Progress value={getProgressPercentage(goal)} className="h-3" />

                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center space-x-4">
                                <span className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                                  📅 Límite: {new Date(goal.deadline).toLocaleDateString("es-ES")}
                                </span>
                                <span className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                                  🎯 {goal.strategies.length} estrategias
                                </span>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                className="hover:scale-105 transition-all duration-300 bg-transparent"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleGoalClick(goal)
                                }}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                Ver Detalles
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {goals.length === 0 && (
                <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
                  <CardContent className="p-12 text-center">
                    <div className="bg-gradient-to-r from-gray-400 to-gray-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Target className="h-10 w-10 text-white" />
                    </div>
                    <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-4`}>
                      No tienes metas establecidas
                    </h3>
                    <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} mb-6 max-w-md mx-auto`}>
                      🎯 Comienza estableciendo tu primera meta de bienestar académico para hacer seguimiento a tu
                      progreso
                    </p>
                    <Button
                      onClick={() => setIsCreatingGoal(true)}
                      className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      <Plus className="h-4 w-4 mr-2" />🎯 Establecer Primera Meta
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card className={`border-0 ${darkMode ? "bg-gray-800/80" : "bg-white/80"} backdrop-blur-sm shadow-xl`}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-white" />
                  </div>
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    📈 Análisis de Progreso
                  </span>
                </CardTitle>
                <CardDescription className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                  Visualización detallada de tu evolución en diferentes áreas
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <div className="bg-gradient-to-r from-blue-400 to-purple-400 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <BarChart3 className="h-10 w-10 text-white" />
                  </div>
                  <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-800"} mb-4`}>
                    Análisis Avanzado
                  </h3>
                  <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} max-w-md mx-auto`}>
                    📊 Esta sección mostrará gráficos detallados de tu progreso, tendencias y comparativas una vez que
                    tengas más datos de evaluaciones y metas.
                  </p>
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
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  )
}
