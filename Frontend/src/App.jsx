import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Todo from './pages/Todo'
import './App.css'

function App() {
  const [page, setPage] = useState('login')

  return (
    <div className="app-container">
      <div className="app-box">
        {page === 'login' && <Login setPage={setPage} />}
        {page === 'register' && <Register setPage={setPage} />} 
        {page === 'todo' && <Todo setPage={setPage} />}
      </div>
    </div>
  )
}

export default App
 