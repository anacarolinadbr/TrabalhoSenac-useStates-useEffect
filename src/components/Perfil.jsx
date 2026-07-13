import { useState, useEffect } from "react";

function Perfil() {
  const [nome, setNome] = useState("");

  useEffect(() => {
    document.title = nome === "" ? "Perfil" : nome;
  }, [nome]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-5">
      <h1 className="text-3xl font-bold">Perfil</h1>

      <input
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        className="border p-2 rounded"
      />

      <h2>Bem-vindo, {nome}</h2>
    </div>
  );
}

export default Perfil;