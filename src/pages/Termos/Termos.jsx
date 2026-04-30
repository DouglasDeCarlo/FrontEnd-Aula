import React from 'react'
import "./Termos.css"

function Termos() {
  return (
    <div className="terms-container">
      <div className="terms-card">
        
        <h1 className="terms-title">📜 Termos de Serviço</h1>
        <p className="terms-subtitle">
          Última atualização: 23/04/2026
        </p>

        <section className="terms-section">
          <h2>1. Aceitação dos termos</h2>
          <p>
            Ao utilizar esta aplicação, você concorda com estes termos.
            Se não concordar, não deve utilizar o serviço.
          </p>
        </section>

        <section className="terms-section">
          <h2>2. Uso da plataforma</h2>
          <p>
            Você se compromete a usar o sistema de forma legal, sem tentar
            comprometer a segurança ou funcionamento da aplicação.
          </p>
        </section>

        <section className="terms-section">
          <h2>3. Conta do usuário</h2>
          <p>
            Você é responsável pelas informações da sua conta e pela proteção
            da sua senha.
          </p>
        </section>

        <section className="terms-section">
          <h2>4. Modificações</h2>
          <p>
            Podemos alterar estes termos a qualquer momento. O uso contínuo
            da plataforma significa aceitação das mudanças.
          </p>
        </section>

        <button className="terms-button" onClick={() => window.history.back()}>
          Voltar
        </button>

      </div>
    </div>
  )
}

export default Termos