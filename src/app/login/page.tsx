import Image from "next/image";
import Link from "next/link";
import { CalendarCheck2, Sparkles, Users } from "lucide-react";
import { MarcaSillon } from "@/components/marca";
import { Formulario } from "@/features/auth/formulario";

export const metadata = { title: "Iniciar sesión | Sillón" };

export default function Login() {
  return (
    <main className="flex min-h-dvh flex-col bg-crema lg:flex-row">
      <aside className="relative isolate flex flex-col justify-between overflow-hidden bg-tinta p-6 text-crema lg:w-[44%] lg:p-12">
        <Image
          src="/barberia.png"
          alt=""
          fill
          priority
          sizes="(max-width:1024px) 100vw, 44vw"
          className="-z-20 hidden object-cover opacity-40 lg:block"
        />
        <div className="absolute inset-0 -z-10 hidden bg-linear-to-t from-tinta via-tinta/75 to-tinta/45 lg:block" />

        <MarcaSillon variante="completa" tema="oscuro" tamano="md" />

        <div className="my-auto hidden space-y-6 py-10 lg:block">
          <div className="h-1 w-12 rounded-full bg-ocre" />
          <h2 className="max-w-md font-marca text-4xl leading-[1.15] font-bold tracking-tight text-white">
            Tu agenda del día, clara desde el primer turno.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-crema/80">
            Organiza a tu equipo, confirma solicitudes en segundos y envía
            recordatorios a tus clientes sin salir del panel.
          </p>

          <ul className="space-y-3 pt-2 text-sm text-crema/90">
            <li className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-ocre backdrop-blur-xs">
                <CalendarCheck2 className="size-4" />
              </span>
              Control diario por profesional y horario
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-ocre backdrop-blur-xs">
                <Users className="size-4" />
              </span>
              Reservas públicas sin que el cliente cree cuenta
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-ocre backdrop-blur-xs">
                <Sparkles className="size-4" />
              </span>
              Recordatorios redactados con IA en un clic
            </li>
          </ul>
        </div>

        <div className="hidden justify-between border-t border-white/15 pt-5 text-xs text-crema/65 lg:flex">
          <span>Panel del personal</span>
          <span>Acceso exclusivo</span>
        </div>
      </aside>

      <section className="grid flex-1 place-items-center px-4 py-10 sm:px-8">
        <div className="animar-entrada w-full max-w-[440px] space-y-5">
          <Formulario />
          <p className="text-center text-sm text-muted-foreground">
            ¿Aún no tienes cuenta para tu negocio?{" "}
            <Link
              className="font-semibold text-bosque underline underline-offset-4 hover:text-bosque/80"
              href="/registro"
            >
              Registra tu salón
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
