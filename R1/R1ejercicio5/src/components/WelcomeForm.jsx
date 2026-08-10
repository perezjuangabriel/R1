import { useState } from 'react'

/**
 * WelcomeForm
 * Formulario controlado: el valor del input "nombre" vive en el estado
 * y se actualiza en cada onChange. Al enviar (onSubmit), se evita la
 * recarga de la página con preventDefault y se guarda el nombre enviado
 * para mostrar el mensaje de bienvenida.
 */
function WelcomeForm() {
  const [nombre, setNombre] = useState('')
  const [nombreEnviado, setNombreEnviado] = useState(null)

  const manejarEnvio = (evento) => {
    evento.preventDefault() // Evita que el formulario recargue la página

    const nombreLimpio = nombre.trim()
    if (nombreLimpio === '') return

    setNombreEnviado(nombreLimpio)
  }

  return (
    <div className="app-card">
      <h1 className="h3 mb-4">Formulario simple</h1>

      <form onSubmit={manejarEnvio} noValidate>
        <label htmlFor="nombre" className="form-label welcome-label">
          Nombre
        </label>
        <input
          id="nombre"
          type="text"
          className="form-control welcome-input mb-3"
          placeholder="Ej: Juan Pérez"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button type="submit" className="btn welcome-btn w-100">
          Saludar
        </button>
      </form>

      {nombreEnviado && (
        <p className="welcome-mensaje mt-4 mb-0 text-center">
          ¡Bienvenido, {nombreEnviado}!
        </p>
      )}
    </div>
  )
}

export default WelcomeForm
