import Link from "next/link";

export default function SchoolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <aside style={{ 
        width: "250px",
        backgroundColor: "#f0f8ff", 
        padding: "1.5rem", 
        borderRadius: "8px",
        height: "fit-content",
        position: "sticky",
        top: "2rem"
      }}>
        <h2 style={{ marginTop: 0 }}>School Section</h2>
        <p style={{ fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          Explore stories and memories from school days
        </p>
        <nav>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li style={{ marginBottom: "0.75rem" }}>
              <Link 
                href="/blog/school" 
                style={{ textDecoration: "underline" }}
              >
                Overview
              </Link>
            </li>
            <li style={{ marginBottom: "0.75rem" }}>
              <Link 
                href="/blog/school/first-school-day" 
                style={{ textDecoration: "underline" }}
              >
                First School Day
              </Link>
            </li>
            <li style={{ marginBottom: "0.75rem" }}>
              <Link 
                href="/blog/school/second-school-day"
                style={{ textDecoration: "underline" }}
              >
                Second School Day
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main style={{ flex: 1, minWidth: 0 }}>
        {children}
      </main>
    </div>
  );
}
