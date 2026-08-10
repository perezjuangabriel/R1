import Square from './Square.jsx'

/**
 * Board
 * Dibuja el tablero de 3x3 a partir del arreglo de casillas y muestra
 * el estado actual (próximo jugador o ganador). No guarda estado propio:
 * recibe las casillas y delega cada jugada al padre mediante onPlay.
 *
 * Props:
 *  - xIsNext {boolean} true si le toca jugar a "X"
 *  - squares {Array<'X'|'O'|null>} las 9 casillas del tablero
 *  - onPlay  {(nextSquares: Array) => void} entrega el tablero actualizado
 */
function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return
    }
    const nextSquares = squares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'
    onPlay(nextSquares)
  }

  const winner = calculateWinner(squares)
  const esEmpate = !winner && squares.every((casilla) => casilla !== null)

  let estado
  if (winner) {
    estado = `Ganador: ${winner}`
  } else if (esEmpate) {
    estado = 'Empate'
  } else {
    estado = `Siguiente jugador: ${xIsNext ? 'X' : 'O'}`
  }

  return (
    <div className="text-center">
      <p className={`board-status ${winner ? 'board-status-ganador' : ''}`}>
        {estado}
      </p>

      <div className="board-grid">
        {squares.map((value, i) => (
          <Square key={i} value={value} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </div>
  )
}

/**
 * Recorre las combinaciones ganadoras posibles y devuelve "X" u "O"
 * si alguna se completó, o null si todavía no hay ganador.
 */
function calculateWinner(squares) {
  const lineas = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]
  for (const [a, b, c] of lineas) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

export default Board
