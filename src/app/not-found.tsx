import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page narrow">
      <header className="page-head">
        <h1>Off the map.</h1>
        <p className="page-head__lede">This page isn’t on our atlas.</p>
      </header>
      <p><Link href="/" className="button">Back to the start</Link></p>
    </div>
  );
}
