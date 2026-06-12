import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSession, signOut } from "next-auth/react";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Popular", href: "/?section=popular" },
  { label: "Top Rated", href: "/?section=top_rated" },
  { label: "Watchlist", href: "/watchlist" },
];

export default function Navbar() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);
  const browseRef = useRef(null);

  useEffect(() => {
    if (router.pathname === "/search" && router.query.query) {
      setSearchQuery(router.query.query);
    }
  }, [router.pathname, router.query.query]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setBrowseOpen(false);
  }, [router.pathname, router.query]);

  // Close browse dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (browseRef.current && !browseRef.current.contains(e.target)) {
        setBrowseOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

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
    setMenuOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          SERIES<span className={styles.logoCyan}>ly</span>
        </Link>

        {/* Desktop: Browse dropdown */}
        <div className={styles.browseWrapper} ref={browseRef}>
          <button
            className={styles.browseBtn}
            onClick={() => setBrowseOpen((p) => !p)}
            aria-expanded={browseOpen}
          >
            Browse
            <span className={`${styles.dropArrow} ${browseOpen ? styles.dropArrowOpen : ""}`}>
              ▾
            </span>
          </button>

          {browseOpen && (
            <div className={styles.dropdown}>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${styles.dropItem} ${
                    router.asPath === link.href ? styles.dropItemActive : ""
                  }`}
                  onClick={() => setBrowseOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="text"
            placeholder="Search shows…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton} aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>

        {/* Desktop right links */}
        <div className={styles.navRight}>
          <Link
            href="/watchlist"
            className={`${styles.navLink} ${router.pathname === "/watchlist" ? styles.navLinkActive : ""}`}
          >
            Watchlist
          </Link>

          {status === "loading" ? null : session ? (
            <div className={styles.userArea}>
              <span className={styles.greeting}>Hi, {session.user.name}</span>
              <button onClick={() => signOut()} className={styles.logoutBtn}>
                Logout
              </button>
            </div>
          ) : (
            <div className={styles.authLinks}>
              <Link href="/auth/login" className={styles.navLink}>
                Login
              </Link>
              <Link href="/auth/register" className={styles.registerBtn}>
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <form onSubmit={handleSearch} className={styles.mobileSearch}>
            <input
              type="text"
              placeholder="Search shows…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchButton}>
              Search
            </button>
          </form>

          <div className={styles.mobileLinks}>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={styles.mobileLink}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.mobileDivider} />

          {status !== "loading" && (
            session ? (
              <div className={styles.mobileAuth}>
                <span className={styles.greeting}>Hi, {session.user.name}</span>
                <button onClick={() => signOut()} className={styles.logoutBtn}>
                  Logout
                </button>
              </div>
            ) : (
              <div className={styles.mobileAuth}>
                <Link href="/auth/login" className={styles.mobileLink}>
                  Login
                </Link>
                <Link href="/auth/register" className={styles.registerBtn}>
                  Register
                </Link>
              </div>
            )
          )}
        </div>
      )}
    </nav>
  );
}
