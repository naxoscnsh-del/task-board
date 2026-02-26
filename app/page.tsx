import { TaskBoard } from "@/components/TaskBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Task Board</h1>
        <TaskBoard />
      </div>
    </main>
  );
}
