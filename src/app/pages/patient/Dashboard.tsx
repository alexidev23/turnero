export default function PatientDashboard() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-bold">
        Panel del Paciente
      </h1>

      <ul className="list-disc pl-6">
        <li>Solicitar turno</li>
        <li>Ver turnos próximos</li>
        <li>Editar perfil</li>
      </ul>
    </div>
  )
}
