import SectionTitle from "./SectionTitle";
import FeatureCard from "./FeatureCard";

export default function About() {
  return (
    <section className="about" id="tentang">
      <SectionTitle title="Kenapa Cozy Coffee" subtitle="Tempat singgah yang tidak terburu-buru." />
      <div className="about__grid">
        <FeatureCard title="Biji pilihan lokal" text="Kami menyangrai biji dari petani Sumatera dan Jawa Barat setiap minggu." />
        <FeatureCard title="Ruang yang hangat" text="Lampu temaram, kursi empuk, dan stop kontak di setiap meja." />
        <FeatureCard title="Wi-Fi kencang" text="Cocok untuk mengerjakan tugas atau sekadar mengobrol lama." />
      </div>
    </section>
  );
}
