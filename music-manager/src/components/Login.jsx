import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError("Correu o contrasenya incorrectes.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>🎵 Music Manager</h2>
        <h3>Inicia sessió</h3>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Correu electrònic"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contrasenya"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-primary">Entrar</button>
        </form>
        <p>No tens compte? <span className="link" onClick={onSwitch}>Registra't</span></p>
      </div>
    </div>
  );
}

export default Login;