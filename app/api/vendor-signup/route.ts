import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const FIELDS = ["brand", "name", "phone", "email", "instagram", "category", "description"] as const;
const REQUIRED = ["brand", "name", "phone", "email", "category"] as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Please fill in the form again." }, { status: 400 });
  }

  // Bots fill the hidden field; quietly accept and drop.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const entry: Record<string, string> = {};
  for (const f of FIELDS) {
    const v = typeof body[f] === "string" ? (body[f] as string).trim() : "";
    entry[f] = v.slice(0, f === "description" ? 600 : 200);
  }
  if (REQUIRED.some((f) => !entry[f])) {
    return NextResponse.json({ ok: false, error: "Please fill in every field marked as needed." }, { status: 400 });
  }
  if (!/^\S+@\S+\.\S+$/.test(entry.email)) {
    return NextResponse.json({ ok: false, error: "Please check your email address." }, { status: 400 });
  }

  if (!site.vendorSheetUrl) {
    return NextResponse.json({ ok: false, error: "Sign ups open soon. Please try again later." }, { status: 503 });
  }

  try {
    const res = await fetch(site.vendorSheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
      redirect: "follow",
      cache: "no-store",
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data || !data.ok) throw new Error("sheet");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "We couldn't save that just now. Please try again." },
      { status: 502 }
    );
  }
}
