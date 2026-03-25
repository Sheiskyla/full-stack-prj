import { useState, useEffect } from "react"
import axios from "axios"
import "../App.css"

function Todo({ setPage }) {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState("")
  const token = localStorage.getItem("token")

  const getTodos = () => axios.get("http://localhost:5000/todo", { headers:{Authorization:token} }).then(res=>setTodos(res.data))
  const addTodo = () => { if(!title) return; axios.post("http://localhost:5000/todo",{title},{headers:{Authorization:token}}).then(()=>{ setTitle(""); getTodos() }) }
  const toggle = (id, done) => axios.put(`http://localhost:5000/todo/${id}`,{completed:!done},{headers:{Authorization:token}}).then(()=>getTodos())
  const remove = id => axios.delete(`http://localhost:5000/todo/${id}`,{headers:{Authorization:token}}).then(()=>getTodos())
  const logout = () => { localStorage.removeItem("token"); setPage("login") }

  useEffect(()=>getTodos(),[])

  return (
    <div>
      <h2>Todo App</h2>
      <input placeholder="Add task" value={title} onChange={e=>setTitle(e.target.value)} />
      <button onClick={addTodo}>Add</button>

      {todos.map(t=>(
        <div key={t._id}>
          <span onClick={()=>toggle(t._id,t.completed)} style={{textDecoration:t.completed?"line-through":"none", cursor:"pointer"}}>{t.title}</span>
          <button onClick={()=>remove(t._id)}>Delete</button>
        </div>
      ))}

      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Todo