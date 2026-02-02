// Simple in-memory store for Vercel compatibility
// TODO: Replace with Vercel Postgres for persistence

export interface Task {
  id: number
  title: string
  description: string
  status: 'pending' | 'ongoing' | 'completed'
  priority: 'low' | 'medium' | 'high'
  created_at: string
  updated_at: string
  position: number
}

// In-memory store (resets on each cold start - for demo only)
let tasks: Task[] = []
let nextId = 1

export function getAllTasks(): Task[] {
  return [...tasks].sort((a, b) => a.position - b.position || 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
}

export function getTasksByStatus(status: string): Task[] {
  return tasks.filter(t => t.status === status).sort((a, b) => a.position - b.position)
}

export function createTask(title: string, description: string = '', priority: string = 'medium'): Task {
  const task: Task = {
    id: nextId++,
    title,
    description,
    status: 'pending',
    priority: priority as Task['priority'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    position: tasks.length
  }
  tasks.push(task)
  return task
}

export function updateTask(id: number, updates: Partial<Task>): Task | null {
  const index = tasks.findIndex(t => t.id === id)
  if (index === -1) return null
  
  tasks[index] = {
    ...tasks[index],
    ...updates,
    updated_at: new Date().toISOString()
  }
  return tasks[index]
}

export function deleteTask(id: number): boolean {
  const index = tasks.findIndex(t => t.id === id)
  if (index === -1) return false
  tasks.splice(index, 1)
  return true
}

export default { getAllTasks, getTasksByStatus, createTask, updateTask, deleteTask }
