import { useState } from 'react'
import Contador from './components/Contador.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './App.css'

/**
 * App
 * Componente raíz del Ejercicio 3: centra el componente Contador en pantalla
 * y maneja el tema (claro/oscuro) en el estado.
 */
function App() {
  const [theme, setTheme] = useState('light')
  const alternarTema = () => setTheme((actual) => (actual === 'light' ? 'dark' : 'light'))

  return (
    <div className="app-shell" data-theme={theme}>
      <ThemeToggle theme={theme} onToggle={alternarTema} />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-8 col-md-5 col-lg-4">
            <Contador />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
