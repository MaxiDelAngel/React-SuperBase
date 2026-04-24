import { useState } from "react"
import "./forms.css"

function Formulario({ insertar, actualizar, registroEditando, setRegistroEditando }) {
    const [nombre, setNombre] = useState(registroEditando ? registroEditando.nombre : "")
    const [telefono, setTelefono] = useState(registroEditando ? registroEditando.telefono : "")

    const manejarSubmit = (e) => {
        e.preventDefault()
        if (registroEditando) {
            actualizar(registroEditando.id, nombre, telefono)
            setRegistroEditando(null)
        } else {
            insertar(nombre, telefono)
        }
        setNombre('')
        setTelefono('')
    }

    const cancelarEdicion = () => {
        setRegistroEditando(null)
        setNombre('')
        setTelefono('')
    }

    return (
        <div className={`form-card ${registroEditando ? 'editing' : ''}`}>
            <div className="form-status">
                <span className={`form-dot ${nombre || telefono ? 'active' : ''} ${registroEditando ? 'editing' : ''}`} />
                {registroEditando ? `Editando — ${registroEditando.nombre}` : 'Nuevo registro'}
            </div>
            <form className="mi-formulario" onSubmit={manejarSubmit}>
                <div className="input-row">
                    <input
                        type="text"
                        placeholder="Nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />
                    <input
                        type="tel"
                        placeholder="Teléfono"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        required
                    />
                </div>
                <div className="form-actions">
                    <button className="btn-primary" type="submit">
                        {registroEditando ? "Guardar cambios" : "Agregar contacto"}
                    </button>
                    {registroEditando && (
                        <button className="btn-cancel" type="button" onClick={cancelarEdicion}>
                            Cancelar
                        </button>
                    )}
                </div>
            </form>
        </div>
    )
}

export default Formulario
