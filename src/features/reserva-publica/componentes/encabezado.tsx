import { ArrowLeft, Check, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Salon } from "../api";

type Props = {
  salon: Salon;
  paso: 1 | 2 | 3;
  resumen: ReactNode;
  enviando: boolean;
  volver: () => void;
};

const PASOS = ["Servicio", "Fecha y hora", "Tus datos"] as const;

export function Encabezado({ salon, paso, resumen, enviando, volver }: Props) {
  const ubicacion = [salon.direccion, salon.ciudad].filter(Boolean).join(" · ");

  return (
    <div>
      <header className="overflow-hidden rounded-xl bg-bosque text-crema">
        <div className={cn("p-5 lg:p-7", paso === 1 && "sm:py-7 lg:pt-10")}>
          {paso > 1 && (
            <Button
              type="button"
              variant="ghost"
              disabled={enviando}
              onClick={volver}
              className="-ml-2 mb-3 h-11 justify-start rounded-lg px-2 text-crema hover:bg-white/10 hover:text-crema"
            >
              <ArrowLeft className="size-4" />
              {paso === 2 ? "Volver a servicios" : "Volver a horarios"}
            </Button>
          )}
          <h1
            className={cn(
              "font-marca leading-[1.06] font-bold tracking-[-0.03em] wrap-anywhere",
              paso === 1 ? "text-4xl sm:text-5xl" : "text-2xl lg:text-4xl",
            )}
          >
            {salon.nombre}
          </h1>
          {ubicacion && (
            <p className="mt-3 flex gap-2 text-sm leading-snug text-crema/85">
              <MapPin className="mt-0.5 size-4 shrink-0 text-ocre" aria-hidden />
              <span>{ubicacion}</span>
            </p>
          )}
        </div>
        {paso !== 3 && (
          <div className="border-t border-crema/20 px-5 py-3.5 lg:px-7">
            {paso === 1 ? <p className="text-sm text-crema/85">Reserva sin cuenta</p> : resumen}
          </div>
        )}
      </header>

      <nav aria-label="Progreso de reserva" className="my-5 lg:mb-0">
        <ol className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-0">
          {PASOS.map((titulo, indice) => {
            const numero = indice + 1;
            const completado = numero < paso;
            const activo = numero === paso;
            return (
              <li
                key={titulo}
                aria-current={activo ? "step" : undefined}
                className={cn(
                  "flex min-w-0 items-center gap-1.5 border-b-2 px-0.5 py-2 text-xs font-medium sm:text-sm lg:border-b lg:px-2 lg:py-3",
                  activo
                    ? "border-bosque font-semibold text-bosque lg:bg-papel"
                    : "border-border text-suave",
                )}
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold tabular-nums lg:size-6",
                    activo ? "bg-bosque text-crema" : "bg-arena text-bosque",
                  )}
                >
                  {completado ? <Check className="size-3" /> : numero}
                </span>
                <span>{titulo}</span>
                {completado && <span className="sr-only"> (completado)</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
