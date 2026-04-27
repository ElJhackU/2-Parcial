import NoteCard from "../components/molecules/NoteCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-200 flex flex-col items-center gap-4 p-6">
      <NoteCard status="active" />
      <NoteCard status="future" />
      <NoteCard status="completed" />
    </main>
  );
}
