import { useState } from 'react'
import BusinessCard from './components/BusinessCard.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './App.css'

/**
 * App
 * Componente raíz del Ejercicio 2. Los datos de la persona se definen
 * acá (no dentro de BusinessCard) y se envían como props, cumpliendo
 * con la consigna de no escribir los datos dentro del componente de tarjeta.
 * También maneja el tema (claro/oscuro) en el estado.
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
            <BusinessCard
              nombre="Lucía"
              apellido="Martínez"
              profesion="Desarrolladora Frontend"
              imagen="/avatar.svg"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
