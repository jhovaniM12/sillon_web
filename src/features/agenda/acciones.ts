"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { leerSesion, borrarSesion } from "@/features/auth/sesion";
import type { CitaRespuesta } from "@/lib/citas";
import { ErrorApi } from "@/lib/http";
import { spring } from "@/lib/spring";

export async function cambiarEstado(
  id: number,
  estado: CitaRespuesta["estado"],
) {
  const sesion = await leerSesion();
  if (
    !Number.isSafeInteger(id) ||
    id < 1 ||
    !["CONFIRMADA", "CANCELADA", "COMPLETADA", "NO_ASISTIO"].includes(estado)
  ) {
    return "La solicitud es inválida.";
  }
  try {
    await spring<CitaRespuesta>("citas/" + id + "/estado", sesion.token, {
      method: "PATCH",
      body: JSON.stringify({ estado }),
    });
  } catch (error) {
    if (error instanceof ErrorApi) {
      if (error.status === 401) {
        await borrarSesion();
        redirect("/login");
      }
      if (error.status === 409 || error.status === 404) {
        refresh();
        return "La cita cambió. Revisa su estado actualizado.";
      }
      return error.message;
    }
    refresh();
    return "No pudimos verificar el cambio. Revisa la agenda.";
  }
  refresh();
  return null;
}
