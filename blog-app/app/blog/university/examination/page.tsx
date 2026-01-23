import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Examination Experience - University Blog",
  description: "My journey through university examinations and study strategies",
};

export default function Examination() {
  return (
    <article>
      <h1>University Examination Experience</h1>
      <p>
        University examinations are a different beast compared to school tests.
        They require deeper understanding, critical thinking, and excellent
        time management skills.
      </p>
      <h2>Preparation Strategies</h2>
      <ul>
        <li>Start studying at least two weeks before exams</li>
        <li>Create comprehensive study notes and summaries</li>
        <li>Form study groups with classmates</li>
        <li>Practice with past exam papers</li>
        <li>Get adequate sleep and maintain a healthy diet</li>
      </ul>
      <h2>During the Exam</h2>
      <p>
        The key to performing well during exams is staying calm and managing
        your time wisely. I learned to:
      </p>
      <ul>
        <li>Read all questions carefully before starting</li>
        <li>Allocate time proportionally to question marks</li>
        <li>Answer the questions I'm most confident about first</li>
        <li>Leave time for review at the end</li>
      </ul>
      <h2>Lessons Learned</h2>
      <p>
        Examinations taught me discipline, perseverance, and the importance of
        consistent effort. Success in exams is not just about intelligence, but
        about preparation and mindset.
      </p>
    </article>
  );
}
