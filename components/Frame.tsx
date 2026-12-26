import Link from "next/link";
import { site } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";

// The thin top and bottom bars shared by every page.
export default function Frame({ children, home = true }: { children: React.ReactNode; home?: boolean }) {
  return (
    <div className="page">
      <header className="bar bar-top reveal" style={{ "--d": "0.9s" } as React.CSSProperties}>
        {home ? (
          <p className="label">{site.status}</p>
        ) : (
          <Link className="label link-ink" href="/">
            Offline
          </Link>
        )}
        <p className="label">{site.location}</p>
      </header>

      {children}

      <footer className="bar bar-bottom reveal" style={{ "--d": "0.9s" } as React.CSSProperties}>
        <a className="label link" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <ThemeToggle />
      </footer>
    </div>
  );
}
