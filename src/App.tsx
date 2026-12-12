import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import About from "./components/About";
import Footer from "./components/Footer";
import { menuItems } from "./data/menu";
import { NavLink } from "./types";

const links: NavLink[] = [
  { label: "Menu", href: "#menu" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export default function App() {
  return (
    <>
      <Navbar brand="Cozy Coffee" links={links} />
      <main>
        <Hero
          title="Secangkir hangat untuk hari yang pelan."
          subtitle="Kopi sangrai lokal, roti panggang, dan kursi yang membuatmu betah."
          ctaLabel="Lihat menu"
          ctaHref="#menu"
        />
        <MenuSection items={menuItems} />
        <About />
      </main>
      <Footer
        brand="Cozy Coffee"
        address="Jl. Merdeka No. 12, Tanjungpinang"
        hours="Buka setiap hari, 08.00 – 22.00"
      />
    </>
  );
}
