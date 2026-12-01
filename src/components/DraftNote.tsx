export function DraftNote({ children = "Draft copy. Details to be confirmed before launch." }: { children?: React.ReactNode }) {
  return <p className="draft-note">{children}</p>;
}
