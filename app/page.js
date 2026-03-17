'use client'
import { useState } from "react";

export default function Home() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [logado, setLogado] = useState(false);

  function login() {
    if (usuario === "BRUNO" && senha === "8170") {
      setLogado(true);
    } else {
      alert("USUÁRIO OU SENHA INVÁLIDOS");
    }
  }

  if (!logado) {
    return (
      <div style={{ padding: 20 }}>
        <h2>AGENDA ZEFERINO</h2>

        <input
          placeholder="USUÁRIO"
          onChange={(e) => setUsuario(e.target.value.toUpperCase())}
        />
        <br /><br />

        <input
          type="password"
          placeholder="SENHA"
          onChange={(e) => setSenha(e.target.value)}
        />
        <br /><br />

        <button onClick={login}>ENTRAR</button>
      </div>
    );
  }

  return <h2>BEM-VINDO, {usuario}</h2>;
}
