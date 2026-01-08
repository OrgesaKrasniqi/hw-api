import React, { useEffect, useState } from "react";
import { getFilm, updateFilm } from "../api/films";

export default function FilmEdit({ filmId, onClose, onUpdated }) {
  const [loading, setLoading] = useState(true);
  const [film, setFilm] = useState(null);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    getFilm(filmId)
      .then((data) => {
        if (!mounted) return;
        setFilm(data);
        setTitle(data.title || "");
        setDescription(data.description || "");
        setYear(data.year || "");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message || "Gabim gjatë marrjes së filmit");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [filmId]);

  if (loading) return <div>Loading film...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!film) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    const payload = {
      title,
      description,
      year,
    };
    try {
      await updateFilm(filmId, payload);
      const updatedFromServer = await getFilm(filmId);
      onUpdated(updatedFromServer);
    } catch (err) {
      setError(err.message || "Gabim gjatë përditësimit të filmit");
    }
  }

  return (
    <div style={{ position: "fixed", left: 0, right: 0, top: 0, bottom: 0, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", padding: 20, borderRadius: 6, minWidth: 320 }}>
        <h2>Edit Film</h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 8 }}>
            <label>
              Title
              <input value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%" }} />
            </label>
          </div>

          <div style={{ marginBottom: 8 }}>
            <label>
              Description
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: "100%" }} />
            </label>
          </div>

          <div style={{ marginBottom: 8 }}>
            <label>
              Year
              <input value={year} onChange={(e) => setYear(e.target.value)} style={{ width: "100%" }} />
            </label>
          </div>

          {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}

          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}