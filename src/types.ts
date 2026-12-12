export type Category = "Kopi" | "Non-Kopi" | "Pastry";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
}

export interface NavLink {
  label: string;
  href: string;
}
