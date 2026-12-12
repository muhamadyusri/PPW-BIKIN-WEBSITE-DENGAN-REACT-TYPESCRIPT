interface HeroProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export default function Hero({ title, subtitle, ctaLabel, ctaHref }: HeroProps) {
  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <a className="btn" href={ctaHref}>{ctaLabel}</a>
      </div>
      <svg className="hero__cup" viewBox="0 0 200 200" role="img" aria-label="Secangkir kopi mengepul">
        <path className="steam s1" d="M80 60 C70 45, 90 35, 80 20" />
        <path className="steam s2" d="M100 60 C90 45, 110 35, 100 15" />
        <path className="steam s3" d="M120 60 C110 45, 130 35, 120 20" />
        <path d="M40 80 H160 V120 A50 50 0 0 1 110 170 H90 A50 50 0 0 1 40 120 Z" fill="#2A1B14" />
        <path d="M160 95 H175 A18 18 0 0 1 175 135 H157" fill="none" stroke="#2A1B14" strokeWidth="9" />
        <ellipse cx="100" cy="80" rx="60" ry="9" fill="#C98A1B" />
        <ellipse cx="100" cy="184" rx="70" ry="6" fill="#2A1B14" opacity=".15" />
      </svg>
    </section>
  );
}
