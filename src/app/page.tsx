import Nav from "@/components/Nav";
import FilmSection from "@/components/FilmSection";
import Transmission from "@/components/Transmission";
import BrandSections from "@/components/BrandSections";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main id="top" className="relative bg-[var(--bg)]">
      <Nav />
      <FilmSection />
      <Transmission />
      <BrandSections />
      <Reveal />
    </main>
  );
}
