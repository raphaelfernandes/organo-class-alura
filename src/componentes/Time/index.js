import Colaborador from '../Colaborador'
import './Time.css'

const Time = (props) => {
    return (
        (props.colaboradores.length > 0)? <section className="time" style={{ backgroundColor: props.corSecundaria}}>
            <h3 style={{ borderColor: props.corPrimaria}}>{props.nome}</h3>
            <div className='colaboradores'>
            {props.colaboradores.map(item => {
                return <Colaborador 
                    key={item.nome}
                    nome={item.nome}
                    cargo={item.cargo}
                    imagem={item.imagem}
                    corDeFundo={props.corPrimaria} 
                />
            })}
            </div>
        </section>
        : ''
    )
}

export default Time