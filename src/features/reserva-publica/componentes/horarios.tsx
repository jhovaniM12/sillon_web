import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Ban,
  CalendarDays,
  CalendarX,
  Check,
  CircleCheck,
  RefreshCw,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorApi } from "@/lib/http";
import { fechaTexto, hora, hoy } from "@/lib/formato";
import { cn } from "@/lib/utils";
import { cargarDisponibilidad } from "../api";

function siguientes(fecha: string) {
  const inicio = new Date(fecha + "T12:00:00Z");
  return Array.from({ length: 5 }, (_, i) =>
    new Date(+inicio + i * 86400000).toISOString().slice(0, 10),
  );
}

type Props = {
  slug: string;
  servicioId: number;
  estilistaId: number;
  fecha: string;
  seleccion: string;
  ocupada: string;
  onFecha: (v: string) => void;
  onHora: (v: string) => void;
  continuar: () => void;
};

export function Horarios({
  slug,
  servicioId,
  estilistaId,
  fecha,
  seleccion,
  ocupada,
  onFecha,
  onHora,
  continuar,
}: Props) {
  const consulta = JSON.stringify([slug, servicioId, estilistaId, fecha]);
  const [inicio, setInicio] = useState(fecha);
  const [datos, setDatos] = useState<{
    consulta: string;
    horas: string[];
    error?: string;
  }>();
  const [intento, reintentar] = useState(0);
  const actual = datos?.consulta === consulta ? datos : undefined;
  const horas = actual?.horas ?? [];
  const elegida = horas.includes(seleccion) ? seleccion : "";
  const dias = siguientes(inicio);
  const fechaLarga = fechaTexto(fecha);

  useEffect(() => {
    const controller = new AbortController();
    cargarDisponibilidad(
      slug,
      servicioId,
      estilistaId,
      fecha,
      controller.signal,
    )
      .then((data) => {
        const horas = data.horariosLibres
          .map((t) => (t.length === 5 ? t + ":00" : t))
          .filter((t) => t !== ocupada);
        if (!controller.signal.aborted) setDatos({ consulta, horas });
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setDatos({
            consulta,
            horas: [],
            error:
              error instanceof ErrorApi
                ? error.message
                : "No pudimos consultar los horarios.",
          });
      });
    return () => controller.abort();
  }, [consulta, slug, servicioId, estilistaId, fecha, intento, ocupada]);

  function calendario(texto: string, prominente = false) {
    return (
      <label
        className={cn(
          "fecha-picker relative inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
          prominente
            ? "border-bosque/30 bg-card text-bosque hover:bg-papel"
            : "border-border bg-card text-foreground shadow-2xs hover:bg-papel",
        )}
      >
        <CalendarDays className="size-4 text-bosque" />
        <span>{texto}</span>
        <input
          type="date"
          aria-label="Elegir otra fecha"
          min={hoy()}
          value={fecha}
          onChange={(e) => {
            const dia = e.target.value;
            if (dia && dia >= hoy()) {
              setInicio(dia);
              onFecha(dia);
            }
          }}
        />
      </label>
    );
  }

  return (
    <>
      <section className="flex-1 space-y-6 pb-8">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-marca text-3xl leading-tight font-bold tracking-tight text-tinta">
              Elige fecha y hora
            </h2>
            {calendario(fechaTexto(fecha, { month: "long" }))}
          </div>

          <div className="grid grid-cols-5 gap-2">
            {dias.map((dia) => {
              const activo = fecha === dia;
              return (
                <button
                  type="button"
                  key={dia}
                  aria-label={fechaTexto(dia)}
                  aria-pressed={activo}
                  onClick={() => onFecha(dia)}
                  className={cn(
                    "flex h-[84px] flex-col items-center justify-center gap-1 rounded-2xl border transition-all",
                    activo
                      ? "border-bosque bg-bosque text-white shadow-md"
                      : "border-border bg-card text-foreground shadow-2xs hover:border-bosque/45 hover:bg-papel/60",
                  )}
                >
                  <span
                    className={cn(
                      "text-[11px] font-medium",
                      activo ? "text-crema/85" : "text-muted-foreground",
                    )}
                  >
                    {fechaTexto(dia, { weekday: "short" })}
                  </span>
                  <strong className="text-lg leading-none font-bold tabular-nums">
                    {Number(dia.slice(-2))}
                  </strong>
                  {activo && <Check className="size-3.5 text-ocre" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-tinta">
              Horas disponibles
            </h3>
            <Badge variant="secondary" className="px-2.5 py-0.5 text-xs">
              {fechaLarga}
            </Badge>
          </div>

          {ocupada && (
            <Alert variant="destructive" className="bg-red-50/80">
              <AlertCircle />
              <AlertDescription>
                Las {hora(ocupada)} ya no están disponibles. Elige otro horario.
              </AlertDescription>
            </Alert>
          )}

          {!actual ? (
            <div
              role="status"
              aria-label="Consultando horarios…"
              className="grid grid-cols-2 gap-2 sm:grid-cols-3"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-12 rounded-xl" />
              ))}
            </div>
          ) : actual.error ? (
            <Alert variant="destructive" className="bg-red-50/80">
              <AlertCircle />
              <AlertDescription className="flex flex-wrap items-center justify-between gap-2">
                <span>{actual.error}</span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-8 rounded-lg bg-card"
                  onClick={() => {
                    setDatos(undefined);
                    reintentar(intento + 1);
                  }}
                >
                  <RefreshCw className="size-3.5" />
                  Reintentar
                </Button>
              </AlertDescription>
            </Alert>
          ) : !horas.length ? (
            <Card
              role="status"
              className="rounded-2xl border-dashed border-borde bg-papel/60 py-8 text-center shadow-none"
            >
              <CardContent className="flex flex-col items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-durazno text-ocre">
                  <CalendarX className="size-6" />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">
                    No hay horarios disponibles para este día
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Prueba seleccionando otra fecha del calendario.
                  </p>
                </div>
                <div className="mt-1">
                  {calendario("Elegir otra fecha", true)}
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[...horas, ...(ocupada ? [ocupada] : [])].sort().map((t) => {
                const activo = elegida === t;
                const bloqueado = t === ocupada;
                return (
                  <button
                    type="button"
                    key={t}
                    disabled={bloqueado}
                    aria-pressed={activo}
                    onClick={() => onHora(t)}
                    className={cn(
                      "flex h-12 items-center justify-center gap-1.5 rounded-[10px] border text-sm font-semibold tabular-nums transition-colors",
                      bloqueado
                        ? "cursor-not-allowed border-red-300 bg-red-50 text-red-700 line-through"
                        : activo
                          ? "border-bosque bg-menta/75 text-bosque"
                          : "border-border bg-card text-foreground hover:border-bosque/45 hover:bg-papel/60",
                    )}
                  >
                    {bloqueado ? (
                      <Ban className="size-3.5" />
                    ) : (
                      activo && <CircleCheck className="size-4" />
                    )}
                    {hora(t)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <footer className="sticky bottom-0 mt-auto border-t border-border bg-crema pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
          <span className="text-muted-foreground">{fechaLarga}</span>
          {elegida ? (
            <strong className="text-sm font-semibold text-bosque tabular-nums">
              {hora(elegida)}
            </strong>
          ) : ocupada ? (
            <span className="text-destructive">Elige otro horario</span>
          ) : actual && !actual.error && !horas.length ? (
            <span className="text-muted-foreground">Sin horarios</span>
          ) : null}
        </div>
        <Button
          type="button"
          size="lg"
          className="h-12 w-full justify-between rounded-[10px] px-4 text-[15px] font-semibold"
          disabled={!elegida}
          onClick={continuar}
        >
          Continuar
          <ArrowRight className="size-4" />
        </Button>
      </footer>
    </>
  );
}
