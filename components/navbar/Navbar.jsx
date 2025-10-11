import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSession, signOut } from "next-auth/react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (router.pathname === "/search" && router.query.query) {
      setSearchQuery(router.query.query);
    }
  }, [router.pathname, router.query.query]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    const target = `/search?query=${encodeURIComponent(trimmed)}`;

    if (router.pathname === "/search") {
      router.replace(target);
    } else {
      router.push(target);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarLogo}>
        <Link href="/" className={styles.logo}>
          SERIESly
        </Link>
      </div>

      <form onSubmit={handleSearch} className={styles.searchForm}>
        <input
          type="text"
          placeholder="Search shows..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
        <button type="submit" className={styles.searchButton}>
          Search
        </button>
      </form>

      <div className={styles.navbarLinks}>
        <Link href="/watchlist" className={styles.link}>
          Watchlist
        </Link>

        {status === "loading" ? null : session ? (
          <>
            <span className={styles.user}>Hello, {session.user.name}</span>
            <button onClick={() => signOut()} className={styles.link}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/register" className={styles.link}>
              Register
            </Link>
            <Link href="/auth/login" className={styles.link}>
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
