import Link from "next/link";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header style={{ padding: "1rem", borderBottom: "2px solid #ddd" }}>
        <h1>My Blog</h1>
        <nav style={{ marginTop: "1rem" }}>
          <Link href="/blog/landing-page" style={{ marginRight: "1rem" }}>
            Landing Page
          </Link>
          <Link href="/blog/school" style={{ marginRight: "1rem" }}>
            School
          </Link>
          <Link href="/blog/university">
            University
          </Link>
        </nav>
      </header>
      <main style={{ padding: "2rem" }}>
        {children}
      </main>
    </div>
  );
}
