import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Showcard from "../components/Showlist/Showcard";
import styles from "../components/Showlist/Showlist.module.css";

export default function Search() {
  const router = useRouter();
  const { query } = router.query; // URL param: ?query=searchterm
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;

    const fetchSearchResults = async () => {
      setLoading(true);
      setError(null);
      setResults([]);

      try {
        const res = await fetch(
          `/api/search?query=${encodeURIComponent(query)}`
        );

        if (!res.ok) {
          const errorData = await res.json();
          setError(errorData.error || "Failed to fetch search results.");
          setLoading(false);
          return;
        }

        const data = await res.json();
        setResults(data.results || []);
      } catch (err) {
        setError("An unexpected error occurred.");
        console.error("Search fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <section className={styles.Show_list}>
      <h2>Search results for "{query}"</h2>

      {loading && <p>Loading...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && results.length === 0 && <p>No results found.</p>}

      {!loading && !error && results.length > 0 && (
        <div className={styles.show_cards}>
          {results.map((show) => (
            <Showcard key={show.id} show={show} />
          ))}
        </div>
      )}
    </section>
  );
}
