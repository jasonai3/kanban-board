'use client'

import { Task } from '@/lib/db'
import TaskCard from './TaskCard'

interface ColumnProps {
  title: string
  status: 'pending' | 'ongoing' | 'completed'
  tasks: Task[]
  onUpdate: (id: number, updates: Partial<Task>) => void
  onDelete: (id: number) => void
}

export default function Column({ title, status, tasks, onUpdate, onDelete }: ColumnProps) {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.add('drag-over')
  }
  
  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('drag-over')
  }
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.remove('drag-over')
    
    const taskId = parseInt(e.dataTransfer.getData('taskId'))
    if (taskId) {
      onUpdate(taskId, { status })
    }
  }
  
  return (
    <div className="column">
      <div className="column-header">
        <div className={`column-dot ${status}`}></div>
        <h2 className="column-title">{title}</h2>
        <span className="column-count">({tasks.length})</span>
      </div>
      
      <div
        className="column-tasks"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
        
        {tasks.length === 0 && (
          <div className="empty-column">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  )
}
