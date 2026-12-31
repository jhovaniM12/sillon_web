"use server";

import { refresh } from "next/cache";
import { leerDueno } from "@/features/auth/sesion";
import { spring } from "@/lib/spring";
import { errorOperacion, texto } from "@/lib/formulario";

export async function guardarHorario(datos: FormData) {
  const { token } = await leerDueno();
  const horaApertura = texto(datos, "horaApertura");
  const horaCierre = texto(datos, "horaCierre");
  if (!horaApertura || !horaCierre || horaApertura >= horaCierre) {
    return { error: "La hora de cierre debe ser posterior a la de apertura." };
  }
  try {
    await spring("salon/configuracion", token, {
      method: "PUT",
      body: JSON.stringify({
        horaApertura,
        horaCierre,
        abreDomingos: datos.has("abreDomingos"),
        intervaloMinutos: Number(texto(datos, "intervaloMinutos")),
      }),
    });
    refresh();
    return { mensaje: "Horario actualizado." };
  } catch (error) {
    return errorOperacion(error, "No pudimos actualizar el horario.");
  }
}

export async function guardarServicio(id: number | null, datos: FormData) {
  const { token } = await leerDueno();
  if (id !== null && (!Number.isSafeInteger(id) || id < 1))
    return { error: "Servicio inválido." };
  try {
    await spring(id === null ? "servicios" : "servicios/" + id, token, {
      method: id === null ? "POST" : "PUT",
      body: JSON.stringify({
        nombre: texto(datos, "nombre"),
        descripcion: texto(datos, "descripcion"),
        duracionMinutos: Number(texto(datos, "duracionMinutos")),
        precio: Number(texto(datos, "precio")),
        activo: datos.has("activo"),
      }),
    });
    refresh();
    return {
      mensaje: id === null ? "Servicio creado." : "Servicio actualizado.",
    };
  } catch (error) {
    return errorOperacion(error, "No pudimos guardar el servicio.");
  }
}

export async function crearEstilista(datos: FormData) {
  const { token } = await leerDueno();
  const servicioIds = datos.getAll("servicioIds").map(Number);
  if (
    !servicioIds.length ||
    servicioIds.some((id) => !Number.isSafeInteger(id) || id < 1)
  ) {
    return { error: "Asigna al menos un servicio válido al estilista." };
  }
  try {
    await spring("estilistas", token, {
      method: "POST",
      body: JSON.stringify({
        nombre: texto(datos, "nombre"),
        email: texto(datos, "email"),
        password: datos.get("password"),
        servicioIds,
      }),
    });
    refresh();
    return { mensaje: "Estilista creado. Ya puede iniciar sesión." };
  } catch (error) {
    return errorOperacion(error, "No pudimos crear el estilista.");
  }
}
