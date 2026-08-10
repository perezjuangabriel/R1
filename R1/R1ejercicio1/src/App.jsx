import { useState } from 'react'
import Saludo from './components/Saludo.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './App.css'

/**
 * App
 * Componente raíz del Ejercicio 1.
 * Maneja el tema (claro/oscuro) en el estado y lo aplica como atributo
 * data-theme sobre el contenedor principal, del cual heredan color
 * el resto de los elementos mediante variables CSS.
 */
function App() {
  const [theme, setTheme] = useState('light')
  const alternarTema = () => setTheme((actual) => (actual === 'light' ? 'dark' : 'light'))

  return (
    <div className="app-shell" data-theme={theme}>
      <ThemeToggle theme={theme} onToggle={alternarTema} />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <Saludo />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
