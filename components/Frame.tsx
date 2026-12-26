import { site } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";

// The thin top and bottom bars shared by every page.
export default function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      <header className="bar bar-top reveal" style={{ "--d": "0.9s" } as React.CSSProperties}>
        <p className="label">{site.status}</p>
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
