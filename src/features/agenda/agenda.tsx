"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock,
  DollarSign,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CitaRespuesta } from "@/lib/citas";
import { fechaTexto, hora, iniciales, precio } from "@/lib/formato";
import { cn } from "@/lib/utils";
import type { Profesional } from "./api";
import { Detalle } from "./componentes/detalle";
import { Tarjeta } from "./componentes/tarjeta";

type Props = {
  fecha: string;
  hoy: string;
  citas: CitaRespuesta[];
  equipo: Profesional[];
  esDueno: boolean;
};

type FiltroEstado = "todas" | "pendientes" | "confirmadas";

function desplazar(fecha: string, dias: number) {
  const dia = new Date(fecha + "T12:00:00Z");
  dia.setUTCDate(dia.getUTCDate() + dias);
  return dia.toISOString().slice(0, 10);
}

export function Agenda({ fecha, hoy, citas, equipo, esDueno }: Props) {
  const router = useRouter();
  const [actualizando, navegar] = useTransition();
  const [seleccion, seleccionar] = useState<number>();
  const [ultima, destacar] = useState<number>();
  const [filtro, setFiltro] = useState<FiltroEstado>("todas");
  const [busqueda, setBusqueda] = useState("");

  const detalle = citas.find((c) => c.id === seleccion);
  const pendientes = citas.filter((c) => c.estado === "PENDIENTE").length;
  const confirmadas = citas.filter(
    (c) => c.estado === "CONFIRMADA" || c.estado === "COMPLETADA",
  ).length;
  const ingresoEstimado = citas
    .filter((c) => c.estado !== "CANCELADA" && c.estado !== "NO_ASISTIO")
    .reduce((acc, c) => acc + c.precio, 0);

  const termino = busqueda.trim().toLowerCase();
  const citasFiltradas = citas.filter((cita) => {
    if (filtro === "pendientes" && cita.estado !== "PENDIENTE") return false;
    if (
      filtro === "confirmadas" &&
      cita.estado !== "CONFIRMADA" &&
      cita.estado !== "COMPLETADA"
    ) {
      return false;
    }
    if (!termino) return true;
    return (
      cita.clienteNombre.toLowerCase().includes(termino) ||
      cita.servicioNombre.toLowerCase().includes(termino) ||
      cita.estilistaNombre.toLowerCase().includes(termino)
    );
  });

  const horarios = new Map<string, CitaRespuesta[]>();
  for (const cita of citasFiltradas) {
    const horaInicio = cita.inicio.slice(11, 16);
    const grupo = horarios.get(horaInicio) ?? [];
    grupo.push(cita);
    horarios.set(horaInicio, grupo);
  }

  function ir(dia: string) {
    navegar(() => {
      if (dia === fecha) router.refresh();
      else router.push("/agenda?fecha=" + dia);
    });
  }

  function tarjeta(cita: CitaRespuesta) {
    return (
      <Tarjeta
        key={cita.id}
        cita={cita}
        destacada={cita.id === ultima && cita.estado === "CONFIRMADA"}
        abrir={() => {
          seleccionar(cita.id);
          if (cita.estado === "PENDIENTE") destacar(cita.id);
        }}
      />
    );
  }

  const hayFiltros = filtro !== "todas" || termino.length > 0;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-wider text-bosque uppercase">
              Agenda diaria
            </span>
            {fecha === hoy && (
              <Badge
                variant="outline"
                className="border-bosque/25 bg-menta px-2 py-0 text-[11px] font-semibold text-bosque"
              >
                Hoy
              </Badge>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="relative inline-flex items-center gap-2 font-marca text-2xl leading-tight font-bold tracking-tight text-tinta sm:text-[30px]">
              <span>
                {fechaTexto(fecha, { weekday: "long" })},{" "}
                {fechaTexto(fecha, {
                  day: "numeric",
                  month: "long",
                  ...(fecha.slice(0, 4) !== hoy.slice(0, 4)
                    ? { year: "numeric" }
                    : {}),
                })}
              </span>
              <CalendarDays className="size-5 shrink-0 text-bosque/70" />
              <input
                aria-label="Fecha de la agenda"
                type="date"
                value={fecha}
                className="absolute inset-0 size-full cursor-pointer opacity-0 focus-visible:bg-crema focus-visible:opacity-100 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                onChange={(e) => {
                  if (e.target.value && e.target.validity.valid)
                    ir(e.target.value);
                }}
              />
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-xl border border-border bg-card p-1 shadow-2xs">
            <Button
              variant="ghost"
              aria-label="Día anterior"
              size="icon-sm"
              className="rounded-lg"
              onClick={() => ir(desplazar(fecha, -1))}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 rounded-lg px-3 text-xs font-semibold"
              onClick={() => ir(hoy)}
            >
              Hoy
            </Button>
            <Button
              variant="ghost"
              aria-label="Día siguiente"
              size="icon-sm"
              className="rounded-lg"
              onClick={() => ir(desplazar(fecha, 1))}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>

          <Button
            variant="outline"
            size="icon"
            className="size-10 rounded-xl bg-card"
            aria-label="Actualizar agenda"
            onClick={() => navegar(() => router.refresh())}
          >
            <RefreshCw
              className={cn("size-4", actualizando && "animate-spin")}
            />
          </Button>

          {esDueno && (
            <Button asChild className="h-10 rounded-xl px-4 shadow-xs">
              <Link href={"/agenda/nueva?fecha=" + fecha}>
                <Plus className="size-4" />
                Nueva cita
              </Link>
            </Button>
          )}
        </div>
      </header>

      <section
        aria-label="Resumen del día"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <Card className="animar-tarjeta gap-0 rounded-2xl border-border/90 py-4 shadow-2xs transition-shadow hover:shadow-sm">
          <CardContent className="flex items-center justify-between px-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Citas programadas
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums">
                {citas.length}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-papel text-bosque">
              <CalendarDays className="size-5" />
            </span>
          </CardContent>
        </Card>

        <Card
          style={{ animationDelay: "50ms" }}
          className={cn(
            "animar-tarjeta gap-0 rounded-2xl py-4 shadow-2xs transition-shadow hover:shadow-sm",
            pendientes > 0
              ? "border-ocre/55 bg-durazno/45"
              : "border-border/90",
          )}
        >
          <CardContent className="flex items-center justify-between px-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Por confirmar
              </p>
              <p
                className={cn(
                  "mt-1 text-2xl font-bold tracking-tight tabular-nums",
                  pendientes > 0 ? "text-[#7a3b06]" : "text-foreground",
                )}
              >
                {pendientes}
              </p>
            </div>
            <span
              className={cn(
                "grid size-10 place-items-center rounded-xl",
                pendientes > 0
                  ? "bg-durazno text-ocre"
                  : "bg-menta/70 text-bosque",
              )}
            >
              {pendientes > 0 ? (
                <Clock className="size-5" />
              ) : (
                <Sparkles className="size-5" />
              )}
            </span>
          </CardContent>
        </Card>

        <Card
          style={{ animationDelay: "100ms" }}
          className="animar-tarjeta gap-0 rounded-2xl border-border/90 py-4 shadow-2xs transition-shadow hover:shadow-sm"
        >
          <CardContent className="flex items-center justify-between px-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Confirmadas
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight text-bosque tabular-nums">
                {confirmadas}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-menta text-bosque">
              <CircleCheck className="size-5" />
            </span>
          </CardContent>
        </Card>

        <Card
          style={{ animationDelay: "150ms" }}
          className="animar-tarjeta gap-0 rounded-2xl border-border/90 py-4 shadow-2xs transition-shadow hover:shadow-sm"
        >
          <CardContent className="flex items-center justify-between px-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Ingreso estimado
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight text-bosque tabular-nums">
                {precio(ingresoEstimado)}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-papel text-ocre">
              <DollarSign className="size-5" />
            </span>
          </CardContent>
        </Card>
      </section>

      {citas.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Tabs
            value={filtro}
            onValueChange={(v) => setFiltro(v as FiltroEstado)}
          >
            <TabsList>
              <TabsTrigger value="todas">
                Todas
                <Badge
                  variant="secondary"
                  className="ml-0.5 h-5 px-1.5 text-[11px]"
                >
                  {citas.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="pendientes">
                Pendientes
                {pendientes > 0 && (
                  <Badge className="ml-0.5 h-5 bg-ocre px-1.5 text-[11px] text-white">
                    {pendientes}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="confirmadas">
                Confirmadas
                <Badge
                  variant="secondary"
                  className="ml-0.5 h-5 px-1.5 text-[11px]"
                >
                  {confirmadas}
                </Badge>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar cliente, servicio o estilista…"
              className="h-10 rounded-xl bg-card pr-9 pl-9"
              aria-label="Buscar citas"
            />
            {busqueda && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={() => setBusqueda("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {!citas.length ? (
        <Card
          role="status"
          className="rounded-2xl border-dashed border-borde bg-card/80 px-6 py-16 text-center shadow-none"
        >
          <CardContent className="flex flex-col items-center gap-3">
            <span className="grid size-14 place-items-center rounded-2xl bg-papel text-bosque ring-1 ring-border">
              <CalendarDays className="size-7" />
            </span>
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">
                No hay citas para este día
              </h2>
              <p className="max-w-sm text-sm text-muted-foreground">
                Cambia de fecha para consultar otros turnos o agenda una nueva
                cita directamente.
              </p>
            </div>
            {esDueno && (
              <Button asChild className="mt-2 rounded-xl">
                <Link href={"/agenda/nueva?fecha=" + fecha}>
                  <Plus className="size-4" />
                  Agendar cita
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : !citasFiltradas.length ? (
        <Card
          role="status"
          className="rounded-2xl border-dashed border-borde bg-card/80 px-6 py-12 text-center shadow-none"
        >
          <CardContent className="flex flex-col items-center gap-3">
            <p className="text-base font-semibold">
              No encontramos citas con ese filtro
            </p>
            <p className="text-sm text-muted-foreground">
              Prueba limpiando la búsqueda o seleccionando otra pestaña.
            </p>
            {hayFiltros && (
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => {
                  setFiltro("todas");
                  setBusqueda("");
                }}
              >
                Limpiar filtros
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="space-y-3 lg:hidden">
            {citasFiltradas.map(tarjeta)}
          </div>

          <Card className="hidden gap-0 overflow-hidden rounded-2xl border-border py-0 shadow-xs lg:block">
            <div className="overflow-x-auto">
              <table
                className="w-full table-fixed border-collapse text-left"
                style={{ minWidth: 112 + equipo.length * 316 }}
              >
                <thead className="bg-papel/90">
                  <tr>
                    <th
                      scope="col"
                      className="w-[112px] px-4 py-3.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                    >
                      Hora
                    </th>
                    {equipo.map((p, index) => {
                      const total = citasFiltradas.filter(
                        (c) => c.estilistaId === p.id,
                      ).length;
                      return (
                        <th
                          key={p.id}
                          scope="col"
                          className="border-l border-border/80 px-4 py-3.5 font-normal"
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="size-10 ring-1 ring-border">
                              <AvatarFallback
                                className={cn(
                                  "text-xs font-bold",
                                  index % 2
                                    ? "bg-menta text-bosque"
                                    : "bg-bosque text-crema",
                                )}
                              >
                                {iniciales(p.nombre)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-foreground">
                                {p.nombre}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {total} {total === 1 ? "cita" : "citas"}
                              </p>
                            </div>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {Array.from(horarios, ([inicio, turnos]) => {
                    const pendiente = turnos.some(
                      (c) => c.estado === "PENDIENTE",
                    );
                    const confirmada = turnos.some(
                      (c) => c.id === ultima && c.estado === "CONFIRMADA",
                    );
                    return (
                      <tr
                        key={inicio}
                        className={cn(
                          "border-t border-border/75 align-top transition-colors",
                          pendiente
                            ? "bg-durazno/15"
                            : confirmada
                              ? "bg-menta/20"
                              : "hover:bg-papel/30",
                        )}
                      >
                        <th
                          scope="row"
                          className="bg-papel/50 px-3 py-3.5 text-xs font-semibold whitespace-nowrap text-muted-foreground tabular-nums"
                        >
                          <span
                            className={cn(
                              "inline-flex rounded-full px-2.5 py-1",
                              pendiente
                                ? "bg-durazno text-[#6b3406] ring-1 ring-ocre/50"
                                : confirmada
                                  ? "bg-menta text-bosque ring-1 ring-bosque/25"
                                  : "bg-card/80 ring-1 ring-border/70",
                            )}
                          >
                            {hora(inicio)}
                          </span>
                        </th>
                        {equipo.map((p) => (
                          <td
                            className="space-y-2.5 border-l border-border/75 p-2.5"
                            key={p.id}
                          >
                            {turnos
                              .filter((c) => c.estilistaId === p.id)
                              .map(tarjeta)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {detalle && (
        <Detalle
          key={detalle.id}
          cita={detalle}
          esDueno={esDueno}
          cerrar={() => seleccionar(undefined)}
        />
      )}
    </div>
  );
}
