import { Suspense } from "react";
import { io } from "next/cache";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EsqueletoContenido } from "@/features/personal/esqueleto";
import { leerDueno } from "@/features/auth/sesion";
import { NuevaCita } from "@/features/agenda/nueva-cita";
import { spring } from "@/lib/spring";
import { hoy } from "@/lib/formato";
import type { Salon } from "@/features/reserva-publica/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { CargaPanelError } from "@/features/personal/error";

export const metadata = { title: "Nueva cita | Sillón" };

export default function Pagina(props: PageProps<"/agenda/nueva">) {
  return (
    <Suspense fallback={<EsqueletoContenido titulo="Cargando servicios…" />}>
      <Contenido searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Contenido({
  searchParams,
}: Pick<PageProps<"/agenda/nueva">, "searchParams">) {
  const sesion = await leerDueno();
  const { fecha } = await searchParams;
  const fechaValida =
    typeof fecha === "string" && /^\d{4}-\d{2}-\d{2}$/.test(fecha);
  if (!fechaValida) await io();
  const dia = fechaValida ? fecha : hoy();
  let catalogo;
  try {
    catalogo = await spring<Salon>(
      "publico/salones/" + encodeURIComponent(sesion.salonSlug),
    );
  } catch (error) {
    return <CargaPanelError error={error} />;
  }

  return (
    <div className="animar-entrada mx-auto max-w-2xl space-y-4">
      <Link
        href="/agenda"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-bosque hover:underline"
      >
        <ArrowLeft className="size-4" />
        Volver a la agenda
      </Link>
      <Card className="rounded-2xl shadow-2xs">
        <CardHeader className="border-b border-border/80 pb-5">
          <h1 className="font-marca text-2xl font-bold tracking-tight sm:text-3xl">
            Nueva cita
          </h1>
          <CardDescription>
            Registra en la agenda un turno acordado directamente con el cliente.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-2">
          <NuevaCita
            servicios={catalogo.servicios}
            estilistas={catalogo.estilistas}
            fecha={dia}
          />
        </CardContent>
      </Card>
    </div>
  );
}
