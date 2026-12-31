import "server-only";
import type { Sesion } from "@/features/auth/sesion";
import type { CitaRespuesta } from "@/lib/citas";
import { spring } from "@/lib/spring";
import {
  obtenerEquipo,
  obtenerSalon,
  type SalonResumen,
} from "@/features/salon/api";

export type Profesional = { id: number; nombre: string };

async function cargarEquipo({
  rol,
  token,
  salonSlug,
  usuarioId,
  nombre,
}: Sesion) {
  if (rol === "ESTILISTA") {
    const salon = await spring<SalonResumen>(
      "publico/salones/" + encodeURIComponent(salonSlug),
    );
    return { salon, equipo: [{ id: usuarioId, nombre }] };
  }
  const [salon, profesionales] = await Promise.all([
    obtenerSalon(token),
    obtenerEquipo(token),
  ]);
  const equipo = profesionales
    .filter((p) => p.activo)
    .map(({ id, nombre }) => ({ id, nombre }));
  return { salon, equipo };
}

export async function cargarAgenda(sesion: Sesion, fecha: string) {
  const [citas, { salon, equipo }] = await Promise.all([
    spring<CitaRespuesta[]>("citas?fecha=" + fecha, sesion.token),
    cargarEquipo(sesion),
  ]);
  // Las citas históricas también deben verse si el profesional ya está inactivo.
  const porId = new Map(equipo.map((p) => [p.id, p]));
  for (const { estilistaId, estilistaNombre } of citas) {
    if (!porId.has(estilistaId))
      porId.set(estilistaId, { id: estilistaId, nombre: estilistaNombre });
  }
  return { salon, equipo: Array.from(porId.values()), citas };
}
