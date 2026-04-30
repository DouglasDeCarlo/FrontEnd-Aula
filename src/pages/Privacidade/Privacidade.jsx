import React from 'react'
import "./Privacidade.css"

function Privacidade() {
  return (
    <div className="privacy-container">
      <div className="privacy-card">

        <h1 className="privacy-title">🔐 Política de Privacidade</h1>
        <p className="privacy-subtitle">
          Última atualização: 23/04/2026
        </p>

        <section className="privacy-section">
          <h2>1. Coleta de dados</h2>
          <p>
            Coletamos informações básicas como nome e email para criação de conta
            e autenticação do usuário.
          </p>
        </section>

        <section className="privacy-section">
          <h2>2. Uso das informações</h2>
          <p>
            Seus dados são usados apenas para funcionamento da aplicação,
            autenticação e melhoria da experiência.
          </p>
        </section>

        <section className="privacy-section">
          <h2>3. Armazenamento</h2>
          <p>
            Os dados são armazenados de forma segura em servidores protegidos.
          </p>
        </section>

        <section className="privacy-section">
          <h2>4. Compartilhamento</h2>
          <p>
            Não compartilhamos seus dados com terceiros sem consentimento.
          </p>
        </section>

        <button className="privacy-button" onClick={() => window.history.back()}>
          Voltar
        </button>

      </div>
    </div>
  )
}

export default Privacidade