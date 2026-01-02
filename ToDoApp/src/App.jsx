import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToDoApp from './ToDoApp/ToDoApp'

function App() {
  const [count, setCount] = useState(0)

  return <center class="to-do-container">
    <ToDoApp></ToDoApp>
  </center>
}

export default App