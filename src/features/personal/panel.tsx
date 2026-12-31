import type { ReactNode } from "react";
import type { Sesion } from "@/features/auth/sesion";
import type { SalonResumen } from "@/features/salon/api";
import { SidebarInteractivo } from "./sidebar-interactivo";

export function PanelPersonal({
  salon,
  sesion,
  children,
}: {
  salon: SalonResumen;
  sesion: Pick<Sesion, "nombre" | "rol">;
  vista?: "agenda" | "salon" | "solicitudes" | "plan";
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[1920px] flex-col md:flex-row">
      <SidebarInteractivo salon={salon} sesion={sesion} />
      <main className="animar-entrada min-w-0 flex-1 px-4 py-5 md:px-7 md:py-7 xl:px-10">
        {children}
      </main>
    </div>
  );
}
