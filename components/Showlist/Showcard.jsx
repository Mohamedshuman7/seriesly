import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import styles from "./Showcard.module.css";

export default function Showcard({
  show,
  isInWatchlist = false,
  onRemoveFromWatchlist,
}) {
  const { data: session } = useSession();
  const [inWatchlist, setInWatchlist] = useState(isInWatchlist);
  const [loading, setLoading] = useState(false);

  // Optional: sync local state with prop
  useEffect(() => {
    setInWatchlist(isInWatchlist);
  }, [isInWatchlist]);

  const handleAdd = async () => {
    if (!session) {
      alert("Please log in to use your watchlist.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/watchlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(show),
      });

      if (!res.ok) throw new Error("Failed to add to watchlist");

      setInWatchlist(true);
    } catch (err) {
      console.error(err);
      alert("Could not add to watchlist.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async () => {
    if (!session) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/watchlist/${show.id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to remove from watchlist");

      setInWatchlist(false);
      if (onRemoveFromWatchlist) onRemoveFromWatchlist(show.id);
    } catch (err) {
      console.error(err);
      alert("Could not remove from watchlist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      <img
        src={
          show.poster_path
            ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
            : "/placeholder.jpg"
        }
        alt={show.name}
      />
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{show.name}</h3>
        <p className={styles.cardInfo}>Rating: {show.vote_average}</p>
        <p className={styles.cardInfo}>First Air Date: {show.first_air_date}</p>

        <div className={styles.cardActions}>
          {!session ? (
            <span className={styles.inWatchlist}>Login to use Watchlist</span>
          ) : inWatchlist ? (
            <>
              <span className={styles.inWatchlist}>✓ In Watchlist</span>
              <button
                className={styles.removeBtn}
                onClick={handleRemove}
                disabled={loading}
              >
                Remove
              </button>
            </>
          ) : (
            <button
              className={styles.addBtn}
              onClick={handleAdd}
              disabled={loading}
            >
              + Add to Watchlist
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
