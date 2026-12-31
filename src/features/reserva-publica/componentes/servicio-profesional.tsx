import Link from "next/link";
import {
  ArrowRight,
  Circle,
  CircleCheck,
  Clock,
  MessageCircle,
  Scissors,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { iniciales, precio } from "@/lib/formato";
import { cn } from "@/lib/utils";
import type { Estilista, Servicio } from "../api";

type Props = {
  slug: string;
  servicios: Servicio[];
  servicio?: Servicio;
  equipo: Estilista[];
  estilista?: Estilista;
  onServicio: (servicio: Servicio) => void;
  onEstilista: (estilista: Estilista) => void;
  continuar: () => void;
};

export function ServicioProfesional({
  slug,
  servicios,
  servicio,
  equipo,
  estilista,
  onServicio,
  onEstilista,
  continuar,
}: Props) {
  return (
    <>
      <section className="flex-1 space-y-6 pb-8">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-semibold tracking-tight text-tinta">
              Elige tu servicio
            </h2>
            <Badge variant="secondary" className="px-2.5 py-0.5 text-xs">
              {servicios.length}{" "}
              {servicios.length === 1 ? "opción" : "opciones"}
            </Badge>
          </div>

          {!servicios.length ? (
            <Card className="rounded-2xl border-dashed border-borde bg-card/90 py-10 text-center shadow-none">
              <CardContent className="flex flex-col items-center gap-3.5 px-6">
                <span className="grid size-14 place-items-center rounded-2xl bg-papel text-bosque ring-1 ring-border">
                  <Scissors className="size-6" />
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">
                    Aún no hay servicios disponibles
                  </h3>
                  <p className="max-w-xs text-sm text-muted-foreground">
                    Este salón todavía está configurando su catálogo en línea.
                    Puedes escribirles directamente para consultar
                    disponibilidad.
                  </p>
                </div>
                <Button asChild className="mt-1 rounded-xl">
                  <Link
                    href={"/reservar/" + encodeURIComponent(slug) + "/consulta"}
                  >
                    <MessageCircle className="size-4" />
                    Consultar al salón
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2.5">
              {servicios.map((s) => {
                const activo = s.id === servicio?.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => onServicio(s)}
                    className={cn(
                      "group flex w-full flex-col gap-2 rounded-2xl border p-4 text-left transition-all duration-150",
                      activo
                        ? "border-bosque bg-bosque text-white shadow-md ring-2 ring-bosque/20"
                        : "border-border bg-card text-foreground shadow-2xs hover:border-bosque/45 hover:bg-papel/50",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {activo ? (
                        <CircleCheck className="size-5 shrink-0 text-ocre" />
                      ) : (
                        <Circle className="size-5 shrink-0 text-muted-foreground/60 group-hover:text-bosque" />
                      )}
                      <span className="mr-auto text-[15px] font-semibold">
                        {s.nombre}
                      </span>
                      <Badge
                        className={cn(
                          "shrink-0 px-2.5 py-0.5 text-xs font-semibold tabular-nums",
                          activo
                            ? "border-0 bg-ocre text-tinta"
                            : "border-border bg-papel text-bosque",
                        )}
                        variant={activo ? "default" : "outline"}
                      >
                        {precio(s.precio)}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between gap-2 pl-8 text-xs">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5",
                          activo ? "text-crema/85" : "text-muted-foreground",
                        )}
                      >
                        <Clock className="size-3.5 shrink-0" />
                        {s.duracionMinutos} min
                        {s.descripcion && " · " + s.descripcion}
                      </span>
                      {activo && (
                        <span className="shrink-0 font-semibold text-durazno">
                          Seleccionado
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {servicio && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight text-tinta">
              ¿Con quién te quieres atender?
            </h2>

            {!equipo.length ? (
              <Card className="rounded-2xl border-dashed border-borde bg-card/80 py-6 text-center shadow-none">
                <CardContent className="flex flex-col items-center gap-2">
                  <Users className="size-5 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Este servicio no tiene profesionales disponibles en este
                    momento.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {equipo.map((e) => {
                  const activo = e.id === estilista?.id;
                  return (
                    <button
                      key={e.id}
                      type="button"
                      aria-pressed={activo}
                      onClick={() => onEstilista(e)}
                      className={cn(
                        "flex min-h-[132px] flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-150",
                        activo
                          ? "border-bosque bg-bosque text-white shadow-md ring-2 ring-bosque/20"
                          : "border-border bg-card text-foreground shadow-2xs hover:border-bosque/45 hover:bg-papel/50",
                      )}
                    >
                      <div className="flex w-full items-start justify-between">
                        <Avatar className="size-11 ring-1 ring-border/70">
                          <AvatarFallback
                            className={cn(
                              "text-xs font-bold",
                              activo
                                ? "bg-ocre text-tinta"
                                : "bg-arena text-bosque",
                            )}
                          >
                            {iniciales(e.nombre)}
                          </AvatarFallback>
                        </Avatar>
                        {activo ? (
                          <CircleCheck className="size-5 text-ocre" />
                        ) : (
                          <Circle className="size-5 text-muted-foreground/50" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm leading-snug font-semibold">
                          {e.nombre}
                        </p>
                        {activo && (
                          <p className="mt-0.5 text-[11px] font-medium text-durazno">
                            Seleccionado
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {servicios.length > 0 && (
        <footer className="sticky bottom-0 mt-auto border-t border-border bg-crema/95 py-4 backdrop-blur-xs">
          {servicio && estilista && (
            <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
              <span className="truncate text-muted-foreground">
                {servicio.nombre} · {estilista.nombre}
              </span>
              <strong className="shrink-0 text-sm font-semibold text-bosque tabular-nums">
                {precio(servicio.precio)}
              </strong>
            </div>
          )}
          <Button
            type="button"
            size="lg"
            className="h-12 w-full rounded-xl text-[15px] font-semibold shadow-xs"
            disabled={!servicio || !estilista}
            onClick={continuar}
          >
            Elegir fecha y hora
            <ArrowRight className="size-4" />
          </Button>
        </footer>
      )}
    </>
  );
}
