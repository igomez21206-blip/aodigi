import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection, addDoc, updateDoc, doc, serverTimestamp
} from "firebase/firestore";

const GENRES = ["Pop", "Rock", "Hip-Hop", "Jazz", "Clàssica", "Electrònica", "Reggaeton", "Altres"];

function SongForm({ user, editingSong, onClose }) {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("Pop");
  const [rating, setRating] = useState(3);
  const [loading, setLoading] = useState(false);

  // Si estem editant, omplim els camps
  useEffect(() => {
    if (editingSong) {
      setTitle(editingSong.title);
      setArtist(editingSong.artist);
      setGenre(editingSong.genre);
      setRating(editingSong.rating);
    }
  }, [editingSong]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const songData = {
      title,
      artist,
      genre,
      rating: Number(rating),
      userId: user.uid,
      updatedAt: serverTimestamp()
    };

    try {
      if (editingSong) {
        // Actualitzar cançó existent
        await updateDoc(doc(db, "songs", editingSong.id), songData);
      } else {
        // Crear nova cançó
        await addDoc(collection(db, "songs"), {
          ...songData,
          createdAt: serverTimestamp()
        });
      }
      onClose();
    } catch (err) {
      console.error("Error guardant:", err);
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{editingSong ? "Editar cançó" : "Nova cançó"}</h3>
        <form onSubmit={handleSubmit}>
          <label>Nom de la cançó</label>
          <input
            type="text"
            placeholder="Ex: Bohemian Rhapsody"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Grup / Artista</label>
          <input
            type="text"
            placeholder="Ex: Queen"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            required
          />

          <label>Gènere</label>
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            {GENRES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>

          <label>Valoració: {rating} ⭐</label>
          <input
            type="range"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />

          <div className="form-buttons">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel·lar
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Guardant..." : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SongForm;