import HeroStage from "../components/HeroStage";

export default function Home({ navigate }) {
  return (
    <main id="top" className="home-new home-world">
      <HeroStage navigate={navigate} />
    </main>
  );
}
