import { ModeToggle } from "@/components/mode-toggle";
import { Calendar } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <>
      <header
        role="banner"
        className="px-2 md:px-8 py-1 md:py-3.5 w-full flex items-center justify-between border-b dark:bg-gray-900"
      >
        <Link to="/" className="flex gap-1.5 items-center">
          <Calendar
            className="text-blue-600 w-7 h-7 md:w-10 md:h-10"
            aria-hidden="true"
          />
          <span className="text-xl md:text-3xl font-bold">Clínica Salud</span>
        </Link>

        <div className="flex gap-1.5 items-center">
          <ModeToggle />
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 transition-colors py-1.5 px-3 md:px-4 rounded-md text-white font-semibold"
          >
            Iniciar sesión
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}
