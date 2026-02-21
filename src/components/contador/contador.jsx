import { useState } from "react";

function Contador(){

const [contadora, setContadora] = useState(0); 

    return(
        <>
        {
            contadora < 10 ?
            <p >carregando...</p>:
            <p>{contadora}</p>
        }
        <button onClick={() => setContadora(contadora+1)}>Mais+</button>
        <button onClick={() => setContadora (contadora-1) }>Menos -</button>
        </>
    )
}

export default Contador;