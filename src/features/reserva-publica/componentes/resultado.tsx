import { Calendar, CircleCheck, Clock, RotateCcw, Scissors, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { CitaRespuesta } from "@/lib/citas";
import { fechaTexto, hora, precio } from "@/lib/formato";

export function Resultado({
  cita,
  salon,
  reiniciar,
}: {
  cita: CitaRespuesta;
  salon: string;
  reiniciar: () => void;
}) {
  const pendiente = cita.estado === "PENDIENTE";
  const estado = pendiente
    ? "Pendiente de confirmación"
    : cita.estado[0] + cita.estado.slice(1).toLowerCase().replaceAll("_", " ");
  const minutos =
    (Date.parse(cita.fin + "Z") - Date.parse(cita.inicio + "Z")) / 60000;
  const [dia, inicio] = cita.inicio.split("T");
  const Icono = pendiente ? Clock : CircleCheck;

  return (
    <div className="flex flex-1 flex-col">
      <section
        role="status"
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-bosque p-6 text-white shadow-md"
      >
        <div className="pointer-events-none absolute -top-14 -right-14 size-44 rounded-full bg-ocre/25 blur-2xl" />
        <span className="relative inline-grid size-12 place-items-center rounded-2xl bg-ocre text-tinta shadow-xs">
          <Icono className="size-6" />
        </span>
        <h1 className="relative mt-4 font-marca text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
          {pendiente
            ? "Recibimos tu solicitud"
            : "Cita " + estado.toLowerCase()}
        </h1>
        <p className="relative mt-1.5 text-sm text-crema/85">
          {pendiente
            ? `${salon} confirmará tu turno en breve.`
            : `Tu turno en ${salon} está registrado.`}
        </p>
      </section>

      <Card className="my-6 rounded-2xl border-bosque/25 shadow-sm">
        <CardHeader className="border-b border-border/80 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                Cliente
              </p>
              <p className="mt-0.5 text-base font-semibold text-foreground">
                {cita.clienteNombre}
              </p>
            </div>
            <Badge
              variant="outline"
              className="gap-1.5 border-ocre/50 bg-durazno px-3 py-1 text-xs font-semibold text-[#6b3406]"
            >
              <Icono className="size-3.5 text-ocre" />
              {estado}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <Scissors className="size-4 text-bosque" /> Servicio
            </span>
            <span className="text-right font-semibold">
              {cita.servicioNombre} · {precio(cita.precio)}
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <User className="size-4 text-bosque" /> Profesional
            </span>
            <span className="text-right font-semibold">
              {cita.estilistaNombre}
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <Calendar className="size-4 text-bosque" /> Fecha
            </span>
            <span className="text-right font-semibold">{fechaTexto(dia)}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <Clock className="size-4 text-bosque" /> Hora
            </span>
            <Badge
              variant="outline"
              className="border-ocre/40 bg-durazno/70 px-2.5 py-0.5 font-semibold text-[#6b3406] tabular-nums"
            >
              {hora(inicio)} ({minutos} min)
            </Badge>
          </div>
        </CardContent>
      </Card>

      <footer className="mt-auto pb-6">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="h-12 w-full rounded-xl bg-card font-semibold"
          onClick={reiniciar}
        >
          <RotateCcw className="size-4" />
          Reservar otra cita
        </Button>
      </footer>
    </div>
  );
}
