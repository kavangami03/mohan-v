import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="nf">
      <h1>This door leads nowhere</h1>
      <Link href="/" className="btn">
        Back to the invitation
      </Link>
    </main>
  );
}
