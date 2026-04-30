import React from 'react'
import "./RegisterForm.css"
import { useState } from 'react'

function RegisterForm(props) {
    const [user, setUser] = useState({
        name: "",
        email: "",
        age: "",
        password: "",
        confirmPassword: "",
    })
    
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [errors, setErrors] = useState({})
    const [touched, setTouched] = useState({})

    function validateField(name, value) {
        switch(name) {
            case 'name':
                if (!value.trim()) return 'Nome é obrigatório'
                if (value.length < 3) return 'Nome deve ter pelo menos 3 caracteres'
                return ''
            case 'email':
                if (!value.trim()) return 'Email é obrigatório'
                if (!/\S+@\S+\.\S+/.test(value)) return 'Email inválido'
                return ''
            case 'age':
                if (!value) return 'Idade é obrigatória'
                if (value < 18) return 'Você deve ter pelo menos 18 anos'
                if (value > 120) return 'Idade inválida'
                return ''
            case 'password':
                if (!value) return 'Senha é obrigatória'
                if (value.length < 6) return 'Senha deve ter pelo menos 6 caracteres'
                return ''
            case 'confirmPassword':
                if (!value) return 'Confirme sua senha'
                if (value !== user.password) return 'As senhas não coincidem'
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

    function handleSubmit(e) {
        e.preventDefault()
        
        // Validar todos os campos
        const newErrors = {}
        Object.keys(user).forEach(key => {
            const error = validateField(key, user[key])
            if (error) newErrors[key] = error
        })
        
        setErrors(newErrors)
        setTouched({
            name: true,
            email: true,
            age: true,
            password: true,
            confirmPassword: true
        })
        
        if (Object.keys(newErrors).length === 0) {
            props.registerHook(user)
        }
    }

    function getPasswordStrength(password) {
        if (!password) return 0
        let strength = 0
        if (password.length >= 6) strength++
        if (password.length >= 10) strength++
        if (/[0-9]/.test(password)) strength++
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
        if (/[!@#$%^&*]/.test(password)) strength++
        return Math.min(strength, 4)
    }

    const passwordStrength = getPasswordStrength(user.password)
    const strengthText = ['Muito fraca', 'Fraca', 'Média', 'Forte', 'Muito forte']

    return (
        <div className="register-container">
            <div className="register-card">
                <div className="register-header">
                    <div className="register-icon">
                        📝
                    </div>
                    <h1 className="register-title">Criar Conta</h1>
                    <p className="register-subtitle">Preencha os dados abaixo para começar</p>
                </div>

                <form className="register-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>
                            <span className="label-icon">👤</span>
                            Nome completo
                            <span className="required-star">*</span>
                        </label>
                        <div className="input-wrapper">
                            <span className="input-icon">👤</span>
                            <input
                                type="text"
                                name="name"
                                placeholder="Digite seu nome completo"
                                value={user.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={touched.name && errors.name ? 'error' : (touched.name && user.name ? 'success' : '')}
                            />
                        </div>
                        {touched.name && errors.name && <div className="field-error">{errors.name}</div>}
                    </div>

                    <div className="form-group">
                        <label>
                            <span className="label-icon">📧</span>
                            Email
                            <span className="required-star">*</span>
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
                            />
                        </div>
                        {touched.email && errors.email && <div className="field-error">{errors.email}</div>}
                    </div>

                    <div className="form-group">
                        <label>
                            <span className="label-icon">🎂</span>
                            Idade
                            <span className="required-star">*</span>
                        </label>
                        <div className="input-wrapper">
                            <span className="input-icon">🎂</span>
                            <input
                                type="number"
                                name="age"
                                placeholder="Sua idade"
                                value={user.age}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={touched.age && errors.age ? 'error' : (touched.age && user.age ? 'success' : '')}
                            />
                        </div>
                        {touched.age && errors.age && <div className="field-error">{errors.age}</div>}
                    </div>

                    <div className="form-group">
                        <label>
                            <span className="label-icon">🔒</span>
                            Senha
                            <span className="required-star">*</span>
                        </label>
                        <div className="input-wrapper password-wrapper">
                            <span className="input-icon">🔒</span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Crie uma senha"
                                value={user.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={touched.password && errors.password ? 'error' : (touched.password && user.password ? 'success' : '')}
                            />
                            <span 
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </span>
                        </div>
                        {touched.password && errors.password && <div className="field-error">{errors.password}</div>}
                        
                        {user.password && !errors.password && (
                            <div className="password-strength">
                                <div className="strength-bar">
                                    {[...Array(4)].map((_, i) => (
                                        <div 
                                            key={i} 
                                            className={`strength-segment ${i < passwordStrength ? 
                                                (passwordStrength <= 2 ? 'weak' : 
                                                passwordStrength === 3 ? 'medium' : 'strong') : ''}`}
                                        />
                                    ))}
                                </div>
                                <div className="strength-text">
                                    Força: {strengthText[passwordStrength]}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label>
                            <span className="label-icon">✓</span>
                            Confirmar Senha
                            <span className="required-star">*</span>
                        </label>
                        <div className="input-wrapper password-wrapper">
                            <span className="input-icon">✓</span>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirme sua senha"
                                value={user.confirmPassword}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={touched.confirmPassword && errors.confirmPassword ? 'error' : (touched.confirmPassword && user.confirmPassword ? 'success' : '')}
                            />
                            <span 
                                className="password-toggle"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                            </span>
                        </div>
                        {touched.confirmPassword && errors.confirmPassword && <div className="field-error">{errors.confirmPassword}</div>}
                    </div>

                    <div className="form-group terms-group">
                        <input type="checkbox" className="terms-checkbox" required />
                        <label>
                            Eu li e concordo com os 
                            <a href="/terms" className="terms-link"> Termos de Serviço</a> e 
                            <a href="/privacy" className="terms-link"> Política de Privacidade</a>
                        </label>
                    </div>

                    <button type="submit" className="register-button" disabled={props.loading}>
                        {props.loading ? (
                            <span className="button-loading">
                                <span className="loading-spinner"></span>
                                Criando conta...
                            </span>
                        ) : (
                            'Criar Conta'
                        )}
                    </button>
                </form>

                <div className="login-link">
                    <span className="login-text">Já tem uma conta?</span>
                    <button 
                        type="button" 
                        className="login-link-button"
                        onClick={() => props.onSwitchToLogin()}
                    >
                        Faça login
                    </button>
                </div>
            </div>
        </div>
    )
}

export default RegisterForm