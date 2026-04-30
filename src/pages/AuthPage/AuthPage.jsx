import React from 'react'
import "./Authpage.css"
import Axios from "axios"
import { useState } from 'react'
import LoginForm from '../../components/LoginForm/LoginForm'
import RegisterForm from '../../components/RegisterForm/RegisterForm'


function AuthPage() {
    const [registerPage, setRegisterPage] = useState(true)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    async function registerHook(data) {
        setLoading(true)
        setError('')
        setSuccess('')

        try {
            const response = await Axios.post("http://localhost:4444/auth/register", data)

            if (response.status === 200) {
                console.log(response.data)
                setSuccess('Registro realizado com sucesso!')
                setTimeout(() => {
                    setRegisterPage(false)
                    setSuccess('')
                }, 2000)
            }
        } catch (error) {
            console.error("Erro ao registrar:", error)
            setError(error.response?.data?.message || 'Erro ao registrar. Tente novamente.')
        } finally {
            setLoading(false)
        }
    }

    async function loginHook(data) {
        setLoading(true)
        setError('')
        setSuccess('')

        try {
            const response = await Axios.post("http://localhost:4444/auth/login", data)

            if (response.status === 200) {
                console.log(response.data)
                setSuccess('Login realizado com sucesso!')
                // Aqui você pode redirecionar o usuário ou salvar o token
                // localStorage.setItem('token', response.data.token)
            }
        } catch (error) {
            console.error("Erro ao logar:", error)
            setError(error.response?.data?.message || 'Erro ao fazer login. Verifique suas credenciais.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                {registerPage ? (
                    <>
                        <h2 className="auth-title">Criar Conta</h2>
                        <p className="auth-subtitle">Preencha os dados abaixo para se registrar</p>
                        <RegisterForm registerHook={registerHook} isRegister={false} loading={loading} />

                        <div className="toggle-button">
                            <span>Já tem uma conta? </span>
                            <span
                                className="toggle-link"
                                onClick={() => setRegisterPage(false)}
                            >
                                Faça login
                            </span>
                        </div>
                    </>
                ) : (
                    <>
                        <h2 className="auth-title">Bem-vindo de volta</h2>
                        <p className="auth-subtitle">Faça login para continuar</p>
                        <LoginForm loginHook={registerHook} isRegister={true} loading={loading} />

                        <div className="toggle-button">
                            <span>Não tem uma conta? </span>
                            <span
                                className="toggle-link"
                                onClick={() => setRegisterPage(true)}
                            >
                                Registre-se
                            </span>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default AuthPage