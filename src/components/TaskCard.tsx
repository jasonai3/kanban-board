'use client'

import { Task } from '@/lib/db'

interface TaskCardProps {
  task: Task
  onUpdate: (id: number, updates: Partial<Task>) => void
  onDelete: (id: number) => void
}

export default function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('taskId', task.id.toString())
      }}
      className="task-card"
    >
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <button
          onClick={() => onDelete(task.id)}
          className="task-delete"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      
      <div className="task-footer">
        <span className={`task-priority ${task.priority}`}>
          {task.priority}
        </span>
        <span className="task-date">
          {new Date(task.created_at).toLocaleDateString()}
        </span>
      </div>
    </div>
  )
}
