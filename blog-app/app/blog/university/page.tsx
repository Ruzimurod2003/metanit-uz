import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "University Section - My Blog",
  description: "Articles about university life, academics, and achievements",
};

export default function UniversityPage() {
  return (
    <div>
      <h1>University Articles</h1>
      <p>
        Welcome to the University section! Explore articles about academic
        life, challenges, and achievements during my university years.
      </p>
      <section style={{ marginTop: "2rem" }}>
        <h2>Available Articles</h2>
        <ul style={{ lineHeight: "2" }}>
          <li>
            <Link href="/blog/university/examination" style={{ textDecoration: "underline" }}>
              <strong>Examination</strong>
            </Link>
            {" - "}My journey through university examinations and study strategies
          </li>
          <li>
            <Link href="/blog/university/graduation" style={{ textDecoration: "underline" }}>
              <strong>Graduation</strong>
            </Link>
            {" - "}Celebrating the culmination of years of hard work and dedication
          </li>
        </ul>
      </section>
    </div>
  );
}
