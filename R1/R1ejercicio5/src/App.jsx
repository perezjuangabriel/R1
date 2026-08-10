import { useState } from 'react'
import WelcomeForm from './components/WelcomeForm.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './App.css'

/**
 * App
 * Componente raíz del Ejercicio 5: centra el formulario de bienvenida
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
          <div className="col-12 col-sm-9 col-md-6 col-lg-4">
            <WelcomeForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
