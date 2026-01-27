export default function DoctorDashboard() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-bold">
        Panel del Doctor
      </h1>

      <ul className="list-disc pl-6">
        <li>Ver turnos asignados</li>
        <li>Confirmar o cancelar turnos</li>
        <li>Historial de pacientes</li>
      </ul>
    </div>
  )
}
