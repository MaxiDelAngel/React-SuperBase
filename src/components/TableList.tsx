interface Props {
    id: number
    nombre: string
    telefono: string
    onEditar: () => void
    onDelete?: () => void
}

const AVATAR_COLORS = [
    { bg: 'rgba(124, 58, 237, 0.18)', text: '#a78bfa' },
    { bg: 'rgba(37, 99, 235, 0.18)',  text: '#60a5fa' },
    { bg: 'rgba(5, 150, 105, 0.18)',  text: '#34d399' },
    { bg: 'rgba(217, 119, 6, 0.18)',  text: '#fbbf24' },
    { bg: 'rgba(220, 38, 38, 0.18)',  text: '#f87171' },
    { bg: 'rgba(219, 39, 119, 0.18)', text: '#f472b6' },
    { bg: 'rgba(8, 145, 178, 0.18)',  text: '#22d3ee' },
]

function getInitials(nombre: string): string {
    return nombre
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(n => n[0])
        .join('')
        .toUpperCase() || '?'
}

function TableList({ id, nombre, telefono, onEditar, onDelete }: Props) {
    const color = AVATAR_COLORS[id % AVATAR_COLORS.length]

    return (
        <div className="contact-card">
            <div
                className="contact-avatar"
                style={{ background: color.bg, color: color.text }}
            >
                {getInitials(nombre)}
            </div>
            <div className="contact-info">
                <span className="contact-name">{nombre}</span>
                <span className="contact-phone">{telefono}</span>
            </div>
            <button className="contact-edit-btn" onClick={onEditar}>
                Editar
            </button>
            {onDelete && (
                <button className="contact-edit-btn" onClick={onDelete}>
                    Eliminar
                </button>
            )}
        </div>
    )
}

export default TableList
