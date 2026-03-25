import { useState } from "react"
import axios from "axios"
import "../App.css"

function Login({ setPage }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
const login = async () => {
  if (!username || !password) {
    setError("Fill all fields");
    return;
  }

  try {
    const res = await axios.post("http://localhost:5000/auth/login", { 
      email: username, 
      password: password 
    });

    if (res.data.userId) {
      localStorage.setItem("userId", res.data.userId);
      setPage("todo");
    } else {
      setError("Response missing user data");
    }

  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }
};
  return (
    <div>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input className="input-field" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input className="input-field" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="button" onClick={login}>Login</button>
      <p onClick={() => setPage("register")} style={{ cursor: "pointer", color: "#ba0bca" }}>Go to Register</p>
    </div>
  )
}

export default Login