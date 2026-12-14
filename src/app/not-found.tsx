import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-header"><div className="shell"><h1>Page not found</h1>
      <p>The page you requested may have moved.</p><Link className="button" href="/">Return Home</Link>
    </div></div>
  );
}
