import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import styles from "./ShowDetailModal.module.css";

export default function ShowDetailModal({ show, onClose }) {
  const { data: session } = useSession();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expandedSeason, setExpandedSeason] = useState(null);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [wlLoading, setWlLoading] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`/api/shows/${show.id}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setDetails(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [show.id]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleWatchlist = async () => {
    if (!session) return;
    setWlLoading(true);
    try {
      if (inWatchlist) {
        await fetch(`/api/watchlist/${show.id}`, { method: "DELETE" });
        setInWatchlist(false);
      } else {
        await fetch("/api/watchlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(show),
        });
        setInWatchlist(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setWlLoading(false);
    }
  };

  const toggleSeason = (num) =>
    setExpandedSeason((prev) => (prev === num ? null : num));

  const mainSeasons = details?.seasons?.filter((s) => s.season_number > 0) ?? [];

  return (
    <div className={styles.overlay} onClick={handleBackdrop} aria-modal="true" role="dialog">
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ✕
        </button>

        {loading && (
          <div className={styles.loadingState}>
            <div className={styles.spinner} />
            <p>Loading details…</p>
          </div>
        )}

        {error && !loading && (
          <div className={styles.errorState}>
            <p>Failed to load show details.</p>
          </div>
        )}

        {!loading && !error && details && (
          <>
            <div className={styles.hero}>
              <img
                src={
                  show.poster_path
                    ? `https://image.tmdb.org/t/p/w342${show.poster_path}`
                    : "/placeholder.jpg"
                }
                alt={details.name}
                className={styles.poster}
              />
              <div className={styles.heroInfo}>
                <h2 className={styles.title}>{details.name}</h2>

                <div className={styles.metaRow}>
                  {details.vote_average > 0 && (
                    <span className={styles.rating}>
                      ⭐ {details.vote_average.toFixed(1)}
                    </span>
                  )}
                  {details.first_air_date && (
                    <span className={styles.metaPill}>
                      {details.first_air_date.slice(0, 4)}
                      {details.status === "Ended" && details.last_air_date
                        ? ` – ${details.last_air_date.slice(0, 4)}`
                        : details.status !== "Ended"
                        ? " – present"
                        : ""}
                    </span>
                  )}
                  {details.status && (
                    <span
                      className={`${styles.metaPill} ${
                        details.status === "Ended" ? styles.ended : styles.ongoing
                      }`}
                    >
                      {details.status}
                    </span>
                  )}
                  {details.genres?.slice(0, 2).map((g) => (
                    <span key={g.id} className={styles.metaPill}>
                      {g.name}
                    </span>
                  ))}
                </div>

                {details.overview && (
                  <p className={styles.overview}>{details.overview}</p>
                )}

                <div className={styles.statsRow}>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{details.number_of_seasons}</span>
                    <span className={styles.statLabel}>
                      Season{details.number_of_seasons !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{details.number_of_episodes}</span>
                    <span className={styles.statLabel}>Episodes</span>
                  </div>
                </div>

                {session && (
                  <button
                    className={`${styles.wlBtn} ${inWatchlist ? styles.wlRemove : styles.wlAdd}`}
                    onClick={handleWatchlist}
                    disabled={wlLoading}
                  >
                    {inWatchlist ? "✓ In Watchlist" : "+ Add to Watchlist"}
                  </button>
                )}
              </div>
            </div>

            {mainSeasons.length > 0 && (
              <div className={styles.seasonsSection}>
                <h3 className={styles.seasonsHeading}>Seasons</h3>
                <div className={styles.seasonsList}>
                  {mainSeasons.map((season) => (
                    <div key={season.id} className={styles.seasonItem}>
                      <button
                        className={`${styles.seasonHeader} ${
                          expandedSeason === season.season_number ? styles.seasonOpen : ""
                        }`}
                        onClick={() => toggleSeason(season.season_number)}
                      >
                        <div className={styles.seasonLeft}>
                          <span className={styles.seasonName}>{season.name}</span>
                          <span className={styles.episodeCount}>
                            {season.episode_count}{" "}
                            {season.episode_count === 1 ? "episode" : "episodes"}
                          </span>
                        </div>
                        <div className={styles.seasonRight}>
                          {season.air_date && (
                            <span className={styles.seasonYear}>
                              {season.air_date.slice(0, 4)}
                            </span>
                          )}
                          <span className={styles.chevron}>
                            {expandedSeason === season.season_number ? "▲" : "▼"}
                          </span>
                        </div>
                      </button>

                      {expandedSeason === season.season_number && (
                        <div className={styles.seasonBody}>
                          {season.overview ? (
                            <p className={styles.seasonOverview}>{season.overview}</p>
                          ) : (
                            <p className={styles.seasonOverview}>
                              No description available for this season.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
