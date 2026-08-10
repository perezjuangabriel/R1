/**
 * Square
 * Una casilla individual del tablero. Es un componente "tonto": solo
 * muestra su valor ("X", "O" o vacío) y avisa al padre cuando se hace
 * click, sin manejar lógica de juego.
 *
 * Props:
 *  - value        {'X' | 'O' | null} valor actual de la casilla
 *  - onSquareClick {() => void} callback al hacer click
 */
function Square({ value, onSquareClick }) {
  return (
    <button
      className={`square ${value ? `square-${value}` : ''}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  )
}

export default Square
