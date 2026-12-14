import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Kriyavanta Technologies home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>Kriyavanta<span className="brand-name-small">Technologies</span></span>
    </Link>
  );
}
