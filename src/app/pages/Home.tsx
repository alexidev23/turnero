import ContactItem from "@/components/home/ContactItem";
import FeatureCard from "@/components/home/FeatureCard";
import StepItem from "@/components/home/StepItem";
import {
  Calendar,
  Clock,
  Mail,
  MapPin,
  Phone,
  Shield,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section
        aria-labelledby="hero-title"
        className="min-h-[70vh] px-4 flex flex-col items-center justify-center text-center gap-6 text-white bg-blue-500"
      >
        <h1 id="hero-title" className="text-4xl md:text-6xl font-bold">
          Bienvenido a Clínica Salud+
        </h1>

        <p className="max-w-xl text-lg">
          Reservá tu turno médico de forma simple y rápida. Atención profesional
          cuando la necesitás.
        </p>

        <div className="flex gap-3 md:gap-4 flex-wrap justify-center">
          <Link
            to="/login"
            className="px-4 md:px-6 py-3.5 rounded-lg font-semibold text-blue-600 text-lg md:text-xl bg-white flex items-center justify-center transition-all hover:scale-[1.02] focus-visible:outline"
          >
            <Calendar className="mr-2" size={28} aria-hidden="true" />
            Solicitar turno
          </Link>

          <Link
            to="/register"
            className="px-4 md:px-6 py-3.5 rounded-lg font-semibold text-white text-lg md:text-xl bg-blue-800 flex items-center justify-center transition-all hover:scale-[1.02] focus-visible:outline"
          >
            <Users className="mr-2" size={22} aria-hidden="true" />
            Registrarse
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <header className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">¿Por qué elegirnos?</h2>
            <p className="text-gray-800 dark:text-gray-200 text-lg">
              Brindamos una experiencia de atención médica simple y confiable
            </p>
          </header>

          <div className="flex flex-col md:flex-row gap-8">
            <FeatureCard
              icon={<Clock size={32} aria-hidden="true" />}
              title="Ahorra tiempo"
              description="Reserva tu turno médico en minutos desde cualquier dispositivo."
              variant="blue"
            />

            <FeatureCard
              icon={<Users size={32} aria-hidden="true" />}
              title="Profesionales calificados"
              description="Contamos con médicos especialistas con amplia experiencia y trayectoria."
              variant="green"
            />

            <FeatureCard
              icon={
                <Shield
                  size={32}
                  className="text-purple-600"
                  aria-hidden="true"
                />
              }
              title="Atención de calidad"
              description="Instalaciones modernas y equipamiento de última generación para tu cuidado."
              variant="purple"
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4">
          <header className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">¿Cómo funciona?</h2>
            <p className="text-gray-800 dark:text-gray-200 text-lg">
              Tres pasos simples para obtener tu turno médico
            </p>
          </header>

          <div className="flex flex-col md:flex-row gap-10">
            <StepItem
              step={1}
              title="Elegí la especialidad"
              description="Seleccioná la especialidad médica que necesitás"
            />

            <StepItem
              step={2}
              title="Seleccioná el médico"
              description="Elegí el profesional de tu preferencia"
            />

            <StepItem
              step={3}
              title="Confirmá tu turno"
              description="Seleccioná fecha y horario disponible"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="dark:bg-gray-900 p-10">
        <div className="max-w-6xl mx-auto bg-blue-200 py-10 rounded-xl dark:bg-gray-800 px-6">
          <h2 className="font-bold text-2xl text-center mb-8 text-gray-900 dark:text-white">
            Información de contacto
          </h2>

          <div className="flex flex-col md:flex-row gap-8 justify-between">
            <ContactItem
              icon={
                <Phone
                  size={22}
                  className="mx-auto mb-2 text-blue-600"
                  aria-hidden="true"
                />
              }
              label="Teléfono"
              value="+54 11 1234-5678"
            />

            <ContactItem
              icon={
                <Mail
                  size={22}
                  className="mx-auto mb-2 text-blue-600"
                  aria-hidden="true"
                />
              }
              label="Email"
              value="info@clinicasalud.com"
            />

            <ContactItem
              icon={
                <MapPin
                  size={22}
                  className="mx-auto mb-2 text-blue-600"
                  aria-hidden="true"
                />
              }
              label="Dirección"
              value="Av. Principal 1234, CABA"
            />
          </div>
        </div>
      </footer>
    </>
  );
}
