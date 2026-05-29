import { useEffect, useState } from "react";

function App() {
  //Declarar la variable 
  //Guardar los segundos que han transcurrido

  const [segundos, setSegundos] = useState(0);
  //Variable booleana para ver si el cronómetro funciona
  const [cronoOn, setCronoOn] = useState(false);

  //Para incrementar el contador en cada segundo
  function miCronometro() {
    setSegundos(s => s + 1)
  }


  //Para sumar un segundo al contador. Cuando la variable se actualiza el efecto se ejecuta de nuevo
  useEffect(() => {
    let miCrono

    //Si el cronometro esta activado se inicia el setInterval
    if (cronoOn === true) {
      miCrono = setInterval(miCronometro, 1000);
    }
    //Eliminar el intérvalo anterior para no tener varios contadores
    return () => clearInterval(miCrono)

    //El efecto se ejecuta de nuevo cuando cambia el efecto del cronómetro
  }, [cronoOn])

  return (
    <>
      <h1> Han transcurrido {segundos} segundos</h1>

      <div className="tiempo">
        <h2>{segundos}</h2>
      </div>

      {/*Estos eventos onClick cambian el estado y los segundos*/}
      <div className="controles">
        <button onClick={() => setCronoOn(true)}>Iniciar</button> //Inicia el cronómetro
        <button onClick={() => setCronoOn(false)}>Detener y reiniciar</button> //Detiene el cronómetro

        {/* //Reinicia el contador y apaga el cronómetro */}

        <button onClick={() => {
          setCronoOn(false) /
          setSegundos(0)
        }}>Reiniciar</button>
      </div>
    </>
  )
}

export default App