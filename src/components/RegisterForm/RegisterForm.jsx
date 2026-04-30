import React, { useState } from 'react'
import "../LoginForm/LoginForm"; // ou  reutilizar o css do login form, caso seja igual import "../LoginForm/LoginForm.css"
import "./RegisterForm.css"
export default function RegisterForm(props) {

  const [user,setUser] = useState({
    name:"",
    email:"",
    age:0,
    password:"",
    confirmPassword:"",
  })

  function handleSubmit(e) {
    e.preventDefault()
    props.registerHook(user)
  }

  return (
    <div>
      <h1>Faça seu Registro</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <input
          type="number"
          placeholder="Age"
          value={user.age}
          onChange={(e) => setUser({ ...user, age: parseInt(e.target.value) })}
        />
        <input
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={user.confirmPassword}
          onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
        />
        <button type="submit">Register</button>
      </form>
    </div>
  )
}
