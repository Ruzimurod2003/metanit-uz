import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Second School Day - School Blog",
  description: "Settling in and getting comfortable on the second day of school",
};

export default function SecondSchoolDay() {
  return (
    <article>
      <h1>My Second School Day</h1>
      <p>
        The second day was much easier than the first. I already knew where my
        classroom was, recognized some faces, and felt more confident navigating
        the school building.
      </p>
      <h2>What Changed</h2>
      <ul>
        <li>I arrived at school feeling less anxious</li>
        <li>Started conversations with classmates</li>
        <li>Participated more actively in class</li>
        <li>Began to understand the daily routine</li>
      </ul>
      <h2>New Discoveries</h2>
      <p>
        On the second day, I discovered the school library and the playground.
        These spaces quickly became my favorite spots during breaks.
      </p>
      <p>
        The transition from the first to the second day showed me how quickly
        we can adapt to new environments when we give ourselves a chance.
      </p>
    </article>
  );
}
