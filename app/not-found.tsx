import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>This page took<br /><em>a different turn.</em></h1>
      <p>The page may have moved, or the project is not published yet.</p>
      <Link className="button button-dark" href="/">Return to the portfolio <span>↗</span></Link>
    </main>
  );
}
