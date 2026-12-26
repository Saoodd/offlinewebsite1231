import Image from "next/image";
import { site } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";
import logoNavy from "@/public/brand/offline-logo-navy.png";
import logoInverted from "@/public/brand/offline-logo-inverted.png";

export default function Offline() {
  return (
    <div className="page">
      <header className="bar bar-top reveal" style={{ "--d": "0.9s" } as React.CSSProperties}>
        <p className="label">{site.status}</p>
        <p className="label">{site.location}</p>
      </header>

      <main className="hero">
        <h1 className="logo reveal" style={{ "--d": "0.15s" } as React.CSSProperties}>
          <Image src={logoNavy} alt={site.name} priority sizes="(max-width: 767px) 70vw, 440px" className="only-light" />
          <Image src={logoInverted} alt={site.name} priority sizes="(max-width: 767px) 70vw, 440px" className="only-dark" />
        </h1>
        <p className="tagline reveal" style={{ "--d": "0.55s" } as React.CSSProperties}>
          {site.tagline}
        </p>
        <p className="intro reveal" style={{ "--d": "0.7s" } as React.CSSProperties}>
          {site.description}
        </p>
      </main>

      <footer className="bar bar-bottom reveal" style={{ "--d": "0.9s" } as React.CSSProperties}>
        <a className="label link" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <ThemeToggle />
      </footer>
    </div>
  );
}
