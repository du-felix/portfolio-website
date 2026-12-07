import Link from "next/link";

/**
 * 404. Same column, same type, four lines of text. The default Next.js page is
 * centred and styled inline, which would be the only screen on the site that
 * doesn't look like the rest of it.
 */
export default function NotFound() {
  return (
    <div className="page">
      <h1>Not found</h1>
      <p>There is no page at this address.</p>
      <p>
        <Link href="/">Back to the front page</Link>
      </p>
    </div>
  );
}
