/**
 * TaskItem
 * Representa una única tarea de la lista. Es un componente "tonto":
 * no maneja estado propio, solo muestra los datos que recibe y avisa
 * al padre (mediante onToggle) cuando el usuario la marca/desmarca.
 *
 * Props:
 *  - tarea    {{ id: number, texto: string, completada: boolean }}
 *  - onToggle {(id: number) => void} callback al hacer click en la tarea
 */
function TaskItem({ tarea, onToggle }) {
  return (
    <li
      className={`list-group-item task-item d-flex align-items-center gap-3 ${
        tarea.completada ? 'task-item-completada' : ''
      }`}
      onClick={() => onToggle(tarea.id)}
      role="button"
    >
      <input
        type="checkbox"
        className="form-check-input task-checkbox flex-shrink-0"
        checked={tarea.completada}
        onChange={() => onToggle(tarea.id)}
        onClick={(e) => e.stopPropagation()}
        aria-label={`Marcar "${tarea.texto}" como completada`}
      />
      <span className="task-texto">{tarea.texto}</span>
    </li>
  )
}

export default TaskItem
