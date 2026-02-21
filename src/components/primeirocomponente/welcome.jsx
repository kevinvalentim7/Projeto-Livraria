import "./welcome.css";

const Welcome = ({nome, idade, estiloTexto , dados}) =>{

    return(
        <>
            {
                
                dados == "true" ?
                <h1>carregando os dados</h1>:
                <h1>dados carregados</h1>

            }
            <h1 className= {estiloTexto} >Hello World</h1>
            <p>Seja bem , {nome}, sua idade é {idade}</p>
        </>
    )
} 

export default Welcome;