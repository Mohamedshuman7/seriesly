import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import ShowDetailModal from "./ShowDetailModal";
import styles from "./Showcard.module.css";

export default function Showcard({
  show,
  isInWatchlist = false,
  onRemoveFromWatchlist,
}) {
  const { data: session } = useSession();
  const [inWatchlist, setInWatchlist] = useState(isInWatchlist);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setInWatchlist(isInWatchlist);
  }, [isInWatchlist]);

  const handleAdd = async (e) => {
    e.stopPropagation();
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

  const handleRemove = async (e) => {
    e.stopPropagation();
    if (!session) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/watchlist/${show.id}`, { method: "DELETE" });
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

  const rating = show.vote_average;
  const ratingColor =
    rating >= 8 ? "#00e676" : rating >= 6.5 ? "#f5c518" : "#ff6b6b";

  return (
    <>
      <div
        className={styles.card}
        onClick={() => setModalOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setModalOpen(true);
        }}
        aria-label={`View details for ${show.name}`}
      >
        <div className={styles.posterWrapper}>
          <img
            src={
              show.poster_path
                ? `https://image.tmdb.org/t/p/w342${show.poster_path}`
                : "/placeholder.jpg"
            }
            alt={show.name}
            className={styles.poster}
          />
          <div className={styles.posterOverlay}>
            <span className={styles.viewDetails}>View Details</span>
          </div>
          {rating > 0 && (
            <span
              className={styles.ratingBadge}
              style={{ color: ratingColor, borderColor: ratingColor + "40" }}
            >
              ⭐ {rating.toFixed(1)}
            </span>
          )}
        </div>

        <div className={styles.cardContent}>
          <h3 className={styles.cardTitle}>{show.name}</h3>
          {show.first_air_date && (
            <p className={styles.cardMeta}>{show.first_air_date.slice(0, 4)}</p>
          )}

          <div className={styles.cardActions} onClick={(e) => e.stopPropagation()}>
            {!session ? (
              <span className={styles.loginPrompt}>Login to save</span>
            ) : inWatchlist ? (
              <div className={styles.inWatchlistRow}>
                <span className={styles.inWatchlist}>✓ Saved</span>
                <button
                  className={styles.removeBtn}
                  onClick={handleRemove}
                  disabled={loading}
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                className={styles.addBtn}
                onClick={handleAdd}
                disabled={loading}
              >
                + Watchlist
              </button>
            )}
          </div>
        </div>
      </div>

      {modalOpen && (
        <ShowDetailModal show={show} onClose={() => setModalOpen(false)} />
      )}
    </>
  );
}
