import { Outlet } from "react-router-dom"

export default function AdminLayout() {
  return (
    <div className="flex">
      <aside>Patitent Sidebar</aside>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
