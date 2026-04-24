import { TableList, Formulario } from "./components"
import { useData } from "./hooks"
import { useState } from "react"
import "./App.css"

export type Usuario = {
    id: number,
    nombre: string,
    telefono: string
}

function App() {
  const { datos, insertar, actualizar, eliminar } = useData()
  const [registroEditando, setRegistroEditando] = useState<Usuario | null>(null)

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <span className="header-title">Contactos</span>
          <span className="badge">{datos.length} {datos.length === 1 ? "contacto" : "contactos"}</span>
        </div>
      </header>

      <main className="main">
        <div>
          <p className="section-label">
            {registroEditando ? "Editando contacto" : "Nuevo contacto"}
          </p>
          <Formulario
            key={registroEditando ? registroEditando.id : "nuevo"}
            insertar={insertar}
            actualizar={actualizar}
            registroEditando={registroEditando}
            setRegistroEditando={setRegistroEditando}
          />
        </div>

        <div className="contacts-section">
          <p className="section-label">Lista de contactos</p>
          {datos.length === 0 ? (
            <div className="empty-state">
              <p>No hay contactos aún.<br />Agrega el primero arriba.</p>
            </div>
          ) : (
            datos.map((p) => (
              <TableList
                key={p.id}
                id={p.id}
                nombre={p.nombre}
                telefono={p.telefono}
                onEditar={() => setRegistroEditando(p)}
                onDelete={() => eliminar(p.id)}
              />
            ))
          )}
        </div>
      </main>
    </div>
  )
}

export default App
