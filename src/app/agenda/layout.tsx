import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { leerSesion } from "@/features/auth/sesion";
import { EsqueletoPanel } from "@/features/personal/esqueleto";
import { SidebarInteractivo } from "@/features/personal/sidebar-interactivo";
import { obtenerSalon, type SalonResumen } from "@/features/salon/api";
import { ErrorApi } from "@/lib/http";
import { spring } from "@/lib/spring";

export default function AgendaLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<EsqueletoPanel titulo="Cargando panel…" />}>
      <MarcoPanel>{children}</MarcoPanel>
    </Suspense>
  );
}

async function MarcoPanel({ children }: { children: ReactNode }) {
  const sesion = await leerSesion();

  let salon: SalonResumen;
  try {
    salon =
      sesion.rol === "ESTILISTA"
        ? await spring<SalonResumen>(
            "publico/salones/" + encodeURIComponent(sesion.salonSlug),
          )
        : await obtenerSalon(sesion.token);
  } catch (error) {
    if (error instanceof ErrorApi && error.status === 401) redirect("/login");
    salon = { nombre: "Mi salón", ciudad: "", slug: sesion.salonSlug };
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1920px] flex-col md:flex-row">
      <SidebarInteractivo salon={salon} sesion={sesion} />
      <main className="min-w-0 flex-1 px-4 py-5 md:px-7 md:py-7 xl:px-10">
        {children}
      </main>
    </div>
  );
}
