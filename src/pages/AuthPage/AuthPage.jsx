import React from 'react'
import "./Authpage.css"
import axios from "axios"
import { useState } from 'react'
import LoginForm from '../../components/LoginForm/LoginForm'
import RegisterForm from '../../components/RegisterForm/RegisterForm'
import { useNavigate } from 'react-router-dom'


function AuthPage() {
  const navigate = useNavigate()
  const [registerPage, setRegisterPage] = useState(true)

  async function registerHook(data) {
    try {
      const response = await axios.post("http://localhost:4444/auth/register", data)

      if (response.status === 200) {
        console.log(response)
      }

    } catch (error) {
      console.error(error)
    }
  }

  async function loginHook(data) {
    try {
      const response = await axios.post("http://localhost:4444/auth/login", data)

      if (response.status === 200) {
        localStorage.setItem("token", response.data.token)
        window.dispatchEvent(new Event("storage"))
        navigate("/products")
      }

    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        {registerPage ? (
          <div>
            <RegisterForm registerHook={registerHook} />
            <p className="switch-text" onClick={() => setRegisterPage(false)}>
              Já tem conta? Ir para login
            </p>
          </div>
        ) : (
          <div>
            <LoginForm loginHook={loginHook} />
            <p className="switch-text" onClick={() => setRegisterPage(true)}>
              Não tem conta? Ir para registro
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AuthPage