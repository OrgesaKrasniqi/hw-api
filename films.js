const base = "/api/films";

export async function fetchFilms(signal) {
  const res = await fetch(base, { signal });
  if (!res.ok) throw new Error(`Failed to fetch films (${res.status})`);
  return res.json();
}

export async function getFilm(id) {
  const res = await fetch(`${base}/${id}`);
  if (!res.ok) throw new Error(`Failed to get film ${id} (${res.status})`);
  return res.json();
}

export async function updateFilm(id, payload) {
  const res = await fetch(`${base}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to update film (${res.status}) ${text}`);
  }
  return res.json().catch(() => null);
}