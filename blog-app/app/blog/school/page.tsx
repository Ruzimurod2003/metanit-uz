import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "School Section - My Blog",
  description: "Explore stories and memories from my school days",
};

export default function SchoolPage() {
  return (
    <div>
      <h1>School Articles</h1>
      <p>
        Welcome to the School section! Here you'll find stories and memories
        from my school days.
      </p>
      <section style={{ marginTop: "2rem" }}>
        <h2>Available Articles</h2>
        <ul style={{ lineHeight: "2" }}>
          <li>
            <Link href="/blog/school/first-school-day" style={{ textDecoration: "underline" }}>
              <strong>First School Day</strong>
            </Link>
            {" - "}My experience and memories from the very first day of school
          </li>
          <li>
            <Link href="/blog/school/second-school-day" style={{ textDecoration: "underline" }}>
              <strong>Second School Day</strong>
            </Link>
            {" - "}Settling in and getting comfortable on the second day
          </li>
        </ul>
      </section>
    </div>
  );
}
