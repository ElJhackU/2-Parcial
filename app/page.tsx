import NoteCard from "../components/notecard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-200 flex flex-col items-center p-6 gap-4">
      
      <NoteCard status="active" />

      <NoteCard status="future" />

      <NoteCard status="completed" />

    </main>
  );
}
