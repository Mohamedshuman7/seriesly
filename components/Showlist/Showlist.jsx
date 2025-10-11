import React, { useEffect, useState } from "react";
import _ from "lodash";
import styles from "./Showlist.module.css";
import Showcard from "./Showcard";
import FilterGroup from "./FilterGroup";
import { useSession } from "next-auth/react";

const Showlist = ({ type, title, showFilters = false, limit = 5 }) => {
  const { data: session } = useSession();
  const [shows, setShows] = useState([]);
  const [filteredShows, setFilteredShows] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState({ by: "default", order: "asc" });
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    fetchShows();
  }, [type]);

  useEffect(() => {
    if (session) {
      fetchWatchlist();
    } else {
      setWatchlist([]);
    }
  }, [session]);

  const fetchShows = async () => {
    try {
      const response = await fetch(`/api/shows?type=${type}`);
      if (!response.ok) throw new Error("Failed to fetch shows");
      const data = await response.json();
      setShows(data.results || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchWatchlist = async () => {
    try {
      const res = await fetch("/api/watchlist");
      if (!res.ok) throw new Error("Failed to fetch watchlist");
      const data = await res.json();
      setWatchlist(data);
    } catch (err) {
      console.error(err);
      setWatchlist([]);
    }
  };

  useEffect(() => {
    let filtered = [...shows];

    if (minRating > 0) {
      filtered = filtered.filter((show) => show.vote_average >= minRating);
    }

    if (sort.by !== "default") {
      filtered = _.orderBy(filtered, [sort.by], [sort.order]);
    }

    setFilteredShows(filtered.slice(0, limit));
  }, [shows, minRating, sort, limit]);

  const handleFilter = (rate) => {
    setMinRating((prev) => (prev === rate ? 0 : rate));
  };

  const handleSort = (e) => {
    const { name, value } = e.target;
    setSort((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className={styles.Show_list}>
      <header className={styles.show_list_header}>
        <h2 className={styles.show_list_heading}>{title}</h2>

        {showFilters && (
          <div className={styles.show_list_fs}>
            <FilterGroup
              minRating={minRating}
              onRatingClick={handleFilter}
              ratings={[8, 7, 6]}
            />
            <select
              name="by"
              onChange={handleSort}
              value={sort.by}
              className={styles.show_sorting}
            >
              <option value="default">Sort By</option>
              <option value="release_date">Date</option>
              <option value="vote_average">Rating</option>
            </select>
            <select
              name="order"
              onChange={handleSort}
              value={sort.order}
              className={styles.show_sorting}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        )}
      </header>

      <div className={styles.show_cards}>
        {filteredShows.map((show) => {
          const isInWatchlist = watchlist.some((item) => item.id === show.id);
          return (
            <Showcard
              key={show.id}
              show={show}
              isInWatchlist={isInWatchlist}
              // Optionally, add onRemoveFromWatchlist if you want to update UI after removal
            />
          );
        })}
      </div>
    </section>
  );
};

export default Showlist;
