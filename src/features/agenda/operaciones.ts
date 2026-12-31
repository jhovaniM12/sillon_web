"use server";

import { redirect } from "next/navigation";
import { leerDueno } from "@/features/auth/sesion";
import type { CitaRespuesta, CitaSolicitud } from "@/lib/citas";
import { errorOperacion, texto } from "@/lib/formulario";
import { spring } from "@/lib/spring";

export async function agendarCita(datos: FormData) {
  const { token } = await leerDueno();
  const fecha = texto(datos, "fecha");
  const hora = texto(datos, "hora");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || !/^\d{2}:\d{2}$/.test(hora)) {
    return { error: "Elige una fecha y hora válidas." };
  }

  const solicitud: CitaSolicitud = {
    clienteNombre: texto(datos, "clienteNombre"),
    clienteTelefono: texto(datos, "clienteTelefono"),
    servicioId: Number(texto(datos, "servicioId")),
    estilistaId: Number(texto(datos, "estilistaId")),
    inicio: fecha + "T" + hora + ":00",
    nota: texto(datos, "nota") || null,
  };
  try {
    await spring<CitaRespuesta>("citas", token, {
      method: "POST",
      body: JSON.stringify(solicitud),
    });
  } catch (error) {
    return errorOperacion(
      error,
      "No pudimos crear la cita. Consulta la agenda antes de reintentar.",
    );
  }
  redirect("/agenda?fecha=" + fecha);
}

type Recordatorio = {
  citaId: number;
  telefonoCliente: string;
  mensaje: string;
  creditosRestantes: number;
};

export async function generarRecordatorio(
  id: number,
): Promise<{ error?: string; recordatorio?: Recordatorio }> {
  const { token } = await leerDueno();
  if (!Number.isSafeInteger(id) || id < 1) return { error: "Cita inválida." };
  try {
    const recordatorio = await spring<Recordatorio>(
      "citas/" + id + "/recordatorio",
      token,
      { method: "POST" },
    );
    return { recordatorio };
  } catch (error) {
    return errorOperacion(error, "No pudimos generar el recordatorio.");
  }
}
