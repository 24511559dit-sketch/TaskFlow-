
import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Complete React Assignment',
      subject: 'Web Development',
      priority: 'High',
      completed: false
    },
    {
      id: 2,
      title: 'Prepare for Database Exam',
      subject: 'DBMS',
      priority: 'Medium',
      completed: false
    },
    {
      id: 3,
      title: 'Complete Project Report',
      subject: 'Mini Project',
      priority: 'Low',
      completed: true
    }
  ])

  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')

  const addTask = (e) => {
    e.preventDefault()

    if (!title.trim() || !subject.trim()) {
      alert('Please fill in all fields')
      return
    }

    const newTask = {
      id: Date.now(),
      title,
      subject,
      priority: 'Medium',
      completed: false
    }

    setTasks([...tasks, newTask])
    setTitle('')
    setSubject('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const completed = tasks.filter(task => task.completed).length
  const pending = tasks.length - completed

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskFlow.</h2>
        <p>STUDENT WORKSPACE</p>
        <nav>
          <a className="active">Dashboard</a>
          <a>My Tasks</a>
        </nav>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>My Dashboard</h1>
            <p>Organize your studies. Stay productive.</p>
          </div>
          <span className="user-icon">S</span>
        </header>

        <section className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <h2>{pending}</h2>
          </div>
          <div className="stat-card">
            <h3>Completed Tasks</h3>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="task-section">
          <h2>Add New Task</h2>

          <form onSubmit={addTask} className="task-form">
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Enter subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />

            <button type="submit">+ Add Task</button>
          </form>
        </section>

        <section className="task-section">
          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
            <p>No tasks yet. Add your first task!</p>
          ) : (
            tasks.map(task => (
              <div className="task-card" key={task.id}>
                <div className="task-info">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <div>
                    <h3 className={task.completed ? 'done' : ''}>
                      {task.title}
                    </h3>
                    <p>{task.subject} · {task.priority} Priority</p>
                  </div>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App

