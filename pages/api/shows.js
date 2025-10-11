// pages/api/shows.js

export default async function handler(req, res) {
  const { type } = req.query;

  if (!type) {
    return res.status(400).json({ error: "Missing 'type' query parameter" });
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/tv/${type}?api_key=${process.env.TMDB_API_KEY}`
    );

    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: `TMDb API error: ${response.statusText}` });
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error("API route error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}
