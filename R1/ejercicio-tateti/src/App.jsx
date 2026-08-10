import { useState } from 'react'
import Board from './components/Board.jsx'
import MoveHistory from './components/MoveHistory.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './App.css'

/**
 * App
 * Componente raíz del ejercicio Tateti (tres en raya). Guarda el
 * historial de tableros en el estado -en cada jugada se agrega el
 * tablero resultante- y el índice de la jugada actual, lo que permite
 * "viajar en el tiempo" a jugadas anteriores. También maneja el tema
 * (claro/oscuro), igual que el resto de los ejercicios de R1.
 */
function App() {
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]

  const [theme, setTheme] = useState('light')
  const alternarTema = () => setTheme((actual) => (actual === 'light' ? 'dark' : 'light'))

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove)
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <ThemeToggle theme={theme} onToggle={alternarTema} />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6">
            <div className="app-card">
              <h1 className="h3 mb-4 text-center">Tateti</h1>

              <div className="row g-4 align-items-start">
                <div className="col-12 col-sm-7">
                  <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
                </div>
                <div className="col-12 col-sm-5">
                  <MoveHistory history={history} onJumpTo={jumpTo} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
