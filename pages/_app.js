// pages/_app.js
import { SessionProvider } from "next-auth/react";
import "../styles/globals.css";
import "../styles/App.css";
import Navbar from "../components/navbar/Navbar";

export default function MyApp({
  Component,
  pageProps: { session, ...pageProps },
}) {
  return (
    <SessionProvider session={session}>
      <Navbar />
      <Component {...pageProps} />
    </SessionProvider>
  );
}
