export default function AdminDashboard() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-bold">
        Panel de Administración
      </h1>

      <ul className="list-disc pl-6">
        <li>Gestionar usuarios</li>
        <li>Asignar roles</li>
        <li>Ver turnos generales</li>
      </ul>
    </div>
  )
}
