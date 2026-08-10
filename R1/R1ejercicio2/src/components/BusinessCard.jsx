/**
 * BusinessCard
 * Tarjeta de presentación puramente presentacional: todos sus datos
 * llegan por props (nombre, apellido, profesion, imagen). No contiene
 * datos "hardcodeados", por lo que puede reutilizarse para presentar
 * a cualquier persona.
 *
 * Props:
 *  - nombre     {string} Nombre de la persona
 *  - apellido   {string} Apellido de la persona
 *  - profesion  {string} Profesión u ocupación
 *  - imagen     {string} URL de la foto de perfil
 */
function BusinessCard({ nombre, apellido, profesion, imagen }) {
  return (
    <div className="card business-card border-0">
      <div className="business-card-banner" />
      <img
        src={imagen}
        alt={`Foto de ${nombre} ${apellido}`}
        className="business-card-photo"
      />
      <div className="card-body text-center pt-5">
        <h2 className="business-card-name">
          {nombre} {apellido}
        </h2>
        <p className="business-card-role mb-0">{profesion}</p>
      </div>
    </div>
  )
}

export default BusinessCard
