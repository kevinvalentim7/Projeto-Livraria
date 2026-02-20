import { useState } from "react";
import Index from "./components/Kevin/Index";
import "../kevin.css";

const App = () =>{

  const contar = () =>{
    setContador(contador + 1);
  }
  
  const [contador, setContador] = useState(0);

  return(
    <>
    <p>{contador}</p>
    <button style={{height: 20, width: 30, fontFamily: 'arial', fontSize: 14}}onClick={contar}> </button>
    <Index/>
    </>
  )
  
  }

export default App;