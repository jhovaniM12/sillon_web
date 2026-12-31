import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  ExternalLink,
  MapPin,
  Phone,
  Scissors,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { fechaTexto, iniciales, precio, rangoHorario } from "@/lib/formato";
import type { cargarFicha } from "./api";
import { EditarHorario, EditarServicio, NuevoEstilista } from "./edicion";

type Props = Awaited<ReturnType<typeof cargarFicha>>;

export function FichaSalon({ salon, equipo, servicios }: Props) {
  const { horaApertura, horaCierre, abreDomingos, intervaloMinutos } =
    salon.configuracion;
  const rango = rangoHorario(
    "2000-01-01T" + horaApertura,
    "2000-01-01T" + horaCierre,
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-tinta p-6 text-crema shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-bosque/60 blur-3xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-2.5">
            <Badge
              variant="outline"
              className="border-ocre/50 bg-bosque/60 text-[11px] font-semibold tracking-wider text-crema uppercase"
            >
              Perfil del salón
            </Badge>
            <h1 className="font-marca text-3xl font-bold tracking-tight wrap-anywhere sm:text-4xl">
              {salon.nombre}
            </h1>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-crema/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 shrink-0 text-ocre" />
                {salon.direccion} · {salon.ciudad}
              </span>
              <a
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
                href={"tel:" + salon.telefono.replace(/[^0-9+]/g, "")}
              >
                <Phone className="size-3.5 text-ocre" />
                {salon.telefono}
              </a>
            </div>
          </div>
          <Button asChild variant="secondary" className="rounded-xl">
            <Link
              href={"/reservar/" + encodeURIComponent(salon.slug)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver reserva pública <ExternalLink className="size-4" />
            </Link>
          </Button>
        </div>
        <div className="relative mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-xs text-crema/70">
          <span>ID #{salon.id}</span>
          <span>
            Registrado el{" "}
            {fechaTexto(salon.fechaCreacion.slice(0, 10), {
              day: "numeric",
              month: "long",
              year: "numeric",
            }).toLowerCase()}
          </span>
          <span className="wrap-anywhere">Enlace · /reservar/{salon.slug}</span>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Card className="animar-tarjeta gap-3 rounded-2xl shadow-2xs transition-shadow hover:shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="grid size-8 place-items-center rounded-lg bg-papel text-bosque">
                <Clock3 className="size-4" />
              </span>
              Horario de atención
            </CardTitle>
            <CardDescription>
              {abreDomingos ? "Lunes a domingo" : "Lunes a sábado"}
            </CardDescription>
            <CardAction>
              <EditarHorario configuracion={salon.configuracion} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold tabular-nums">{rango}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Turnos cada {intervaloMinutos} minutos
            </p>
          </CardContent>
        </Card>

        <Card
          style={{ animationDelay: "60ms" }}
          className="animar-tarjeta gap-3 rounded-2xl shadow-2xs transition-shadow hover:shadow-sm"
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="grid size-8 place-items-center rounded-lg bg-papel text-bosque">
                <Wallet className="size-4" />
              </span>
              Plan actual
            </CardTitle>
            <CardAction>
              <Badge
                variant={salon.plan === "PRO" ? "default" : "secondary"}
                className="px-2.5 py-0.5"
              >
                {salon.plan === "GRATIS" ? "Gratis" : "Pro"}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {salon.plan === "PRO"
                ? "Suscripción activa con beneficios Pro."
                : "Actualiza a Pro para desbloquear más créditos de IA."}
            </p>
            <Button
              asChild
              variant="link"
              className="mt-2 h-auto px-0 text-bosque"
            >
              <Link href="/agenda/plan">
                Administrar suscripción <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card
          style={{ animationDelay: "120ms" }}
          className="animar-tarjeta gap-3 rounded-2xl shadow-2xs transition-shadow hover:shadow-sm sm:col-span-2 xl:col-span-1"
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="grid size-8 place-items-center rounded-lg bg-menta/70 text-bosque">
                <Sparkles className="size-4" />
              </span>
              Créditos de IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl leading-none font-bold text-bosque tabular-nums">
              {salon.creditosIa}
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Disponibles para recordatorios automáticos
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card className="gap-4 rounded-2xl shadow-2xs">
          <CardHeader className="border-b border-border/80 pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <Scissors className="size-4 text-bosque" /> Servicios
              <Badge variant="secondary" className="ml-1">
                {servicios.length}
              </Badge>
            </CardTitle>
            <CardDescription>
              Catálogo visible en tu página de reservas.
            </CardDescription>
            <CardAction>
              <EditarServicio />
            </CardAction>
          </CardHeader>
          <CardContent>
            {servicios.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border bg-papel/50 p-6 text-center text-sm text-muted-foreground">
                Todavía no hay servicios registrados.
              </p>
            ) : (
              <ul className="divide-y divide-border/80">
                {servicios.map((servicio) => (
                  <li
                    key={servicio.id}
                    className="flex items-start justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 space-y-1 wrap-anywhere">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-foreground">
                          {servicio.nombre}
                        </p>
                        {!servicio.activo && (
                          <Badge variant="outline" className="text-[11px]">
                            Inactivo
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {servicio.duracionMinutos} min
                        {servicio.descripcion && " · " + servicio.descripcion}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-sm font-semibold text-bosque tabular-nums">
                        {precio(servicio.precio)}
                      </span>
                      <EditarServicio servicio={servicio} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card className="gap-4 rounded-2xl shadow-2xs">
          <CardHeader className="border-b border-border/80 pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="size-4 text-bosque" /> Equipo
              <Badge variant="secondary" className="ml-1">
                {equipo.length}
              </Badge>
            </CardTitle>
            <CardDescription>
              Profesionales con acceso a la agenda.
            </CardDescription>
            <CardAction>
              <NuevoEstilista servicios={servicios} />
            </CardAction>
          </CardHeader>
          <CardContent>
            {equipo.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border bg-papel/50 p-6 text-center text-sm text-muted-foreground">
                Todavía no hay estilistas registrados.
              </p>
            ) : (
              <ul className="divide-y divide-border/80">
                {equipo.map((persona) => (
                  <li
                    key={persona.id}
                    className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <Avatar className="size-10 ring-1 ring-border">
                      <AvatarFallback className="bg-menta text-xs font-bold text-bosque">
                        {iniciales(persona.nombre)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1 space-y-1 wrap-anywhere">
                      <p className="font-semibold text-foreground">
                        {persona.nombre}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {persona.email}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {persona.servicios.length
                          ? persona.servicios.join(" · ")
                          : "Sin servicios asignados"}
                      </p>
                    </div>
                    <Badge
                      variant={persona.activo ? "secondary" : "outline"}
                      className={
                        persona.activo
                          ? "border-bosque/20 bg-menta text-bosque"
                          : ""
                      }
                    >
                      {persona.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
