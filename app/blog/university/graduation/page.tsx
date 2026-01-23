import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Graduation Day - University Blog",
  description: "Celebrating the culmination of years of hard work and dedication",
};

export default function Graduation() {
  return (
    <article>
      <h1>Graduation Day</h1>
      <p>
        Graduation day was one of the most memorable and emotional days of my
        life. It marked the end of an incredible journey and the beginning of
        a new chapter.
      </p>
      <h2>The Ceremony</h2>
      <p>
        The graduation ceremony was held in the university auditorium, filled
        with proud families, excited graduates, and distinguished faculty members.
      </p>
      <ul>
        <li>Wearing the cap and gown for the first time</li>
        <li>Walking across the stage to receive my diploma</li>
        <li>The applause from family and friends</li>
        <li>Taking photos with classmates and professors</li>
      </ul>
      <h2>Reflections</h2>
      <p>
        Looking back on my university years, I'm grateful for:
      </p>
      <ul>
        <li>The knowledge and skills I acquired</li>
        <li>The lifelong friendships I made</li>
        <li>The challenges that made me stronger</li>
        <li>The experiences that shaped who I am today</li>
      </ul>
      <h2>Moving Forward</h2>
      <p>
        Graduation is not an end, but a beginning. Armed with my education and
        experiences, I'm ready to face the challenges of the professional world
        and continue learning throughout my life.
      </p>
      <p>
        To all graduates: cherish these memories, stay connected with your peers,
        and never stop pursuing your dreams.
      </p>
    </article>
  );
}
