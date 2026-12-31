import { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { EsqueletoContenido } from "@/features/personal/esqueleto";
import { leerSesion } from "@/features/auth/sesion";
import { cerrarSesion } from "@/features/auth/acciones";
import { cargarAgenda } from "@/features/agenda/api";
import { Agenda } from "@/features/agenda/agenda";
import { hoy } from "@/lib/formato";
import { ErrorApi } from "@/lib/http";

export const metadata = { title: "Agenda | Sillón" };

export default function Page({ searchParams }: PageProps<"/agenda">) {
  return (
    <Suspense fallback={<EsqueletoContenido titulo="Cargando agenda…" />}>
      <Panel searchParams={searchParams} />
    </Suspense>
  );
}

async function Panel({
  searchParams,
}: Pick<PageProps<"/agenda">, "searchParams">) {
  const sesion = await leerSesion();
  await io();
  const actual = hoy();
  const fecha = (await searchParams).fecha ?? actual;
  if (
    typeof fecha !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
    Number.isNaN(Date.parse(fecha)) ||
    new Date(fecha).toISOString().slice(0, 10) !== fecha
  ) {
    redirect("/agenda");
  }

  let datos;
  try {
    datos = await cargarAgenda(sesion, fecha);
  } catch (error) {
    if (error instanceof ErrorApi && error.status === 401) redirect("/login");
    return (
      <main className="mx-auto max-w-md space-y-5 p-6">
        <p role="alert" className="aviso-error">
          {error instanceof ErrorApi
            ? error.message
            : "No pudimos cargar la agenda."}
        </p>
        <a className="accion" href={"/agenda?fecha=" + fecha}>
          Reintentar
        </a>
        <form action={cerrarSesion}>
          <button className="underline">Cerrar sesión</button>
        </form>
      </main>
    );
  }

  const { equipo, citas } = datos;
  return (
    <div className="animar-entrada">
      <Agenda
        key={fecha}
        fecha={fecha}
        hoy={actual}
        citas={citas}
        equipo={equipo}
        esDueno={sesion.rol === "DUENO"}
      />
    </div>
  );
}
