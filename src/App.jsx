import Header from "./components/Header";
import Hero from "./components/Hero";
import ParallaxBanner from "./components/ParallaxBanner";
import AgendaSection from "./components/AgendaSection";
import SpacesExplorer from "./components/SpacesExplorer";
import NocturnalSection from "./components/NocturnalSection";
import PracticalInfo from "./components/PracticalInfo";
import MobileDock from "./components/MobileDock";

export default function App() {
  return (
    <div className="editorial-grain min-h-screen bg-[#F6F4EF] text-[#161817]">
      <Header />
      <main>
        <Hero />
        <ParallaxBanner />
        <AgendaSection />
        <SpacesExplorer />
        <NocturnalSection />
      </main>
      <PracticalInfo />
      <MobileDock />
    </div>
  );
}
