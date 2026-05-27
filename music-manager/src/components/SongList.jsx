import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection, query, where, onSnapshot,
  deleteDoc, doc, orderBy
} from "firebase/firestore";
import SongCard from "./SongCard";

function SongList({ user, onEdit }) {
  const [songs, setSongs] = useState([]);
  const [filterGenre, setFilterGenre] = useState("Tots");
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Escolta en temps real les cançons de l'usuari
    const q = query(
      collection(db, "songs"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setSongs(data);
    });

    return () => unsubscribe();
  }, [user]);

  const handleDelete = async (songId) => {
    if (window.confirm("Segur que vols eliminar aquesta cançó?")) {
      await deleteDoc(doc(db, "songs", songId));
    }
  };

  // Filtra per gènere i cerca
  const filteredSongs = songs.filter((song) => {
    const matchGenre = filterGenre === "Tots" || song.genre === filterGenre;
    const matchSearch =
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist.toLowerCase().includes(search.toLowerCase());
    return matchGenre && matchSearch;
  });

  const genres = ["Tots", ...new Set(songs.map((s) => s.genre))];

  return (
    <div className="song-list">
      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Cerca per nom o artista..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterGenre} onChange={(e) => setFilterGenre(e.target.value)}>
          {genres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {filteredSongs.length === 0 ? (
        <p className="empty">No hi ha cançons. Afegeix-ne una! 🎵</p>
      ) : (
        <div className="cards-grid">
          {filteredSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onEdit={onEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SongList;