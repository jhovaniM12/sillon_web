"use server";

import { refresh } from "next/cache";
import { leerDueno } from "@/features/auth/sesion";
import { errorOperacion } from "@/lib/formulario";
import { spring } from "@/lib/spring";

type Turno = { rol: "CLIENTE" | "ASISTENTE"; texto: string };
type RespuestaConsulta = {
  respuesta: string;
  escalado: boolean;
  solicitudId: number | null;
};

export async function consultarSalon(
  slug: string,
  nombre: string,
  contacto: string,
  historial: Turno[],
): Promise<{ error?: string; consulta?: RespuestaConsulta }> {
  if (
    !/^[a-z0-9-]+$/.test(slug) ||
    typeof nombre !== "string" ||
    typeof contacto !== "string" ||
    !nombre.trim() ||
    !contacto.trim() ||
    nombre.length > 100 ||
    contacto.length > 120 ||
    !Array.isArray(historial) ||
    !historial.length ||
    historial.length > 20 ||
    historial.some(
      (turno, index) =>
        !turno ||
        turno.rol !== (index % 2 ? "ASISTENTE" : "CLIENTE") ||
        typeof turno.texto !== "string" ||
        !turno.texto.trim() ||
        turno.texto.length > 500,
    ) ||
    historial.at(-1)?.rol !== "CLIENTE"
  )
    return {
      error: "Revisa el nombre, el contacto y el mensaje antes de enviar.",
    };

  try {
    const respuesta = await spring<RespuestaConsulta>(
      "publico/salones/" + encodeURIComponent(slug) + "/chat",
      undefined,
      {
        method: "POST",
        body: JSON.stringify({
          clienteNombre: nombre.trim(),
          clienteContacto: contacto.trim(),
          historial,
        }),
      },
    );
    return { consulta: respuesta };
  } catch (error) {
    return errorOperacion(error, "No pudimos obtener una respuesta del salón.");
  }
}

export async function marcarAtendida(id: number) {
  const { token } = await leerDueno();
  if (!Number.isSafeInteger(id) || id < 1)
    return { error: "Solicitud inválida." };
  try {
    await spring("solicitudes/" + id + "/atendida", token, { method: "PATCH" });
    refresh();
    return { mensaje: "Solicitud atendida." };
  } catch (error) {
    return errorOperacion(error, "No pudimos actualizar la solicitud.");
  }
}
