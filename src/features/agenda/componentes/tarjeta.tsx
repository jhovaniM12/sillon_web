import { Clock, Scissors, User } from "lucide-react";
import type { CitaRespuesta } from "@/lib/citas";
import { precio, rangoHorario } from "@/lib/formato";
import { cn } from "@/lib/utils";
import { Estado } from "./estado";

type Props = {
  cita: CitaRespuesta;
  destacada: boolean;
  abrir: () => void;
};

export function Tarjeta({ cita, destacada, abrir }: Props) {
  const pendiente = cita.estado === "PENDIENTE";
  const confirmada = cita.estado === "CONFIRMADA";
  const completada = cita.estado === "COMPLETADA";
  const inactiva =
    cita.estado === "CANCELADA" || cita.estado === "NO_ASISTIO";

  const bordeIzquierdo = pendiente
    ? "before:bg-ocre"
    : destacada
      ? "before:bg-ocre"
      : confirmada
        ? "before:bg-bosque"
        : completada
          ? "before:bg-emerald-600"
          : "before:bg-borde";

  const superficie = destacada
    ? "border-bosque bg-bosque text-white shadow-md"
    : pendiente
      ? "border-ocre/55 bg-durazno/55 hover:border-ocre hover:bg-durazno/75"
      : inactiva
        ? "border-border/80 bg-papel/80 opacity-80 hover:opacity-100"
        : "border-border bg-card hover:border-bosque/40";

  return (
    <button
      type="button"
      onClick={abrir}
      aria-haspopup="dialog"
      className={cn(
        "group relative flex w-full flex-col gap-2 overflow-hidden rounded-xl border py-3 pr-3.5 pl-4 text-left transition-all duration-150 before:absolute before:inset-y-0 before:left-0 before:w-1 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]",
        bordeIzquierdo,
        superficie,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs font-medium tabular-nums",
            destacada ? "text-crema/90" : "text-muted-foreground",
          )}
        >
          <Clock className="size-3 shrink-0" />
          {rangoHorario(cita.inicio, cita.fin)}
        </span>
        <Estado estado={cita.estado} destacado={pendiente || destacada} />
      </div>

      <div className="min-w-0 space-y-0.5 wrap-anywhere">
        <p className="truncate text-[15px] leading-snug font-semibold">
          {cita.clienteNombre}
        </p>
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs",
            destacada ? "text-crema/85" : "text-muted-foreground",
          )}
        >
          <span className="inline-flex min-w-0 items-center gap-1 truncate">
            <Scissors className="size-3 shrink-0 opacity-75" />
            <span className="truncate">{cita.servicioNombre}</span>
          </span>
          <span
            className={cn(
              "shrink-0 font-semibold tabular-nums",
              destacada ? "text-white" : "text-bosque",
            )}
          >
            {precio(cita.precio)}
          </span>
        </div>
      </div>

      <span
        className={cn(
          "inline-flex items-center gap-1 text-xs font-medium lg:hidden",
          destacada ? "text-crema/85" : "text-suave",
        )}
      >
        <User className="size-3 shrink-0" />
        {cita.estilistaNombre}
      </span>
    </button>
  );
}
