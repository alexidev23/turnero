import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center gap-6">
      <h1 className="text-4xl font-bold">Clínica Salud+</h1>
      <p className="text-muted-foreground max-w-md">
        Sistema de turnos online para pacientes, médicos y administración.
      </p>

      <div className="flex gap-4">
        <Link
          to="/login"
          className="px-4 py-2 rounded bg-primary text-white"
        >
          Iniciar sesión
        </Link>

        <Link
          to="/register"
          className="px-4 py-2 rounded border"
        >
          Crear cuenta
        </Link>
      </div>
    </div>
  )
}
