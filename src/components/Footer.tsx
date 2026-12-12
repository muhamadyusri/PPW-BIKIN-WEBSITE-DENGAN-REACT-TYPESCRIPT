interface FooterProps {
  brand: string;
  address: string;
  hours: string;
}

export default function Footer({ brand, address, hours }: FooterProps) {
  return (
    <footer className="footer" id="kontak">
      <h2>{brand}</h2>
      <p>{address}</p>
      <p>{hours}</p>
      <small>© {new Date().getFullYear()} {brand}</small>
    </footer>
  );
}
