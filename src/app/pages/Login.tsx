import { useNavigate } from "react-router-dom"

export default function Login() {
  const navigate = useNavigate()

  function handleLogin(role: "admin" | "doctor" | "patient") {
    localStorage.setItem(
      "user",
      JSON.stringify({ id: "1", role })
    )

    navigate(`/${role}`)
  }

  return (
    <div>
      <button onClick={() => handleLogin("admin")}>Admin</button>
      <button onClick={() => handleLogin("doctor")}>Doctor</button>
      <button onClick={() => handleLogin("patient")}>Paciente</button>
    </div>
  )
}
