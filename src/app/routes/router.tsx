import { createBrowserRouter } from "react-router-dom"

import AuthLayout from "../layouts/AuthLayout"
import AdminLayout from "../layouts/AdminLayout"
import DoctorLayout from "../layouts/DoctorLayout"
import PatientLayout from "../layouts/PatientLayout"

import ProtectedRoute from "./ProtectedRoute"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Register from "../pages/Register"
import AdminDashboard from "../pages/admin/Dashboard"
import DoctorDashboard from "../pages/doctor/Dashboard"
import PatientDashboard from "../pages/patient/Dashboard"
import NotFound from "../pages/NotFound"
import PublicLayout from "../layouts/PublicLayout"



export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <Home /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
    ],
  },
  {
    path: "/doctor",
    element: (
      <ProtectedRoute role="doctor">
        <DoctorLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DoctorDashboard /> },
    ],
  },
  {
    path: "/patient",
    element: (
      <ProtectedRoute role="patient">
        <PatientLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PatientDashboard /> },
    ],
  },
  { path: "*", element: <NotFound /> },
])
