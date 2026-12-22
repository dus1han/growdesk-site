import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found — GrowDesk", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="hero" style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div className="wrap">
        <h1 style={{ marginBottom: 12 }}>Page not found</h1>
        <p className="sub" style={{ margin: "0 auto 28px" }}>
          That page doesn&apos;t exist.
        </p>
        <a className="btn" href="/">
          Back to GrowDesk
        </a>
      </div>
    </main>
  );
}
