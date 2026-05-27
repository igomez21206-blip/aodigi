function SongCard({ song, onEdit, onDelete }) {
  const stars = "⭐".repeat(song.rating) + "☆".repeat(5 - song.rating);

  return (
    <div className="card">
      <div className="card-header">
        <span className="genre-badge">{song.genre}</span>
        <span className="rating">{stars}</span>
      </div>
      <h3>{song.title}</h3>
      <p className="artist">🎤 {song.artist}</p>
      <div className="card-actions">
        <button onClick={() => onEdit(song)} className="btn-edit">Editar</button>
        <button onClick={() => onDelete(song.id)} className="btn-delete">Eliminar</button>
      </div>
    </div>
  );
}

export default SongCard;