import TaskItem from './TaskItem.jsx'

/**
 * TaskList
 * Recorre el arreglo de tareas y renderiza un TaskItem por cada una.
 * Muestra un mensaje cuando la lista está vacía.
 *
 * Props:
 *  - tareas   {Array<{id:number, texto:string, completada:boolean}>}
 *  - onToggle {(id: number) => void}
 */
function TaskList({ tareas, onToggle }) {
  if (tareas.length === 0) {
    return <p className="text-center task-lista-vacia">Todavía no agregaste tareas.</p>
  }

  return (
    <ul className="list-group task-list">
      {tareas.map((tarea) => (
        <TaskItem key={tarea.id} tarea={tarea} onToggle={onToggle} />
      ))}
    </ul>
  )
}

export default TaskList
