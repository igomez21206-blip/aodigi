import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Register({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("La contrasenya ha de tenir mínim 6 caràcters.");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError("Aquest correu ja està en ús.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>🎵 Music Manager</h2>
        <h3>Crea un compte</h3>
        <form onSubmit={handleRegister}>
          <input
            type="email"
            placeholder="Correu electrònic"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contrasenya (mínim 6 caràcters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-primary">Registrar-se</button>
        </form>
        <p>Ja tens compte? <span className="link" onClick={onSwitch}>Inicia sessió</span></p>
      </div>
    </div>
  );
}

export default Register;