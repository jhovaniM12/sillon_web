"use client";

import { useState, useTransition } from "react";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCheck,
  CircleCheck,
  Clock,
  Loader2,
  Phone,
  Scissors,
  StickyNote,
  User,
  UserX,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { CitaRespuesta } from "@/lib/citas";
import { fechaTexto, iniciales, precio, rangoHorario } from "@/lib/formato";
import { cambiarEstado } from "../acciones";
import { Estado } from "./estado";
import { Recordatorio } from "./recordatorio";

type Props = {
  cita: CitaRespuesta;
  esDueno: boolean;
  cerrar: () => void;
};

export function Detalle({ cita, esDueno, cerrar }: Props) {
  const [error, setError] = useState("");
  const [guardando, iniciarCambio] = useTransition();
  const pendiente = cita.estado === "PENDIENTE";
  const confirmada = cita.estado === "CONFIRMADA";
  const minutos =
    (Date.parse(cita.fin + "Z") - Date.parse(cita.inicio + "Z")) / 60000;

  function guardar(estado: CitaRespuesta["estado"]) {
    setError("");
    iniciarCambio(async () => {
      const mensaje = await cambiarEstado(cita.id, estado);
      if (mensaje) {
        setError(mensaje);
      } else if (estado !== "CONFIRMADA") {
        cerrar();
      }
    });
  }

  return (
    <Sheet
      open
      onOpenChange={(abierto) => {
        if (!abierto && !guardando) cerrar();
      }}
    >
      <SheetContent
        side="right"
        className="flex flex-col gap-0 overflow-y-auto p-0"
      >
        <SheetHeader className="border-b border-border bg-papel/60 pb-5">
          <div role="status">
            <Estado estado={cita.estado} />
          </div>
          <SheetTitle className="mt-1 font-marca text-2xl font-bold">
            Detalle de la cita
          </SheetTitle>
          <SheetDescription>
            {fechaTexto(cita.inicio.slice(0, 10))} ·{" "}
            {rangoHorario(cita.inicio, cita.fin)}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-5 p-6">
          <section className="flex items-center gap-3.5 rounded-2xl border border-border bg-papel/75 p-4">
            <Avatar className="size-12 ring-1 ring-border">
              <AvatarFallback className="bg-bosque text-sm font-semibold text-crema">
                {iniciales(cita.clienteNombre)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                Cliente
              </p>
              <p className="truncate text-base font-semibold text-foreground">
                {cita.clienteNombre}
              </p>
              <a
                href={"tel:" + cita.clienteTelefono.replace(/[^+0-9]/g, "")}
                className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-bosque hover:underline"
              >
                <Phone className="size-3.5" />
                {cita.clienteTelefono}
              </a>
            </div>
          </section>

          <dl className="space-y-3 rounded-2xl border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-4">
              <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Scissors className="size-4 text-bosque" /> Servicio
              </dt>
              <dd className="text-right text-sm font-semibold wrap-anywhere">
                {cita.servicioNombre} · {minutos} min
              </dd>
            </div>
            <Separator />
            <div className="flex items-start justify-between gap-4">
              <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <User className="size-4 text-bosque" /> Profesional
              </dt>
              <dd className="text-right text-sm font-semibold wrap-anywhere">
                {cita.estilistaNombre}
              </dd>
            </div>
            <Separator />
            <div className="flex items-start justify-between gap-4">
              <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="size-4 text-bosque" /> Fecha
              </dt>
              <dd className="text-right text-sm font-semibold">
                {fechaTexto(cita.inicio.slice(0, 10))}
              </dd>
            </div>
            <Separator />
            <div className="flex items-start justify-between gap-4">
              <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4 text-bosque" /> Horario
              </dt>
              <dd className="text-right text-sm font-semibold tabular-nums">
                {rangoHorario(cita.inicio, cita.fin)}
              </dd>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4 pt-0.5">
              <dt className="text-sm font-medium text-muted-foreground">
                Valor total
              </dt>
              <dd className="text-right text-base font-bold text-bosque tabular-nums">
                {precio(cita.precio)} COP
              </dd>
            </div>
            {cita.nota && (
              <>
                <Separator />
                <div className="space-y-1">
                  <dt className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    <StickyNote className="size-3.5 text-ocre" /> Nota del
                    cliente
                  </dt>
                  <dd className="rounded-xl bg-papel p-3 text-sm leading-relaxed text-foreground wrap-anywhere">
                    {cita.nota}
                  </dd>
                </div>
              </>
            )}
          </dl>

          {esDueno && (pendiente || confirmada) && (
            <Recordatorio citaId={cita.id} />
          )}

          {error && (
            <Alert variant="destructive" className="bg-red-50/80">
              <AlertCircle />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>

        <SheetFooter className="border-t border-border bg-papel/40">
          <fieldset disabled={guardando} className="w-full space-y-2">
            {guardando && (
              <p
                role="status"
                className="flex items-center justify-center gap-2 pb-1 text-xs font-medium text-muted-foreground"
              >
                <Loader2 className="size-3.5 animate-spin" />
                Guardando cambio…
              </p>
            )}

            {pendiente && esDueno ? (
              <>
                <Button
                  type="button"
                  className="h-11 w-full rounded-xl"
                  onClick={() => guardar("CONFIRMADA")}
                >
                  <CircleCheck className="size-4" />
                  Confirmar cita
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 w-full rounded-xl border-red-300 text-red-700 hover:bg-red-50 hover:text-red-800"
                    >
                      Cancelar cita
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>¿Cancelar esta cita?</AlertDialogTitle>
                      <AlertDialogDescription>
                        El horario de {rangoHorario(cita.inicio, cita.fin)} con{" "}
                        {cita.estilistaNombre} quedará disponible nuevamente
                        para otros clientes.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Conservar cita</AlertDialogCancel>
                      <AlertDialogAction
                        className="bg-destructive text-white hover:bg-destructive/90"
                        onClick={() => guardar("CANCELADA")}
                      >
                        Sí, cancelar cita
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </>
            ) : (
              <>
                {confirmada && !esDueno && (
                  <div className="mb-1 grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 rounded-xl border-bosque/30 bg-menta/40 text-bosque hover:bg-menta"
                      onClick={() => guardar("COMPLETADA")}
                    >
                      <CheckCheck className="size-4" />
                      Completada
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 rounded-xl"
                      onClick={() => guardar("NO_ASISTIO")}
                    >
                      <UserX className="size-4" />
                      No asistió
                    </Button>
                  </div>
                )}
                <Button
                  type="button"
                  className="h-11 w-full rounded-xl"
                  onClick={cerrar}
                >
                  Volver a la agenda <ArrowRight className="size-4" />
                </Button>
              </>
            )}
          </fieldset>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
