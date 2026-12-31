import Image from "next/image";
import { ArrowLeft, Check, MapPin, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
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

const PASOS = [
  { numero: 1, titulo: "Servicio" },
  { numero: 2, titulo: "Fecha y hora" },
  { numero: 3, titulo: "Tus datos" },
] as const;

export function Encabezado({ salon, paso, resumen, enviando, volver }: Props) {
  return (
    <>
      {paso === 1 ? (
        <header className="relative isolate flex min-h-[176px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-tinta p-5 text-crema shadow-md sm:p-6">
          <Image
            fill
            priority
            sizes="(max-width:620px) 100vw, 556px"
            className="-z-20 object-cover opacity-50"
            src="/barberia.png"
            alt=""
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-tinta via-tinta/75 to-tinta/25" />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge className="gap-1 border-0 bg-ocre px-2.5 py-1 text-[11px] font-semibold text-tinta shadow-2xs">
              <Sparkles className="size-3" />
              Reserva sin cuenta
            </Badge>
            <Badge
              variant="outline"
              className="border-white/25 bg-tinta/70 px-2.5 py-1 text-[11px] font-medium text-crema backdrop-blur-xs"
            >
              Paso 1 de 3
            </Badge>
          </div>

          <div className="mt-6 space-y-1">
            <h1 className="font-marca text-2xl leading-tight font-bold tracking-tight text-white wrap-anywhere sm:text-3xl">
              {salon.nombre}
            </h1>
            {(salon.ciudad || salon.direccion) && (
              <p className="flex flex-wrap items-center gap-1.5 text-xs text-crema/85 sm:text-sm">
                <MapPin className="size-3.5 shrink-0 text-ocre" />
                <span>
                  {[salon.direccion, salon.ciudad].filter(Boolean).join(" · ")}
                </span>
              </p>
            )}
          </div>
        </header>
      ) : (
        <header
          className={cn(
            "rounded-2xl border p-4 shadow-2xs",
            paso === 2
              ? "border-white/10 bg-tinta text-crema"
              : "border-border bg-card text-foreground",
          )}
        >
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Volver"
              disabled={enviando}
              onClick={volver}
              className={cn(
                "size-10 shrink-0 rounded-full",
                paso === 2
                  ? "border-white/25 bg-bosque text-white hover:bg-bosque/80 hover:text-white"
                  : "border-border bg-card",
              )}
            >
              <ArrowLeft className="size-4" />
            </Button>
            <div className="min-w-0 flex-1">
              <p className="truncate font-marca text-lg leading-tight font-bold">
                {salon.nombre}
              </p>
              {salon.ciudad && (
                <p
                  className={cn(
                    "truncate text-xs",
                    paso === 2 ? "text-crema/70" : "text-muted-foreground",
                  )}
                >
                  {salon.ciudad}
                </p>
              )}
            </div>
            <Badge
              variant="outline"
              className={cn(
                "shrink-0 px-2.5 py-1 text-[11px]",
                paso === 2
                  ? "border-white/25 bg-white/10 text-crema"
                  : "border-border bg-papel text-foreground",
              )}
            >
              Paso {paso} de 3
            </Badge>
          </div>
          {paso === 2 && (
            <div className="mt-3.5 border-t border-white/15 pt-3.5">
              {resumen}
            </div>
          )}
        </header>
      )}

      <nav aria-label="Progreso de reserva" className="my-5">
        <ol className="grid grid-cols-3 gap-2">
          {PASOS.map(({ numero, titulo }) => {
            const completado = numero < paso;
            const activo = numero === paso;
            return (
              <li
                key={numero}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-medium transition-colors",
                  activo
                    ? "border-bosque/35 bg-card text-bosque shadow-2xs"
                    : completado
                      ? "border-bosque/20 bg-menta/55 text-bosque"
                      : "border-border/70 bg-papel/60 text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold",
                    activo
                      ? "bg-bosque text-white"
                      : completado
                        ? "bg-bosque text-white"
                        : "bg-arena text-muted-foreground",
                  )}
                >
                  {completado ? <Check className="size-3" /> : numero}
                </span>
                <span className="truncate">{titulo}</span>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
