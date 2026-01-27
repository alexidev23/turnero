import { Navigate } from "react-router-dom"

type Props = {
  children: React.ReactNode
  role?: "admin" | "doctor" | "patient"
}

export default function ProtectedRoute({ children, role }: Props) {
  const user = JSON.parse(localStorage.getItem("user") || "null")

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (role && user.role !== role) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}
