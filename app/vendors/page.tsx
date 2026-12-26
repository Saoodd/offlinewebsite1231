import type { Metadata } from "next";
import Frame from "@/components/Frame";
import VendorForm from "@/components/VendorForm";

export const metadata: Metadata = {
  title: "Vendor sign up | Offline",
  description: "Sign up your brand to take part in Offline, a pop-up in the United Arab Emirates.",
  alternates: { canonical: "/vendors" },
};

export default function VendorsPage() {
  return (
    <Frame home={false}>
      <main className="form-page">
        <h1 className="form-title reveal" style={{ "--d": "0.1s" } as React.CSSProperties}>
          Vendor sign up
        </h1>
        <p className="intro reveal" style={{ "--d": "0.25s" } as React.CSSProperties}>
          Tell us about your brand and we&apos;ll be in touch.
        </p>
        <div className="reveal" style={{ "--d": "0.4s" } as React.CSSProperties}>
          <VendorForm />
        </div>
      </main>
    </Frame>
  );
}
