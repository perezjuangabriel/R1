/**
 * Saludo
 * Muestra el mensaje "Hola, mundo!" experimentando con CSS puro:
 * texto con degradado de color, subrayado animado y una tarjeta
 * con sombra suave. No recibe props: su única responsabilidad
 * es demostrar estilos sobre un mensaje fijo.
 */
function Saludo() {
  return (
    <div className="app-card text-center saludo-card">
      <h1 className="saludo-titulo">Hola, mundo!</h1>
      <p className="saludo-subtitulo">Ejercicio 1 — Hola mundo</p>
    </div>
  )
}

export default Saludo
