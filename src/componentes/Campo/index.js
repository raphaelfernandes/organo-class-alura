import './Campo.css'

const Campo = ({
    type = 'text',
    label, 
    obrigatorio = true, 
    placeholder, 
    aoAlterado, 
    valor
}) => {

    const aoDigitado = (evento) => {
        aoAlterado(evento.target.value)
    }
    
    return (
        <div className={`campo campo-${type}`}>
            <label>
                {label}
            </label>
            <input 
            type={type}
            required={obrigatorio} 
            placeholder={placeholder}
            onChange={aoDigitado}
            value={valor}
            />
        </div>
    )
}

export default Campo