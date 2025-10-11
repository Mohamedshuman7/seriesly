import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Showcard from "../components/Showlist/Showcard";
import styles from "../components/Showlist/Showlist.module.css";

export default function Watchlist() {
  const { data: session, status } = useSession();
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/watchlist")
        .then((res) => res.json())
        .then((data) => setWatchlist(data));
    }
  }, [status]);

  const handleRemove = (id) => {
    setWatchlist((prev) => prev.filter((show) => show.id !== id));
  };

  if (status === "loading") return <p>Loading...</p>;
  if (!session) return <p>Please log in to view your watchlist.</p>;

  return (
    <section className={styles.Show_list}>
      <h2 className={styles.show_list_heading}>Your Watchlist</h2>

      {watchlist.length === 0 ? (
        <p style={{ color: "#ccc", padding: "1rem" }}>
          Your watchlist is empty.
        </p>
      ) : (
        <div className={styles.show_cards}>
          {watchlist.map((show) => (
            <Showcard
              key={show.id}
              show={show}
              onRemoveFromWatchlist={handleRemove}
              isInWatchlist={true}
            />
          ))}
        </div>
      )}
    </section>
  );
}
