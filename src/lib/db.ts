import Database from 'better-sqlite3'
import path from 'path'

const dbPath = path.join(process.cwd(), 'data', 'kanban.db')

// Ensure data directory exists
import fs from 'fs'
const dataDir = path.dirname(dbPath)
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const db = new Database(dbPath)

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    priority TEXT DEFAULT 'medium',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    position INTEGER DEFAULT 0
  )
`)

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

export function getAllTasks(): Task[] {
  return db.prepare('SELECT * FROM tasks ORDER BY position ASC, created_at DESC').all() as Task[]
}

export function getTasksByStatus(status: string): Task[] {
  return db.prepare('SELECT * FROM tasks WHERE status = ? ORDER BY position ASC').all(status) as Task[]
}

export function createTask(title: string, description: string = '', priority: string = 'medium'): Task {
  const result = db.prepare(
    'INSERT INTO tasks (title, description, priority, status) VALUES (?, ?, ?, ?)'
  ).run(title, description, priority, 'pending')
  
  return db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid) as Task
}

export function updateTask(id: number, updates: Partial<Task>): Task | null {
  const fields: string[] = []
  const values: any[] = []
  
  if (updates.title !== undefined) { fields.push('title = ?'); values.push(updates.title) }
  if (updates.description !== undefined) { fields.push('description = ?'); values.push(updates.description) }
  if (updates.status !== undefined) { fields.push('status = ?'); values.push(updates.status) }
  if (updates.priority !== undefined) { fields.push('priority = ?'); values.push(updates.priority) }
  if (updates.position !== undefined) { fields.push('position = ?'); values.push(updates.position) }
  
  fields.push('updated_at = CURRENT_TIMESTAMP')
  values.push(id)
  
  db.prepare(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`).run(...values)
  
  return db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as Task | null
}

export function deleteTask(id: number): boolean {
  const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id)
  return result.changes > 0
}

export default db
