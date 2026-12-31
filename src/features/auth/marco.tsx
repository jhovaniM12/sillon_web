import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import "@fontsource/playfair/latin-500-italic.css";
import { MarcaSillon } from "@/components/marca";
import { cn } from "@/lib/utils";

type Props = {
  vista: "login" | "registro";
  children: ReactNode;
};

export function MarcoAcceso({ vista, children }: Props) {
  const registro = vista === "registro";
  const marca = <MarcaSillon tamano="lg" tema="oscuro" />;

  return (
    <main className="min-h-dvh bg-crema lg:grid lg:grid-cols-[44%_1fr]">
      <aside className="relative isolate flex flex-col justify-between bg-tinta px-6 pt-5 pb-12 text-crema sm:px-10 lg:sticky lg:top-0 lg:h-dvh lg:min-h-[32rem] lg:py-10 xl:px-14 xl:pb-16">
        <Image
          src="/barberia.png"
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) max(44vw, 178vh), 100vw"
          className="-z-20 object-cover object-[59%_36%] lg:object-[58%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-tinta/70 lg:bg-linear-to-t lg:from-tinta lg:via-tinta/45 lg:via-55% lg:to-tinta/70 lg:bg-transparent" />
        {registro ? (
          <Link href="/login" className="w-fit rounded-md" aria-label="Sillón, iniciar sesión">
            {marca}
          </Link>
        ) : marca}
        <div className="hidden lg:block">
          <h2 className="font-marca text-[2.8rem] leading-[1.02] font-bold tracking-tight xl:text-[3.5rem] 2xl:text-[4rem]">
            {registro ? "Tu salón," : "Tu agenda,"}
            <em className="block font-medium text-[#f1c88f]">
              {registro ? "en línea." : "a tu ritmo."}
            </em>
          </h2>
          <p className="mt-5 max-w-[39ch] text-[15px] leading-relaxed text-crema/90">
            {registro
              ? "Comparte tu enlace de reservas y deja que tus clientes elijan servicio, profesional y horario."
              : "Consulta los turnos de tu equipo, confirma citas y envía recordatorios desde un solo lugar."}
          </p>
        </div>
      </aside>

      <section className="relative mx-auto -mt-7 grid w-full min-w-0 content-center px-4 pb-8 sm:px-8 lg:mt-0 lg:py-8">
        <div className={cn(
          "mx-auto w-full min-w-0 rounded-2xl border border-border bg-card px-5 py-7 sm:px-9",
          registro ? "max-w-[590px] sm:py-8" : "max-w-[470px] sm:py-10",
        )}>
          <header className="mb-7 space-y-2">
            <h1 className="font-marca text-3xl leading-[1.1] font-bold tracking-tight text-tinta sm:text-[2.5rem]">
              {registro ? "Registra tu salón" : "Ingresa a tu agenda"}
            </h1>
            <p className="text-sm leading-relaxed text-suave">
              {registro
                ? "Crea tu cuenta gratis. Puedes empezar sin tarjeta de crédito."
                : "Usa el correo y la contraseña de tu cuenta."}
            </p>
          </header>
          {children}
          <p className="mt-6 border-t border-border pt-5 text-center text-sm leading-relaxed text-suave">
            {registro ? "¿Ya tienes cuenta?" : "¿Es tu primera vez en Sillón?"}{" "}
            <Link
              href={registro ? "/login" : "/registro"}
              className="inline-block font-semibold text-bosque underline decoration-ocre underline-offset-4 hover:decoration-bosque"
            >
              {registro ? "Inicia sesión" : "Registra tu salón"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
