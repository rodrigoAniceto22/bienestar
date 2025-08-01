"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Heart,
  Users,
  Shield,
  Settings,
  BarChart3,
  TrendingUp,
  Database,
  Server,
  Bell,
  User,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Sparkles,
  UserCircle,
  Eye,
} from "lucide-react"
import Link from "next/link"

// Datos de ejemplo para el administrador
const adminData = {
  name: "Dr. Ana Martínez",
  role: "Administrador del Sistema",
  totalUsers: 156,
  totalSupervisors: 8,
  totalStudents: 148,
  systemHealth: 98,
  activeAlerts: 3,
}

const systemStats = {
  evaluationsToday: 45,
  averageResponseTime: "1.2s",
  uptime: "99.9%",
  storageUsed: "2.3GB",
  activeConnections: 89,
}

const usersData = [
  {
    id: 1,
    name: "Dr. Carlos Mendoza",
    email: "carlos.mendoza@upn.edu.pe",
    role: "supervisor",
    status: "active",
    lastLogin: "2024-01-16 09:30",
    assignedStudents: 24,
  },
  {
    id: 2,
    name: "María González",
    email: "maria.gonzalez@upn.edu.pe",
    role: "student",
    status: "active",
    lastLogin: "2024-01-16 14:15",
    program: "Ingeniería de Sistemas",
  },
  {
    id: 3,
    name: "Dr. Sofia Vargas",
    email: "sofia.vargas@upn.edu.pe",
    role: "supervisor",
    status: "inactive",
    lastLogin: "2024-01-10 16:45",
    assignedStudents: 18,
  },
  {
    id: 4,
    name: "Carlos Ruiz",
    email: "carlos.ruiz@upn.edu.pe",
    role: "student",
    status: "active",
    lastLogin: "2024-01-16 11:20",
    program: "Administración",
  },
]

const systemAlerts = [
  {
    id: 1,
    type: "performance",
    message: "Alto uso de CPU detectado en el servidor principal",
    severity: "medium",
    time: "Hace 15 min",
  },
  {
    id: 2,
    type: "security",
    message: "Intento de acceso no autorizado bloqueado",
    severity: "high",
    time: "Hace 1 hora",
  },
  {
    id: 3,
    type: "backup",
    message: "Respaldo automático completado exitosamente",
    severity: "low",
    time: "Hace 3 horas",
  },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("todos")

  const handleLogout = () => {
    router.push("/login")
  }

  const filteredUsers = usersData.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterRole === "todos" || user.role === filterRole

    return matchesSearch && matchesFilter
  })

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-gradient-to-r from-purple-500 to-purple-600 text-white"
      case "supervisor":
        return "bg-gradient-to-r from-green-500 to-green-600 text-white"
      case "student":
        return "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "active" ? "bg-green-500" : "bg-gray-400"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-green-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Navbar del Admin */}
      <nav className="bg-white/90 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-2xl blur-lg opacity-75"></div>
                  <div className="relative bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-2xl">
                    <Heart className="h-6 w-6 text-white animate-pulse" />
                  </div>
                  <Sparkles className="h-4 w-4 text-yellow-400 absolute -top-1 -right-1 animate-bounce" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  BienEstar
                </span>
              </Link>
              <div className="hidden md:ml-8 md:flex md:space-x-8">
                <Link
                  href="/admin"
                  className="text-purple-600 border-b-2 border-purple-600 px-1 pt-1 pb-4 text-sm font-semibold flex items-center space-x-1"
                >
                  <Settings className="h-4 w-4" />
                  <span>Panel Admin</span>
                </Link>
                <Link
                  href="/admin/system"
                  className="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300"
                >
                  🖥️ Sistema
                </Link>
                <Link
                  href="/admin/reports"
                  className="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium transition-colors hover:scale-105 duration-300"
                >
                  📊 Reportes
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Notificaciones del sistema */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:bg-purple-50 transition-colors relative">
                    <Bell className="h-4 w-4 text-purple-600" />
                    {systemAlerts.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                        {systemAlerts.length}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-80" align="end">
                  <DropdownMenuLabel>🚨 Alertas del Sistema</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {systemAlerts.map((alert) => (
                    <DropdownMenuItem key={alert.id} className="flex flex-col items-start p-4 cursor-pointer">
                      <div className="flex items-start space-x-3 w-full">
                        <div
                          className={`p-2 rounded-lg ${
                            alert.severity === "high"
                              ? "bg-red-100"
                              : alert.severity === "medium"
                                ? "bg-yellow-100"
                                : "bg-green-100"
                          }`}
                        >
                          {alert.severity === "high" ? (
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                          ) : alert.severity === "medium" ? (
                            <Clock className="h-4 w-4 text-yellow-600" />
                          ) : (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm capitalize">{alert.type}</p>
                          <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{alert.time}</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Perfil */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:bg-blue-50 transition-colors">
                    <User className="h-4 w-4 text-blue-600" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel className="flex items-center space-x-2">
                    <UserCircle className="h-4 w-4" />
                    <span>{adminData.name}</span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="h-4 w-4 mr-2" />
                    Mi Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="h-4 w-4 mr-2" />
                    Configuración
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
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
        {/* Header de bienvenida */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-xl">
              <Settings className="h-6 w-6 text-white animate-pulse" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Panel de Administración 👨‍💻
            </h1>
          </div>
          <p className="text-lg text-gray-600">
            🌟 Bienvenido, {adminData.name}. Gestiona usuarios, supervisa el sistema y configura la plataforma.
          </p>
        </div>

        {/* Cards de resumen del sistema */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">👥 Total Usuarios</CardTitle>
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-2 rounded-lg">
                <Users className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">{adminData.totalUsers}</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">📊 En la plataforma</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-green-50 to-green-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">👨‍⚕️ Supervisores</CardTitle>
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-2 rounded-lg">
                <Shield className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{adminData.totalSupervisors}</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">🔍 Activos</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">🎓 Estudiantes</CardTitle>
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg">
                <User className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{adminData.totalStudents}</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">📚 Registrados</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-orange-50 to-orange-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">🖥️ Salud del Sistema</CardTitle>
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-2 rounded-lg">
                <Activity className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{adminData.systemHealth}%</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">✅ Operativo</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-red-50 to-red-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">🚨 Alertas</CardTitle>
              <div className="bg-gradient-to-r from-red-500 to-red-600 p-2 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-white animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{adminData.activeAlerts}</div>
              <p className="text-xs text-gray-600 mt-2 font-medium">⚠️ Pendientes</p>
            </CardContent>
          </Card>
        </div>

        {/* Contenido principal */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm p-1 rounded-2xl shadow-lg border-0">
            <TabsTrigger
              value="users"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              👥 Usuarios
            </TabsTrigger>
            <TabsTrigger
              value="system"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              🖥️ Sistema
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              📊 Análisis
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white transition-all duration-300 rounded-xl font-medium"
            >
              ⚙️ Configuración
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6">
            {/* Filtros y búsqueda */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Buscar usuarios por nombre o email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-2 border-gray-200 focus:border-purple-500 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="border-2 border-gray-200 hover:bg-gray-50 bg-transparent">
                          <Filter className="h-4 w-4 mr-2" />
                          Filtrar por Rol
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => setFilterRole("todos")}>Todos los roles</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterRole("admin")}>🔧 Administradores</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterRole("supervisor")}>
                          👨‍⚕️ Supervisores
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterRole("student")}>🎓 Estudiantes</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Nuevo Usuario
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lista de usuarios */}
            <div className="grid gap-6">
              {filteredUsers.map((user) => (
                <Card
                  key={user.id}
                  className="border-0 bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-blue-400 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div
                            className={`absolute -bottom-1 -right-1 w-5 h-5 ${getStatusColor(user.status)} rounded-full border-2 border-white`}
                          ></div>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
                          <p className="text-gray-600">{user.email}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge className={getRoleColor(user.role)}>
                              {user.role === "admin"
                                ? "🔧 ADMIN"
                                : user.role === "supervisor"
                                  ? "👨‍⚕️ SUPERVISOR"
                                  : "🎓 ESTUDIANTE"}
                            </Badge>
                            <span className="text-sm text-gray-600">Último acceso: {user.lastLogin}</span>
                          </div>
                          {user.role === "supervisor" && (
                            <p className="text-sm text-green-600 mt-1">
                              👥 {user.assignedStudents} estudiantes asignados
                            </p>
                          )}
                          {user.role === "student" && user.program && (
                            <p className="text-sm text-blue-600 mt-1">📚 {user.program}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col space-y-2">
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Ver Perfil
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-green-300 text-green-600 hover:bg-green-50 bg-transparent"
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Eliminar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Estadísticas del sistema */}
              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                      <Server className="h-6 w-6 text-white" />
                    </div>
                    <span>🖥️ Estado del Sistema</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Activity className="h-5 w-5 text-green-600" />
                        <span className="font-medium">Tiempo de Actividad</span>
                      </div>
                      <span className="text-2xl font-bold text-green-600">{systemStats.uptime}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-blue-600" />
                        <span className="font-medium">Tiempo de Respuesta</span>
                      </div>
                      <span className="text-2xl font-bold text-blue-600">{systemStats.averageResponseTime}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Database className="h-5 w-5 text-purple-600" />
                        <span className="font-medium">Almacenamiento Usado</span>
                      </div>
                      <span className="text-2xl font-bold text-purple-600">{systemStats.storageUsed}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5 text-orange-600" />
                        <span className="font-medium">Conexiones Activas</span>
                      </div>
                      <span className="text-2xl font-bold text-orange-600">{systemStats.activeConnections}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Alertas del sistema */}
              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 p-2 rounded-lg">
                      <AlertTriangle className="h-6 w-6 text-white animate-pulse" />
                    </div>
                    <span>🚨 Alertas del Sistema</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {systemAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className={`p-4 rounded-xl border-l-4 ${
                          alert.severity === "high"
                            ? "bg-red-50 border-red-500"
                            : alert.severity === "medium"
                              ? "bg-yellow-50 border-yellow-500"
                              : "bg-green-50 border-green-500"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3">
                            <div
                              className={`p-2 rounded-lg ${
                                alert.severity === "high"
                                  ? "bg-red-100"
                                  : alert.severity === "medium"
                                    ? "bg-yellow-100"
                                    : "bg-green-100"
                              }`}
                            >
                              {alert.severity === "high" ? (
                                <AlertTriangle className="h-5 w-5 text-red-600" />
                              ) : alert.severity === "medium" ? (
                                <Clock className="h-5 w-5 text-yellow-600" />
                              ) : (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800 capitalize">{alert.type}</h4>
                              <p className="text-gray-600 text-sm mt-1">{alert.message}</p>
                              <p className="text-gray-500 text-xs mt-2">{alert.time}</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Resolver
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <span>📈 Uso de la Plataforma</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                      <div className="text-3xl font-bold text-blue-600">{systemStats.evaluationsToday}</div>
                      <div className="text-sm text-gray-600">Evaluaciones hoy</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                      <div className="text-3xl font-bold text-green-600">89%</div>
                      <div className="text-sm text-gray-600">Tasa de participación</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl">
                      <div className="text-3xl font-bold text-purple-600">4.8</div>
                      <div className="text-sm text-gray-600">Satisfacción promedio</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                      <BarChart3 className="h-6 w-6 text-white" />
                    </div>
                    <span>📊 Distribución de Usuarios</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                      <span className="font-medium">🎓 Estudiantes</span>
                      <span className="text-2xl font-bold text-blue-600">{adminData.totalStudents}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                      <span className="font-medium">👨‍⚕️ Supervisores</span>
                      <span className="text-2xl font-bold text-green-600">{adminData.totalSupervisors}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
                      <span className="font-medium">🔧 Administradores</span>
                      <span className="text-2xl font-bold text-purple-600">2</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
                      <Activity className="h-6 w-6 text-white" />
                    </div>
                    <span>⚡ Rendimiento</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl">
                      <div className="text-3xl font-bold text-green-600">98%</div>
                      <div className="text-sm text-gray-600">Disponibilidad</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl">
                      <div className="text-3xl font-bold text-blue-600">1.2s</div>
                      <div className="text-sm text-gray-600">Tiempo de carga</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl">
                      <div className="text-3xl font-bold text-orange-600">0.1%</div>
                      <div className="text-sm text-gray-600">Tasa de error</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <div className="grid gap-6">
              <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-t-lg">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-orange-500 to-yellow-500 p-2 rounded-lg">
                      <Settings className="h-6 w-6 text-white" />
                    </div>
                    <span>⚙️ Configuración del Sistema</span>
                  </CardTitle>
                  <CardDescription>Ajusta los parámetros generales de la plataforma</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="font-bold text-lg text-gray-800">🔧 Configuración General</h3>
                      <div className="space-y-3">
                        <Button className="w-full justify-start bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                          <Settings className="h-4 w-4 mr-2" />
                          Configurar Notificaciones
                        </Button>
                        <Button className="w-full justify-start bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                          <Database className="h-4 w-4 mr-2" />
                          Gestionar Base de Datos
                        </Button>
                        <Button className="w-full justify-start bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                          <Shield className="h-4 w-4 mr-2" />
                          Configurar Seguridad
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="font-bold text-lg text-gray-800">📊 Mantenimiento</h3>
                      <div className="space-y-3">
                        <Button className="w-full justify-start bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                          <Download className="h-4 w-4 mr-2" />
                          Exportar Datos
                        </Button>
                        <Button className="w-full justify-start bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700">
                          <Upload className="h-4 w-4 mr-2" />
                          Importar Datos
                        </Button>
                        <Button className="w-full justify-start bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700">
                          <Activity className="h-4 w-4 mr-2" />
                          Limpiar Cache
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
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
