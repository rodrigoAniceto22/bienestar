"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, AlertCircle } from "lucide-react"

interface RescheduleModalProps {
  isOpen: boolean
  onClose: () => void
  evaluation: any
  onConfirm: (newDate: string, reason?: string) => void
}

export function RescheduleModal({ isOpen, onClose, evaluation, onConfirm }: RescheduleModalProps) {
  const [newDate, setNewDate] = useState("")
  const [reason, setReason] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleConfirm = async () => {
    if (!newDate) return
    
    setIsSubmitting(true)
    try {
      await onConfirm(newDate, reason)
      setNewDate("")
      setReason("")
      onClose()
    } catch (error) {
      console.error("Error al reprogramar:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen || !evaluation) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md shadow-2xl animate-in fade-in-0 zoom-in-95">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 rounded-t-lg">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-lg">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                📅 Reprogramar Evaluación
              </span>
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Información de la evaluación actual */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-4 rounded-xl border border-gray-200">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg">
                <Clock className="h-4 w-4 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Evaluación Actual</h4>
                <p className="text-sm text-gray-600">{evaluation.type}</p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <p><strong>Fecha actual:</strong> {evaluation.date}</p>
              <p><strong>Estado:</strong> Programada</p>
            </div>
          </div>

          {/* Nueva fecha */}
          <div className="space-y-2">
            <Label htmlFor="newDate" className="font-medium flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span>📅 Nueva Fecha</span>
            </Label>
            <Input
              id="newDate"
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="h-12 border-2 border-gray-200 focus:border-blue-500 transition-colors rounded-xl"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Motivo */}
          <div className="space-y-2">
            <Label htmlFor="reason" className="font-medium flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-orange-600" />
              <span>📝 Motivo (Opcional)</span>
            </Label>
            <textarea
              id="reason"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Especifica el motivo de la reprogramación..."
              className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          {/* Botones */}
          <div className="flex space-x-3 pt-4">
            <Button
              variant="outline"
              className="flex-1 border-2 border-gray-300 hover:bg-gray-50"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
              onClick={handleConfirm}
              disabled={!newDate || isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Procesando...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Confirmar</span>
                </div>
              )}
            </Button>
          </div>

          {/* Información adicional */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-3 rounded-xl border border-yellow-200">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-yellow-800">
                <p className="font-medium mb-1">💡 Información importante:</p>
                <p>• La nueva fecha debe ser posterior a hoy</p>
                <p>• Se enviará una notificación automática al estudiante</p>
                <p>• Puedes agregar un motivo para el registro</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 