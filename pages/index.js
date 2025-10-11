import Showlist from "../components/Showlist/Showlist";

export default function Home() {
  return (
    <div className="app">
      <main>
        <Showlist type="popular" title="Popular TV Shows" />
        <Showlist type="top_rated" title="Top Rated Shows" />
      </main>
    </div>
  );
}
