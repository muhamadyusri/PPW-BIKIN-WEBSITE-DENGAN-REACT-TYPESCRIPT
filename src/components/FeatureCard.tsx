interface FeatureCardProps {
  title: string;
  text: string;
}

export default function FeatureCard({ title, text }: FeatureCardProps) {
  return (
    <div className="feature">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
