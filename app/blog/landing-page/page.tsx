import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Landing Page",
  description: "Welcome to my blog - explore articles about school and university life",
};

export default function LandingPage() {
  return (
    <div>
      <h1>Welcome to My Blog</h1>
      <p>
        This is the landing page for my blog. Here you can explore various
        articles and stories.
      </p>
      <section style={{ marginTop: "2rem" }}>
        <h2>Available Sections</h2>
        <ul>
          <li>
            <strong>School:</strong> Stories and experiences from school days
          </li>
          <li>
            <strong>University:</strong> Articles about university life and academics
          </li>
        </ul>
      </section>
      <p style={{ marginTop: "2rem" }}>
        Use the navigation menu above to explore different sections of the blog.
      </p>
    </div>
  );
}
