import { useState } from "react";
import { login } from "./AuthService";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await login(username, password);
      onLogin();
    } catch {
      alert("Usuário ou senha inválidos");
    }
  };

  return (
    <div className="card" style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Login</h2>
      <input
        placeholder="Usuário"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        placeholder="Senha"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="save" onClick={handleLogin}>
        <i className="fas fa-sign-in-alt"></i> Entrar
      </button>
    </div>
  );
}
