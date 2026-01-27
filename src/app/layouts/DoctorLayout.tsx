import { Outlet } from "react-router-dom"

export default function AdminLayout() {
  return (
    <div className="flex">
      <aside>doctor Sidebar</aside>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
