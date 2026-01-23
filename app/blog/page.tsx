export default function BlogPage() {
  return (
    <div>
      <h1>Welcome to My Blog</h1>
      <p>Select a section from the navigation above to explore blog posts.</p>
      
      <div style={{ marginTop: "2rem" }}>
        <section style={{ marginBottom: "2rem" }}>
          <h2>📚 School</h2>
          <p>Stories and memories from school days, including first experiences and adventures.</p>
        </section>
        
        <section style={{ marginBottom: "2rem" }}>
          <h2>🎓 University</h2>
          <p>Articles about university life, academics, examinations, and graduation.</p>
        </section>
      </div>
    </div>
  );
}
