/**
 * MoveHistory
 * Muestra la lista de jugadas realizadas y permite volver a cualquier
 * punto anterior de la partida.
 *
 * Props:
 *  - history {Array} historial de tableros (uno por jugada)
 *  - onJumpTo {(move: number) => void} vuelve a la jugada indicada
 */
function MoveHistory({ history, onJumpTo }) {
  return (
    <ol className="move-history">
      {history.map((_, move) => {
        const descripcion = move > 0 ? `Ir a la jugada #${move}` : 'Ir al inicio del juego'
        return (
          <li key={move}>
            <button className="move-history-btn" onClick={() => onJumpTo(move)}>
              {descripcion}
            </button>
          </li>
        )
      })}
    </ol>
  )
}

export default MoveHistory
