import React from 'react'
import "./LoginForm.css"
import { useState } from 'react'

function LoginForm(props) {
    const [user, setUser] = useState({
        email: "",
        password: "",
    })
    
    const [showPassword, setShowPassword] = useState(false)
    const [rememberMe, setRememberMe] = useState(false)
    const [errors, setErrors] = useState({})
    const [touched, setTouched] = useState({})
    const [loading, setLoading] = useState(false)

    function validateField(name, value) {
        switch(name) {
            case 'email':
                if (!value.trim()) return 'Email é obrigatório'
                if (!/\S+@\S+\.\S+/.test(value)) return 'Email inválido'
                return ''
            case 'password':
                if (!value) return 'Senha é obrigatória'
                if (value.length < 6) return 'Senha deve ter pelo menos 6 caracteres'
                return ''
            default:
                return ''
        }
    }

    function handleChange(e) {
        const { name, value } = e.target
        setUser({...user, [name]: value})
        
        if (touched[name]) {
            const error = validateField(name, value)
            setErrors({...errors, [name]: error})
        }
    }

    function handleBlur(e) {
        const { name, value } = e.target
        setTouched({...touched, [name]: true})
        const error = validateField(name, value)
        setErrors({...errors, [name]: error})
    }

    async function handleSubmit(e) {
        e.preventDefault()
        
        // Validar todos os campos
        const newErrors = {}
        Object.keys(user).forEach(key => {
            const error = validateField(key, user[key])
            if (error) newErrors[key] = error
        })
        
        setErrors(newErrors)
        setTouched({
            email: true,
            password: true
        })
        
        if (Object.keys(newErrors).length === 0) {
            setLoading(true)
            try {
                await props.loginHook(user)
                if (rememberMe) {
                    // Salvar email no localStorage
                    localStorage.setItem('rememberedEmail', user.email)
                } else {
                    localStorage.removeItem('rememberedEmail')
                }
            } finally {
                setLoading(false)
            }
        }
    }

    // Carregar email salvo ao montar o componente
    React.useEffect(() => {
        const rememberedEmail = localStorage.getItem('rememberedEmail')
        if (rememberedEmail) {
            setUser(prev => ({...prev, email: rememberedEmail}))
            setRememberMe(true)
        }
    }, [])

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="login-icon">
                        🔐
                    </div>
                    <h1 className="login-title">Bem-vindo de volta</h1>
                    <p className="login-subtitle">Faça login para continuar</p>
                </div>

                {props.error && (
                    <div className="error-message">
                        <span>❌</span>
                        {props.error}
                    </div>
                )}

                {props.success && (
                    <div className="success-message">
                        <span>✓</span>
                        {props.success}
                    </div>
                )}

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>
                            <span className="label-icon">📧</span>
                            Email
                        </label>
                        <div className="input-wrapper">
                            <span className="input-icon">📧</span>
                            <input
                                type="email"
                                name="email"
                                placeholder="seu@email.com"
                                value={user.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={touched.email && errors.email ? 'error' : (touched.email && user.email ? 'success' : '')}
                                disabled={loading}
                            />
                        </div>
                        {touched.email && errors.email && <div className="field-error">{errors.email}</div>}
                    </div>

                    <div className="form-group">
                        <label>
                            <span className="label-icon">🔒</span>
                            Senha
                        </label>
                        <div className="input-wrapper password-wrapper">
                            <span className="input-icon">🔒</span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Digite sua senha"
                                value={user.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={touched.password && errors.password ? 'error' : (touched.password && user.password ? 'success' : '')}
                                disabled={loading}
                            />
                            <span 
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </span>
                        </div>
                        {touched.password && errors.password && <div className="field-error">{errors.password}</div>}
                    </div>

                    <div className="form-options">
                        <label className="checkbox-label">
                            <input 
                                type="checkbox" 
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                disabled={loading}
                            />
                            Lembrar-me
                        </label>
                        <a href="/forgot-password" className="forgot-link">
                            Esqueceu a senha?
                        </a>
                    </div>

                    <button 
                        type="submit" 
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="button-loading">
                                <span className="loading-spinner"></span>
                                Entrando...
                            </span>
                        ) : (
                            'Entrar'
                        )}
                    </button>
                </form>

                <div className="social-divider">
                    <div className="divider-line"></div>
                    <span className="divider-text">ou continue com</span>
                    <div className="divider-line"></div>
                </div>

                <div className="social-buttons">
                    <button className="social-button" onClick={props.onGoogleLogin}>
                        <span className="social-icon">G</span>
                        Google
                    </button>
                    <button className="social-button" onClick={props.onFacebookLogin}>
                        <span className="social-icon">f</span>
                        Facebook
                    </button>
                </div>

                <div className="register-link">
                    <span className="register-text">Não tem uma conta?</span>
                    <button 
                        type="button" 
                        className="register-link-button"
                        onClick={() => props.onSwitchToRegister()}
                        disabled={loading}
                    >
                        Criar conta grátis
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LoginForm