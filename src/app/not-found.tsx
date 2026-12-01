import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page narrow">
      <header className="page-head">
        <p className="eyebrow">Off the map</p>
        <h1>This page isn’t on our atlas.</h1>
      </header>
      <p><Link href="/" className="button">Back to the start</Link></p>
    </div>
  );
}
