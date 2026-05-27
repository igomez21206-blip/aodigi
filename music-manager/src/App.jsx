import { useState, useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Login from "./components/Login";
import Register from "./components/Register";
import SongList from "./components/SongList";
import SongForm from "./components/SongForm";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingSong, setEditingSong] = useState(null);

  // Escolta si l'usuari està autenticat
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => signOut(auth);

  const handleEdit = (song) => {
    setEditingSong(song);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingSong(null);
  };

  // Si no hi ha usuari, mostra login o registre
  if (!user) {
    return showRegister ? (
      <Register onSwitch={() => setShowRegister(false)} />
    ) : (
      <Login onSwitch={() => setShowRegister(true)} />
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🎵 Music Manager</h1>
        <div className="header-right">
          <span>{user.email}</span>
          <button onClick={handleLogout} className="btn-logout">Sortir</button>
        </div>
      </header>

      <main className="main">
        <button
          className="btn-add"
          onClick={() => { setShowForm(true); setEditingSong(null); }}
        >
          + Afegir cançó
        </button>

        {showForm && (
          <SongForm
            user={user}
            editingSong={editingSong}
            onClose={handleCloseForm}
          />
        )}

        <SongList user={user} onEdit={handleEdit} />
      </main>
    </div>
  );
}

export default App;
