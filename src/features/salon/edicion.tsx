"use client";

import { useState } from "react";
import { Pencil, Plus, SlidersHorizontal, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Campo, CampoTexto, Formulario } from "@/components/formularios";
import { crearEstilista, guardarHorario, guardarServicio } from "./acciones";
import type { DatosSalon, Servicio } from "./api";

export function EditarHorario({
  configuracion,
}: {
  configuracion: DatosSalon["configuracion"];
}) {
  const [abierto, setAbierto] = useState(false);

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="rounded-xl bg-card">
          <SlidersHorizontal className="size-3.5" />
          Editar horario
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Horario de atención</DialogTitle>
          <DialogDescription>
            Define el rango diario y la frecuencia de los turnos disponibles.
          </DialogDescription>
        </DialogHeader>
        <Formulario
          accion={guardarHorario}
          boton="Guardar horario"
          onExito={() => setAbierto(false)}
        >
          <div className="grid grid-cols-2 gap-3">
            <Campo
              etiqueta="Apertura"
              type="time"
              name="horaApertura"
              defaultValue={configuracion.horaApertura.slice(0, 5)}
              required
            />
            <Campo
              etiqueta="Cierre"
              type="time"
              name="horaCierre"
              defaultValue={configuracion.horaCierre.slice(0, 5)}
              required
            />
          </div>
          <Campo
            etiqueta="Intervalo de reserva (min)"
            type="number"
            name="intervaloMinutos"
            placeholder="Ej. 30"
            min={15}
            max={60}
            step={1}
            defaultValue={configuracion.intervaloMinutos}
            required
          />
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-papel/60 px-3.5 py-2.5 text-sm font-medium">
            <input
              type="checkbox"
              name="abreDomingos"
              defaultChecked={configuracion.abreDomingos}
              className="size-4 accent-bosque"
            />
            Abrir los domingos
          </label>
        </Formulario>
      </DialogContent>
    </Dialog>
  );
}

export function EditarServicio({ servicio }: { servicio?: Servicio }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger asChild>
        {servicio ? (
          <Button
            variant="ghost"
            size="sm"
            className="h-8 rounded-lg px-2.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <Pencil className="size-3.5" />
            Editar
          </Button>
        ) : (
          <Button size="sm" className="rounded-xl">
            <Plus className="size-4" />
            Nuevo servicio
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {servicio ? "Editar servicio" : "Crear servicio"}
          </DialogTitle>
          <DialogDescription>
            {servicio
              ? `Actualiza el precio, duración o visibilidad de ${servicio.nombre}.`
              : "Agrega un nuevo servicio al catálogo de reservas del salón."}
          </DialogDescription>
        </DialogHeader>
        <Formulario
          accion={guardarServicio.bind(null, servicio?.id ?? null)}
          boton="Guardar servicio"
          limpiar={!servicio}
          onExito={() => setAbierto(false)}
        >
          <Campo
            etiqueta="Nombre del servicio"
            name="nombre"
            placeholder="Ej. Corte clásico y barba"
            maxLength={80}
            required
            defaultValue={servicio?.nombre}
          />
          <CampoTexto
            etiqueta="Descripción"
            name="descripcion"
            placeholder="Ej. Incluye asesoría de estilo, lavado y perfilado de barba."
            maxLength={300}
            defaultValue={servicio?.descripcion ?? ""}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo
              etiqueta="Duración (min)"
              name="duracionMinutos"
              type="number"
              placeholder="Ej. 45"
              min={15}
              max={480}
              step={1}
              required
              defaultValue={servicio?.duracionMinutos}
            />
            <Campo
              etiqueta="Precio (COP)"
              name="precio"
              type="number"
              placeholder="Ej. 35000"
              min={1}
              max={2147483647}
              step={1}
              required
              defaultValue={servicio?.precio}
            />
          </div>
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-papel/60 px-3.5 py-2.5 text-sm font-medium">
            <input
              type="checkbox"
              name="activo"
              defaultChecked={servicio?.activo ?? true}
              className="size-4 accent-bosque"
            />
            Visible para reservas
          </label>
        </Formulario>
      </DialogContent>
    </Dialog>
  );
}

export function NuevoEstilista({ servicios }: { servicios: Servicio[] }) {
  const [abierto, setAbierto] = useState(false);
  const activos = servicios.filter((servicio) => servicio.activo);

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger asChild>
        <Button size="sm" className="rounded-xl">
          <UserPlus className="size-4" />
          Nuevo estilista
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Agregar estilista</DialogTitle>
          <DialogDescription>
            Crea una cuenta para un profesional del equipo y asigna sus
            servicios.
          </DialogDescription>
        </DialogHeader>
        {activos.length ? (
          <Formulario
            accion={crearEstilista}
            boton="Crear cuenta"
            limpiar
            onExito={() => setAbierto(false)}
          >
            <Campo
              etiqueta="Nombre"
              name="nombre"
              placeholder="Ej. Andrés Ramírez"
              required
            />
            <Campo
              etiqueta="Correo"
              name="email"
              type="email"
              placeholder="andres@salon.com"
              required
            />
            <Campo
              etiqueta="Contraseña"
              name="password"
              type="password"
              placeholder="Mínimo 8 caracteres"
              autoComplete="new-password"
              minLength={8}
              maxLength={72}
              required
            />
            <fieldset className="space-y-2 rounded-xl border border-border bg-papel/50 p-3.5">
              <legend className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Servicios que ofrece
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {activos.map((servicio) => (
                  <label
                    key={servicio.id}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <input
                      name="servicioIds"
                      type="checkbox"
                      value={servicio.id}
                      className="size-4 accent-bosque"
                    />
                    <span className="truncate">{servicio.nombre}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </Formulario>
        ) : (
          <p className="rounded-xl border border-dashed border-border bg-papel/60 p-4 text-sm text-muted-foreground">
            Crea al menos un servicio activo antes de asignar estilistas.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
