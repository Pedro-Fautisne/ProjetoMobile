import Titulo from "./Titulo"

function App(){
  let nombre = "Piedro Tortijas";

  return (
    <div>
      <Titulo/>
      <p>
        Feito por - {nombre}
      </p>
    </div>
  )
}

export default App