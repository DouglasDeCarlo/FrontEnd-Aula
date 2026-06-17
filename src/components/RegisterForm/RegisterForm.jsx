import React, { useState } from "react";
import "./RegisterForm.css";

export default function RegisterForm(props) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    age: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!user.name || !user.email || !user.password) {
      setError("Preenche os campos básicos.");
      return;
    }

    if (user.password !== user.confirmPassword) {
      setError("As senhas não batem.");
      return;
    }

    if (user.age && Number(user.age) < 0) {
      setError("Idade inválida.");
      return;
    }

    setError("");
    setLoading(true);

    Promise.resolve(props.registerHook(user))
      .finally(() => setLoading(false));
  }

  return (
    <div className="register-container">
      <h1>Registro</h1>

      <form onSubmit={handleSubmit} className="register-form">
        <input
          type="text"
          placeholder="Nome"
          value={user.name}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Idade"
          value={user.age}
          onChange={(e) =>
            setUser({ ...user, age: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Senha"
          value={user.password}
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Confirmar senha"
          value={user.confirmPassword}
          onChange={(e) =>
            setUser({ ...user, confirmPassword: e.target.value })
          }
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Criando conta..." : "Registrar"}
        </button>
      </form>
    </div>
  );
}