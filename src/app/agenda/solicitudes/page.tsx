import { Suspense } from "react";
import { CheckCircle2, Clock, Inbox, Mail } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Formulario } from "@/components/formularios";
import { leerDueno } from "@/features/auth/sesion";
import { EsqueletoContenido } from "@/features/personal/esqueleto";
import { CargaPanelError } from "@/features/personal/error";
import { marcarAtendida } from "@/features/consultas/acciones";
import { spring } from "@/lib/spring";
import { fechaTexto, hora, iniciales } from "@/lib/formato";

type Solicitud = {
  id: number;
  clienteNombre: string;
  clienteContacto: string;
  mensajes: string;
  estado: "PENDIENTE" | "ATENDIDA";
  fechaCreacion: string;
};

export const metadata = { title: "Solicitudes | Sillón" };

export default function PaginaSolicitudes() {
  return (
    <Suspense fallback={<EsqueletoContenido titulo="Cargando solicitudes…" />}>
      <Contenido />
    </Suspense>
  );
}

async function Contenido() {
  const sesion = await leerDueno();
  let solicitudes;
  try {
    solicitudes = await spring<Solicitud[]>("solicitudes", sesion.token);
  } catch (error) {
    return <CargaPanelError error={error} />;
  }
  const ordenadas = [...solicitudes].sort(
    (a, b) =>
      Number(a.estado === "ATENDIDA") - Number(b.estado === "ATENDIDA") ||
      b.fechaCreacion.localeCompare(a.fechaCreacion),
  );
  const pendientes = ordenadas.filter((s) => s.estado === "PENDIENTE").length;

  return (
    <section className="animar-entrada mx-auto max-w-4xl space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-bosque uppercase">
              Bandeja de entrada
            </p>
            <h1 className="mt-1 font-marca text-3xl font-bold tracking-tight">
              Solicitudes de contacto
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Revisa las consultas que necesitan una respuesta del salón.
            </p>
          </div>
          {ordenadas.length > 0 && (
            <Badge
              variant="outline"
              className={
                pendientes > 0
                  ? "border-ocre/50 bg-durazno px-3 py-1 text-xs font-semibold text-[#6b3406]"
                  : "border-bosque/25 bg-menta px-3 py-1 text-xs font-semibold text-bosque"
              }
            >
              {pendientes > 0
                ? `${pendientes} ${pendientes === 1 ? "pendiente" : "pendientes"}`
                : "Todas atendidas"}
            </Badge>
          )}
        </header>

        {!ordenadas.length && (
          <Card className="rounded-2xl border-dashed border-borde bg-card/80 py-14 text-center shadow-none">
            <CardContent className="flex flex-col items-center gap-3">
              <span className="grid size-14 place-items-center rounded-2xl bg-papel text-bosque ring-1 ring-border">
                <Inbox className="size-7" />
              </span>
              <div className="space-y-1">
                <p role="status" className="text-base font-semibold">
                  Aún no hay solicitudes de contacto
                </p>
                <p className="text-sm text-muted-foreground">
                  Cuando los clientes envíen una consulta desde tu página
                  pública aparecerán aquí.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {ordenadas.map((solicitud) => {
            const esPendiente = solicitud.estado === "PENDIENTE";
            return (
              <Card
                key={solicitud.id}
                className={
                  "gap-4 rounded-2xl shadow-2xs " +
                  (esPendiente ? "border-ocre/50" : "opacity-90")
                }
              >
                <CardHeader className="pb-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar className="size-10 ring-1 ring-border">
                        <AvatarFallback
                          className={
                            esPendiente
                              ? "bg-durazno text-xs font-bold text-[#6b3406]"
                              : "bg-menta text-xs font-bold text-bosque"
                          }
                        >
                          {iniciales(solicitud.clienteNombre)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <h2 className="font-semibold wrap-anywhere">
                          {solicitud.clienteNombre}
                        </h2>
                        <CardDescription className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs wrap-anywhere">
                          <span className="inline-flex items-center gap-1">
                            <Mail className="size-3" />
                            {solicitud.clienteContacto}
                          </span>
                          <span>·</span>
                          <span>
                            {fechaTexto(solicitud.fechaCreacion.slice(0, 10))} ·{" "}
                            {hora(solicitud.fechaCreacion.slice(11))}
                          </span>
                        </CardDescription>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        esPendiente
                          ? "border-ocre/50 bg-durazno text-[#6b3406]"
                          : "border-bosque/25 bg-menta text-bosque"
                      }
                    >
                      {esPendiente ? (
                        <>
                          <Clock className="size-3 text-ocre" /> Pendiente
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="size-3" /> Atendida
                        </>
                      )}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="rounded-xl border border-border/70 bg-papel/80 p-3.5 text-sm leading-relaxed whitespace-pre-wrap wrap-anywhere">
                    {solicitud.mensajes}
                  </p>
                  {esPendiente && (
                    <Formulario
                      accion={marcarAtendida.bind(null, solicitud.id)}
                      boton="Marcar como atendida"
                    />
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
  );
}
