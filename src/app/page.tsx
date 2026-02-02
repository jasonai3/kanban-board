import KanbanBoard from '@/components/KanbanBoard'

export default function Home() {
  return (
    <main className="container">
      <div className="header">
        <h1>⚡ Task Board</h1>
        <p>Jason & Joseph&apos;s project tracker</p>
      </div>
      
      <KanbanBoard />
    </main>
  )
}
