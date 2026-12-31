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
  const completada = cita.estado === "COMPLETADA";
  const inactiva =
    cita.estado === "CANCELADA" || cita.estado === "NO_ASISTIO";

  const superficie = destacada
    ? "border-bosque bg-bosque text-crema hover:bg-[#194033]"
    : pendiente
      ? "border-ocre bg-durazno hover:border-[#925d36]"
      : completada || inactiva
        ? "border-border bg-papel hover:border-bosque/45"
        : "border-border bg-card hover:border-bosque/45 hover:bg-menta/25";

  return (
    <button
      type="button"
      onClick={abrir}
      aria-haspopup="dialog"
      className={cn(
        "flex w-full flex-col gap-1.5 rounded-[10px] border px-3 py-2.5 text-left transition-colors",
        superficie,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs font-medium tabular-nums",
            destacada ? "text-crema/90" : "text-muted-foreground",
          )}
        >
          {rangoHorario(cita.inicio, cita.fin)}
        </span>
        <Estado estado={cita.estado} destacado={pendiente || destacada} />
      </div>

      <div className="min-w-0 space-y-0.5 wrap-anywhere">
        <p className="text-[15px] leading-snug font-semibold">
          {cita.clienteNombre}
        </p>
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs",
            destacada ? "text-crema/85" : "text-muted-foreground",
          )}
        >
          <span>{cita.servicioNombre}</span>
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
        {cita.estilistaNombre}
      </span>
    </button>
  );
}
