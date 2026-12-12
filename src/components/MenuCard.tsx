import { MenuItem } from "../types";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="menu-card">
      <div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
      <span className="menu-card__price">Rp {item.price.toLocaleString("id-ID")}</span>
    </article>
  );
}
