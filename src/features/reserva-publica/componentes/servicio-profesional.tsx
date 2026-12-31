import Link from "next/link";
import {
  ArrowRight,
  CircleCheck,
  MessageCircle,
  Scissors,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
          <h2 className="font-marca text-3xl leading-tight font-bold tracking-tight text-tinta">
            Elige tu servicio
          </h2>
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
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              {servicios.map((s) => {
                const activo = s.id === servicio?.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => onServicio(s)}
                    className={cn(
                      "flex min-h-16 w-full items-start gap-2.5 border-border px-3 py-3 text-left transition-colors not-first:border-t focus-visible:outline-offset-[-3px] sm:gap-3.5 sm:px-4",
                      activo ? "bg-menta/75 text-bosque" : "hover:bg-papel",
                    )}
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-bosque/45" aria-hidden>
                      {activo && <CircleCheck className="size-5 fill-bosque text-crema" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold wrap-anywhere">{s.nombre}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-suave wrap-anywhere">
                        {s.duracionMinutos} min{s.descripcion && " · " + s.descripcion}
                      </span>
                    </span>
                    <strong className="shrink-0 text-sm font-semibold text-bosque tabular-nums">
                      {precio(s.precio)}
                    </strong>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {servicio && (
          <div className="space-y-3">
            <h2 className="font-marca text-2xl font-bold tracking-tight text-tinta">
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
              <div className="grid gap-2 sm:grid-cols-2">
                {equipo.map((e) => {
                  const activo = e.id === estilista?.id;
                  return (
                    <button
                      key={e.id}
                      type="button"
                      aria-pressed={activo}
                      onClick={() => onEstilista(e)}
                      className={cn(
                        "flex min-h-14 items-center gap-2.5 rounded-[10px] border px-3 py-2.5 text-left transition-colors",
                        activo
                          ? "border-bosque bg-menta/75 text-bosque"
                          : "border-border bg-card text-foreground hover:border-bosque/55 hover:bg-papel",
                      )}
                    >
                      <Avatar className="size-8">
                        <AvatarFallback className="bg-arena text-xs font-semibold text-bosque">
                          {iniciales(e.nombre)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="min-w-0 flex-1 text-sm font-semibold wrap-anywhere">{e.nombre}</span>
                      {activo && <CircleCheck className="size-5 shrink-0 text-bosque" aria-hidden />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {servicios.length > 0 && (
        <footer className="sticky bottom-0 mt-auto border-t border-border bg-crema pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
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
            className="h-12 w-full justify-between rounded-[10px] px-4 text-[15px] font-semibold"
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
