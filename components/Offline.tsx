import Link from "next/link";
import { site } from "@/lib/site";
import Frame from "@/components/Frame";
import Logo from "@/components/Logo";

export default function Offline() {
  return (
    <Frame>
      <main className="hero">
        <div className="reveal" style={{ "--d": "0.15s" } as React.CSSProperties}>
          <Logo as="h1" />
        </div>
        <p className="tagline reveal" style={{ "--d": "0.55s" } as React.CSSProperties}>
          {site.tagline}
        </p>
        <p className="intro reveal" style={{ "--d": "0.7s" } as React.CSSProperties}>
          {site.description}
        </p>
        <Link href="/vendors" className="button-line reveal" style={{ "--d": "0.85s" } as React.CSSProperties}>
          Vendor sign up
        </Link>
      </main>
    </Frame>
  );
}
