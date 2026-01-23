import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "First School Day - School Blog",
  description: "My experience and memories from the very first day of school",
};

export default function FirstSchoolDay() {
  return (
    <article>
      <h1>My First School Day</h1>
      <p>
        The first day of school was both exciting and nerve-wracking. I remember
        waking up early in the morning, putting on my new uniform, and feeling a
        mix of anticipation and anxiety.
      </p>
      <h2>What I Remember</h2>
      <ul>
        <li>Meeting my teacher for the first time</li>
        <li>Finding my assigned seat in the classroom</li>
        <li>Making my first friend during lunch break</li>
        <li>Learning to write my name on the board</li>
      </ul>
      <h2>Key Takeaways</h2>
      <p>
        Looking back, the first day taught me that new beginnings are always
        challenging, but they open doors to wonderful experiences and friendships.
      </p>
    </article>
  );
}
