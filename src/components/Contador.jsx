import { useState, useEffect } from "react";

function Contador() {
  const [contador, setContador] = useState(0);

  function aumentar() { setContador(contador + 1);}

  function diminuir() {
    if (contador > 0) {
      setContador(contador - 1);
    }
  }

  function resetar() {setContador(0);}

  useEffect(() => {
    if (contador === 10) {
      alert("Você chegou em 10");
    }

    if (contador === 20) {
      document.title = "Contador chegou em 20";}}, [contador]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-3xl font-bold">Contador</h1>

      <h2 className="text-5xl">{contador}</h2>

      <div className="flex gap-3">
        <button onClick={aumentar}>+</button>
        <button onClick={diminuir}>-</button>
        <button onClick={resetar}>Reset</button>
      </div>

      {contador === 30 && (
        <p className="text-green-600 font-bold">
         voce chegou em 30
        </p>
      )}
    </div>
  );
}

export default Contador;