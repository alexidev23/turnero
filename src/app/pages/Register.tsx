import { useNavigate } from "react-router-dom"

export default function Register() {
  const navigate = useNavigate()

  function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    navigate("/login")
  }

  return (
    <form
      onSubmit={handleRegister}
      className="w-full max-w-sm space-y-4"
    >
      <h2 className="text-2xl font-semibold text-center">
        Crear cuenta
      </h2>

      <input
        type="text"
        placeholder="Nombre"
        className="w-full border p-2 rounded"
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full border p-2 rounded"
      />

      <input
        type="password"
        placeholder="Contraseña"
        className="w-full border p-2 rounded"
      />

      <button className="w-full bg-primary text-white p-2 rounded">
        Registrarse
      </button>
    </form>
  )
}
