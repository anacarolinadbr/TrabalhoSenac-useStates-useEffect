import { useState } from "react";

function Curtidas() {
  const [curtidas, setCurtidas] = useState(0);

  function curtir() {
    setCurtidas(curtidas + 1);
  }

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <h1
        className={`text-3xl font-bold ${
          curtidas >= 100 ? "text-red-500" : "text-black"
        }`}
      >
        curtidas: {curtidas}
  </h1>

    <button
        onClick={curtir}
 className="bg-pink-500 text-white px-5 py-2 rounded"
      >
        Curtir
 </button>
    </div>
  );
}

export default Curtidas;