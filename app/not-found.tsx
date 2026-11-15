import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="lost">
      <h1>Page not found</h1>
      <Link className="pill" href="/">Back to Swaminarayan City</Link>
    </main>
  );
}
