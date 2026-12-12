import { useState } from "react";
import { Category, MenuItem } from "../types";
import SectionTitle from "./SectionTitle";
import MenuCard from "./MenuCard";

interface MenuSectionProps {
  items: MenuItem[];
}

const categories: ("Semua" | Category)[] = ["Semua", "Kopi", "Non-Kopi", "Pastry"];

export default function MenuSection({ items }: MenuSectionProps) {
  const [active, setActive] = useState<"Semua" | Category>("Semua");
  const shown = active === "Semua" ? items : items.filter((i) => i.category === active);

  return (
    <section className="menu" id="menu">
      <SectionTitle title="Menu kami" subtitle="Diseduh dan dipanggang setiap hari." />
      <div className="filters" role="group" aria-label="Filter kategori">
        {categories.map((c) => (
          <button key={c} className={c === active ? "chip chip--on" : "chip"} onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="menu__grid">
        {shown.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
