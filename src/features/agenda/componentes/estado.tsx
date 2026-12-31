import { Badge } from "@/components/ui/badge";
import { Ban, CheckCheck, CircleCheck, Clock, UserX } from "lucide-react";
import type { CitaRespuesta } from "@/lib/citas";
import { cn } from "@/lib/utils";

const etiquetas = {
  PENDIENTE: "Pendiente",
  CONFIRMADA: "Confirmada",
  COMPLETADA: "Completada",
  CANCELADA: "Cancelada",
  NO_ASISTIO: "No asistió",
};

export function Estado({
  estado,
  destacado = false,
}: {
  estado: CitaRespuesta["estado"];
  destacado?: boolean;
}) {
  const pendiente = estado === "PENDIENTE";
  const confirmada = estado === "CONFIRMADA";
  const completada = estado === "COMPLETADA";
  const cancelada = estado === "CANCELADA";
  const noAsistio = estado === "NO_ASISTIO";

  const color = pendiente
    ? "border-ocre/50 bg-durazno text-[#6b3406]"
    : confirmada
      ? "border-bosque/25 bg-menta text-bosque"
      : completada
        ? "border-emerald-300 bg-emerald-50 text-emerald-900"
        : cancelada
          ? "border-red-200 bg-red-50 text-red-800"
          : "border-borde bg-arena text-suave";

  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] leading-4 font-semibold tracking-tight",
        color,
        destacado && "bg-white/95 shadow-2xs",
      )}
    >
      {pendiente && <Clock className="size-3 text-ocre" />}
      {confirmada && <CircleCheck className="size-3" />}
      {completada && <CheckCheck className="size-3" />}
      {cancelada && <Ban className="size-3" />}
      {noAsistio && <UserX className="size-3" />}
      {etiquetas[estado]}
    </Badge>
  );
}
