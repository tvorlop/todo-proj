import { useState } from 'react'

function App() {

  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  const toggleTask = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return { ...task, isComplete: !task.isComplete }
      } else {
        return task
      }
    }))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  return (
    <>
      <input 
        placeholder='New Task'
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <button onClick={() => {
        setTasks([
          ...tasks,
          { id: Date.now(), task: input, isComplete: false }
        ])
        setInput('')
      }}>Add</button>
      <ul>
        {tasks.map(item => 
          <li key={item.id}>
            <input type='checkbox' checked={item.isComplete} onChange={() => toggleTask(item.id)} />
            <span style={{ textDecoration: item.isComplete ? 'line-through' : 'none' }} >{item.task}</span>
          <button onClick={() => deleteTask(item.id)} >Delete</button>
          </li>)} 
      </ul>
    </>
  )
}
export default App
