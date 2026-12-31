"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Campo, CampoTexto, Formulario } from "@/components/formularios";
import { precio } from "@/lib/formato";
import type { Salon } from "@/features/reserva-publica/api";
import { agendarCita } from "./operaciones";

export function NuevaCita({
  servicios,
  estilistas,
  fecha,
}: Pick<Salon, "servicios" | "estilistas"> & { fecha: string }) {
  const [servicioId, setServicioId] = useState("");
  const [estilistaId, setEstilistaId] = useState("");

  const disponibles = estilistas.filter((p) =>
    p.servicioIds.includes(Number(servicioId)),
  );
  const opciones = servicios.filter((s) =>
    estilistas.some((p) => p.servicioIds.includes(s.id)),
  );

  if (!opciones.length) {
    return (
      <p className="rounded-xl border border-dashed border-border bg-papel/60 p-6 text-center text-sm text-muted-foreground">
        Asigna un servicio activo a un estilista desde Mi salón para poder
        agendar.
      </p>
    );
  }

  return (
    <Formulario accion={agendarCita} boton="Crear cita confirmada">
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo
          etiqueta="Nombre del cliente"
          name="clienteNombre"
          placeholder="Ej. María Gómez"
          required
          maxLength={255}
        />
        <Campo
          etiqueta="Teléfono del cliente"
          name="clienteTelefono"
          type="tel"
          placeholder="Ej. 300 123 4567"
          required
          minLength={7}
          maxLength={30}
        />

        <div className="grid gap-1.5">
          <Label htmlFor="select-servicio">Servicio</Label>
          <input type="hidden" name="servicioId" value={servicioId} />
          <Select
            value={servicioId}
            onValueChange={(valor) => {
              setServicioId(valor);
              setEstilistaId("");
            }}
            required
          >
            <SelectTrigger id="select-servicio">
              <SelectValue placeholder="Elige un servicio" />
            </SelectTrigger>
            <SelectContent>
              {opciones.map((s) => (
                <SelectItem key={s.id} value={String(s.id)}>
                  {s.nombre} · {precio(s.precio)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="select-estilista">Profesional</Label>
          <input type="hidden" name="estilistaId" value={estilistaId} />
          <Select
            value={estilistaId}
            onValueChange={setEstilistaId}
            disabled={!servicioId}
            required
          >
            <SelectTrigger id="select-estilista">
              <SelectValue
                placeholder={
                  servicioId
                    ? "Elige un profesional"
                    : "Primero elige un servicio"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {disponibles.map((p) => (
                <SelectItem key={p.id} value={String(p.id)}>
                  {p.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Campo
          etiqueta="Fecha"
          name="fecha"
          type="date"
          defaultValue={fecha}
          required
        />
        <Campo
          etiqueta="Hora de inicio (Colombia)"
          name="hora"
          type="time"
          required
        />
      </div>
      <CampoTexto
        etiqueta="Nota opcional"
        name="nota"
        placeholder="Preferencias del cliente, observaciones…"
        maxLength={300}
      />
    </Formulario>
  );
}
