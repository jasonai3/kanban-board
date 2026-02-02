'use client'

import { useState } from 'react'

interface AddTaskFormProps {
  onAdd: (title: string, description: string, priority: string) => void
}

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    
    onAdd(title.trim(), description.trim(), priority)
    setTitle('')
    setDescription('')
    setPriority('medium')
    setIsOpen(false)
  }
  
  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="add-btn">
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add Task
      </button>
    )
  }
  
  return (
    <form onSubmit={handleSubmit} className="add-form">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input"
          placeholder="Task title..."
          autoFocus
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="form-textarea"
          placeholder="Optional description..."
          rows={2}
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="form-select"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      
      <div className="form-buttons">
        <button type="submit" className="btn-primary">Add Task</button>
        <button type="button" onClick={() => setIsOpen(false)} className="btn-secondary">Cancel</button>
      </div>
    </form>
  )
}
