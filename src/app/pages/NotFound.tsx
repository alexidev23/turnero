import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-muted-foreground">
        La página no existe
      </p>

      <Link to="/" className="underline">
        Volver al inicio
      </Link>
    </div>
  )
}
