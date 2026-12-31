"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  RefreshCw,
  Search,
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
    <div className="space-y-5">
      <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="font-marca text-4xl leading-none font-bold tracking-[-0.035em] text-tinta sm:text-5xl">
            Agenda
          </h1>
          <p className="mt-2.5 text-sm font-medium text-suave first-letter:uppercase">
            <time dateTime={fecha}>
              {fechaTexto(fecha, {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-[10px] border border-border bg-card">
            <Button
              variant="ghost"
              aria-label="Día anterior"
              size="icon"
              className="size-10 rounded-l-[9px] rounded-r-none sm:size-11"
              onClick={() => ir(desplazar(fecha, -1))}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              variant="ghost"
              className="h-10 rounded-none border-x border-border px-3 sm:h-11"
              onClick={() => ir(hoy)}
            >
              Hoy
            </Button>
            <Button
              variant="ghost"
              aria-label="Día siguiente"
              size="icon"
              className="size-10 rounded-l-none rounded-r-[9px] sm:size-11"
              onClick={() => ir(desplazar(fecha, 1))}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
          <label className="relative grid size-11 place-items-center rounded-[10px] border border-border bg-card text-bosque hover:bg-papel focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ocre">
            <CalendarDays className="size-4" aria-hidden />
            <input
              aria-label="Fecha de la agenda"
              type="date"
              value={fecha}
              className="absolute inset-0 size-full cursor-pointer opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
              onChange={(e) => {
                if (e.target.value && e.target.validity.valid) ir(e.target.value);
              }}
            />
          </label>
          <Button
            variant="outline"
            size="icon"
            className="size-11 rounded-[10px] bg-card shadow-none"
            aria-label="Actualizar agenda"
            onClick={() => navegar(() => router.refresh())}
          >
            <RefreshCw className={cn("size-4", actualizando && "motion-safe:animate-spin")} />
          </Button>
          {esDueno && (
            <Button asChild className="h-11 rounded-[10px] px-3.5">
              <Link href={"/agenda/nueva?fecha=" + fecha}>
                <Plus className="size-4" />
                Nueva cita
              </Link>
            </Button>
          )}
        </div>
      </header>

      <section aria-label="Resumen del día" className="overflow-hidden rounded-xl border border-border bg-papel/70">
        <dl className="grid grid-cols-2 items-stretch md:grid-cols-4">
          {[
            { etiqueta: "Citas programadas", valor: citas.length },
            { etiqueta: "Por confirmar", valor: pendientes, alerta: pendientes > 0 },
            { etiqueta: "Confirmadas", valor: confirmadas },
            { etiqueta: "Ingreso estimado", valor: precio(ingresoEstimado) },
          ].map(({ etiqueta, valor, alerta }) => (
            <div
              key={etiqueta}
              className={cn(
                "flex min-w-0 flex-col-reverse gap-1 border-border px-3.5 py-3 even:border-l nth-[n+3]:border-t sm:px-5 md:nth-[n+3]:border-t-0 md:not-first:border-l",
                alerta && "bg-durazno text-[#703802]",
              )}
            >
              <dt className={cn("text-xs font-medium", !alerta && "text-suave")}>{etiqueta}</dt>
              <dd className="text-lg font-semibold tracking-tight tabular-nums sm:text-xl">{valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      {citas.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Tabs
            className="min-w-0"
            value={filtro}
            onValueChange={(v) => setFiltro(v as FiltroEstado)}
          >
            <TabsList aria-label="Filtrar citas por estado" className="grid h-11 w-full grid-cols-3 sm:inline-flex sm:w-fit">
              <TabsTrigger value="todas">
                Todas
                <Badge
                  variant="secondary"
                  className="ml-0.5 hidden h-5 px-1.5 text-[11px] sm:inline-flex"
                >
                  {citas.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="pendientes">
                Pendientes
                {pendientes > 0 && (
                  <Badge className="ml-0.5 hidden h-5 bg-durazno px-1.5 text-[11px] text-[#703802] hover:bg-durazno sm:inline-flex">
                    {pendientes}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="confirmadas">
                Confirmadas
                <Badge
                  variant="secondary"
                  className="ml-0.5 hidden h-5 px-1.5 text-[11px] sm:inline-flex"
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
              placeholder="Buscar citas…"
              className="h-11 rounded-[10px] bg-card pr-9 pl-9 shadow-none"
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
          className="rounded-xl border-border bg-card/80 px-4 py-14 text-center shadow-none"
        >
          <CardContent className="flex flex-col items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full border border-border bg-papel text-bosque">
              <CalendarDays className="size-7" />
            </span>
            <div className="space-y-1">
              <h2 className="font-marca text-2xl font-bold text-tinta">
                No hay citas para este día
              </h2>
              <p className="max-w-sm text-sm text-muted-foreground">
                Cambia de fecha para consultar otros turnos.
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
          className="rounded-xl border-border bg-card/80 px-4 py-12 text-center shadow-none"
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
          <div className="space-y-2.5 lg:hidden">
            {citasFiltradas.map(tarjeta)}
          </div>

          <Card className="hidden gap-0 overflow-hidden rounded-xl border-border py-0 shadow-none lg:block">
            <div className="overflow-x-auto focus-visible:outline-offset-[-3px]" tabIndex={0} role="region" aria-label="Turnos por profesional">
              <table
                className="w-full table-fixed border-collapse text-left"
                style={{ minWidth: 100 + equipo.length * 235 }}
              >
                <thead className="bg-papel/90">
                  <tr>
                    <th
                      scope="col"
                      className="w-[100px] px-3.5 py-3 text-xs font-semibold text-muted-foreground"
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
