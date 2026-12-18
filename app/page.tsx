import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>[Headline]</h1>
      <p>
        UP Interactive Society is the Computer Science student organization at
        UP Tacloban.
      </p>
      <Link href="/about">Learn more about us</Link>

      <div role="img" aria-label="Members in action photo placeholder">
        [Photo]
      </div>

      <section>
        <h2>What we do</h2>
        <article>
          <h3>[Activity 1]</h3>
          <p>[Activity 1 description]</p>
        </article>
        <article>
          <h3>[Activity 2]</h3>
          <p>[Activity 2 description]</p>
        </article>
        <article>
          <h3>[Activity 3]</h3>
          <p>[Activity 3 description]</p>
        </article>
      </section>
    </main>
  );
}
