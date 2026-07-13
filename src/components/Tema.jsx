import { useState, useEffect } from "react";

function Tema() {
  const [escuro, setEscuro] = useState(false);

  useEffect(() => {
    document.title = escuro ? "Tema Escuro" : "Tema Claro";
  }, [escuro]);

  return (
    <div
      className={`min-h-screen flex flex-col justify-center items-center gap-5 ${
        escuro ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <h1>{escuro ? "Tema Escuro" : "Tema Claro"}</h1>

      <button
        onClick={() => setEscuro(!escuro)}
        className="bg-blue-500 text-white px-5 py-2 rounded"
      >
        Alterar Tema
      </button>
    </div>
  );
}

export default Tema;