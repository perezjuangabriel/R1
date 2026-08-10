import { useState } from 'react'

/**
 * TaskForm
 * Maneja el input de texto para escribir una nueva tarea. El valor del
 * input vive en el estado local del formulario; al enviar, delega la
 * creación de la tarea al padre mediante onAgregar y limpia el campo.
 *
 * Props:
 *  - onAgregar {(texto: string) => void}
 */
function TaskForm({ onAgregar }) {
  const [texto, setTexto] = useState('')

  const manejarEnvio = (evento) => {
    evento.preventDefault()

    const textoLimpio = texto.trim()
    if (textoLimpio === '') return // No permitir tareas vacías

    onAgregar(textoLimpio)
    setTexto('') // Limpiar el input después de agregar
  }

  return (
    <form className="d-flex gap-2 mb-4" onSubmit={manejarEnvio}>
      <input
        type="text"
        className="form-control task-input"
        placeholder="Escribí una nueva tarea..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        aria-label="Nueva tarea"
      />
      <button type="submit" className="btn task-btn-agregar flex-shrink-0">
        Agregar
      </button>
    </form>
  )
}

export default TaskForm
