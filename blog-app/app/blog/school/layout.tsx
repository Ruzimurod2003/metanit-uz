import Link from "next/link";

export default function SchoolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div style={{ 
        backgroundColor: "#f0f8ff", 
        padding: "1.5rem", 
        marginBottom: "2rem",
        borderRadius: "8px"
      }}>
        <h2 style={{ marginTop: 0 }}>School Section</h2>
        <p>Explore stories and memories from school days</p>
        <nav style={{ marginTop: "1rem" }}>
          <Link 
            href="/blog/school/first-school-day" 
            style={{ marginRight: "1rem", textDecoration: "underline" }}
          >
            First School Day
          </Link>
          <Link 
            href="/blog/school/second-school-day"
            style={{ textDecoration: "underline" }}
          >
            Second School Day
          </Link>
        </nav>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}
