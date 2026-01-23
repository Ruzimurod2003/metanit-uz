import Link from "next/link";

export default function UniversityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div style={{ 
        backgroundColor: "#fff0f5", 
        padding: "1.5rem", 
        marginBottom: "2rem",
        borderRadius: "8px"
      }}>
        <h2 style={{ marginTop: 0 }}>University Section</h2>
        <p>Articles about university life, academics, and achievements</p>
        <nav style={{ marginTop: "1rem" }}>
          <Link 
            href="/blog/university/examination" 
            style={{ marginRight: "1rem", textDecoration: "underline" }}
          >
            Examination
          </Link>
          <Link 
            href="/blog/university/graduation"
            style={{ textDecoration: "underline" }}
          >
            Graduation
          </Link>
        </nav>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}
