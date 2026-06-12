export default async function handler(req, res) {
  const { id } = req.query;
  const TMDB_API_KEY = process.env.TMDB_API_KEY;

  if (!id) {
    return res.status(400).json({ error: "Show ID is required" });
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/tv/${id}?api_key=${TMDB_API_KEY}&language=en-US`
    );
    if (!response.ok) throw new Error(`TMDB returned ${response.status}`);
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    console.error("Show detail fetch error:", err);
    res.status(500).json({ error: "Failed to fetch show details" });
  }
}
