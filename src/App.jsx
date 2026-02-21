// import { useState } from "react";
// import Welcome from "./components/primeirocomponente/welcome";
// import "./components/primeirocomponente/welcome.css"

import Contador from "./components/contador/contador.jsx";

// const App = () =>{

//   return(
//     <>
//     <Welcome nome= 'kevin' idade= "19" cor='blue' corFundo= "red" estiloTexto= 'class1' dados= "true"/>
//     <Welcome nome= 'Wallace' idade= "20" cor= 'red' corFundo= "black" estiloTexto= 'class2' dados="false"x  />
//     <Welcome nome= 'Luis' idade = "25" cor= 'green' corFundo= "gray" estiloTexto= "class1" dados= "true" />
//     <input>
//     </input>
//     </>
//   )
// }

// export default App;


export default function App(){
  return(
    <>
    <Contador/>
    </>
  )
}