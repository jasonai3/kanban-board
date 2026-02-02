'use client'

import { useState, useEffect } from 'react'
import { Task } from '@/lib/db'
import Column from './Column'
import AddTaskForm from './AddTaskForm'

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetchTasks()
  }, [])
  
  const fetchTasks = async () => {
    try {
      const response = await fetch('/api/tasks')
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const addTask = async (title: string, description: string, priority: string) => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, priority }),
      })
      const newTask = await response.json()
      setTasks([...tasks, newTask])
    } catch (error) {
      console.error('Failed to add task:', error)
    }
  }
  
  const updateTask = async (id: number, updates: Partial<Task>) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })
      const updatedTask = await response.json()
      setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)))
    } catch (error) {
      console.error('Failed to update task:', error)
    }
  }
  
  const deleteTask = async (id: number) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
      setTasks(tasks.filter((t) => t.id !== id))
    } catch (error) {
      console.error('Failed to delete task:', error)
    }
  }
  
  const pendingTasks = tasks.filter((t) => t.status === 'pending')
  const ongoingTasks = tasks.filter((t) => t.status === 'ongoing')
  const completedTasks = tasks.filter((t) => t.status === 'completed')
  
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }
  
  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <AddTaskForm onAdd={addTask} />
      </div>
      
      <div className="board">
        <Column
          title="Pending"
          status="pending"
          tasks={pendingTasks}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
        <Column
          title="Ongoing"
          status="ongoing"
          tasks={ongoingTasks}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
        <Column
          title="Completed"
          status="completed"
          tasks={completedTasks}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  )
}
