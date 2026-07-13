import { useState } from "react";

function Interruptor() {
  const [ligado, setLigado] = useState(false);

  function trocar() {
    setLigado(!ligado);
  }

  return (
    <div className="flex justify-center items-center min-h-screen">
      <button
        onClick={trocar}  className={`px-6 py-3 rounded text-white ${ ligado ? "bg-green-500" : "bg-gray-500"
        }`}
      >
        {ligado ? "Ligedo" : "Desligado"}
      </button>
    </div>
  );
}

export default Interruptor;