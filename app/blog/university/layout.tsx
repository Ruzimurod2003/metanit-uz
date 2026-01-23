import Link from "next/link";

export default function UniversityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <aside style={{ 
        width: "250px",
        backgroundColor: "#fff0f5", 
        padding: "1.5rem", 
        borderRadius: "8px",
        height: "fit-content",
        position: "sticky",
        top: "2rem"
      }}>
        <h2 style={{ marginTop: 0 }}>University Section</h2>
        <p style={{ fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          Articles about university life, academics, and achievements
        </p>
        <nav>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li style={{ marginBottom: "0.75rem" }}>
              <Link 
                href="/blog/university" 
                style={{ textDecoration: "underline" }}
              >
                Overview
              </Link>
            </li>
            <li style={{ marginBottom: "0.75rem" }}>
              <Link 
                href="/blog/university/examination" 
                style={{ textDecoration: "underline" }}
              >
                Examination
              </Link>
            </li>
            <li style={{ marginBottom: "0.75rem" }}>
              <Link 
                href="/blog/university/graduation"
                style={{ textDecoration: "underline" }}
              >
                Graduation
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
