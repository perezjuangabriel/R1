import { useState } from 'react'

/**
 * Contador
 * Mantiene un valor numérico en el estado local y expone dos botones
 * para incrementarlo o decrementarlo. Todo el estado vive acá, aislado
 * del resto de la aplicación.
 */
function Contador() {
  const [valor, setValor] = useState(0)

  const incrementar = () => setValor((actual) => actual + 1)
  const decrementar = () => setValor((actual) => actual - 1)

  return (
    <div className="app-card text-center">
      <h1 className="h3 mb-4">Contador</h1>

      <p className={`contador-valor ${valor < 0 ? 'contador-negativo' : ''}`}>
        {valor}
      </p>

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          type="button"
          className="btn btn-outline-danger contador-btn"
          onClick={decrementar}
          aria-label="Decrementar contador"
        >
          −
        </button>
        <button
          type="button"
          className="btn contador-btn contador-btn-primary"
          onClick={incrementar}
          aria-label="Incrementar contador"
        >
          +
        </button>
      </div>
    </div>
  )
}

export default Contador
