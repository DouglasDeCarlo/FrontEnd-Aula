import React from 'react'
import "./LoginForm.css"
import { useState } from 'react'

export default function LoginForm(props) {

  const [user, setUser] = useState({
    email: "",
    password: "",
  })

  function handleSubmit(e) {
    e.preventDefault()
    props.loginHook(user)
  }

  return (
    <div>
      <h1>Faça seu Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
