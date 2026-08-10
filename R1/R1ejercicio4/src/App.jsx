import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import './App.css'

/**
 * App
 * Componente raíz del Ejercicio 4. Guarda el arreglo de tareas y el tema
 * (claro/oscuro) en el estado (fuente de verdad única), y define las
 * funciones para agregar y alternar tareas, que pasa hacia abajo por props.
 */
function App() {
  const [tareas, setTareas] = useState([])

  // Genera un id único simple basado en un contador incremental
  const [siguienteId, setSiguienteId] = useState(1)

  const [theme, setTheme] = useState('light')
  const alternarTema = () => setTheme((actual) => (actual === 'light' ? 'dark' : 'light'))

  const agregarTarea = (texto) => {
    setTareas((actuales) => [
      ...actuales,
      { id: siguienteId, texto, completada: false },
    ])
    setSiguienteId((actual) => actual + 1)
  }

  const alternarTarea = (id) => {
    setTareas((actuales) =>
      actuales.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    )
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <ThemeToggle theme={theme} onToggle={alternarTema} />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5">
            <div className="app-card">
              <h1 className="h3 mb-3">Lista de tareas</h1>
              <TaskForm onAgregar={agregarTarea} />
              <TaskList tareas={tareas} onToggle={alternarTarea} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
