import React, { useEffect, useState } from "react";
import { fetchFilms } from "../api/films";
import FilmEdit from "./FilmEdit";

export default function FilmList() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingFilmId, setEditingFilmId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    fetchFilms(controller.signal)
      .then((data) => {
        setFilms(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message || "Gabim gjatë marrjes së filmave");
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  if (loading) return <div>Loading films...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  function openEdit(id) {
    setEditingFilmId(id);
  }

  function closeEdit() {
    setEditingFilmId(null);
  }

  function handleFilmUpdated(updatedFromServer) {
    setFilms((prev) => prev.map((f) => (f._id === updatedFromServer._id ? updatedFromServer : f)));
    setEditingFilmId(null);
  }

  return (
    <div>
      <h1>Films</h1>
      <ul style={{ padding: 0 }}>
        {films.map((film) => (
          <li key={film._id} style={{ marginBottom: 12, borderBottom: "1px solid #eee", paddingBottom: 8 }}>
            <div><strong>{film.title}</strong> ({film.year || "viti i panjohur"})</div>
            <div>{film.description}</div>
            <button onClick={() => openEdit(film._id)} style={{ marginTop: 6 }}>
              Edit
            </button>
          </li>
        ))}
      </ul>

      {editingFilmId && (
        <FilmEdit
          filmId={editingFilmId}
          onClose={closeEdit}
          onUpdated={handleFilmUpdated}
        />
      )}
    </div>
  );
}