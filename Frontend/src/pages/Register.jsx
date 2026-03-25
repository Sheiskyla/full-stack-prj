import { useState } from "react"
import axios from "axios"
import "../App.css"

function Register({ setPage }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const [fullname, setFullname] = useState("")
  const [error, setError] = useState("")

  const register = async () => {
    if (!username || !password || !email || !fullname) {
      setError("Fill all fields")
      return
    }
    try {
      const res = await axios.post("http://localhost:5000/auth/register", { username, password, email, fullname })
      alert(res.data.message)
      setPage("login")
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed")
    }
  }

  return (
    <div>
      <h2>Register</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input className="input-field" placeholder="Full Name" value={fullname} onChange={e => setFullname(e.target.value)} />
      <input className="input-field" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="input-field" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input className="input-field" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="button" onClick={register}>Register</button>
      <p onClick={() => setPage("login")} style={{ cursor: "pointer", color: "#c217b4" }}>Go to Login</p>
    </div>
  )
}

export default Register