import type { CitaRespuesta, CitaSolicitud } from "@/lib/citas";
import { consultar } from "@/lib/http";

export type Servicio = {
  id: number;
  nombre: string;
  duracionMinutos: number;
  descripcion: string | null;
  precio: number;
  activo: boolean;
};
export type Estilista = { id: number; nombre: string; servicioIds: number[] };
// Contrato de PublicoControlador en com.devsenior.sillon.publico.
export type Salon = {
  nombre: string;
  slug: string;
  ciudad: string;
  direccion: string;
  telefono: string;
  horario: string;
  servicios: Servicio[];
  estilistas: Estilista[];
};
export type Disponibilidad = {
  fecha: string;
  servicio: string;
  estilista: string;
  duracionMinutos: number;
  horariosLibres: string[];
};

function rutaSalon(slug: string) {
  return "/api/publico/salones/" + encodeURIComponent(slug);
}

export async function cargarSalon(slug: string, signal: AbortSignal) {
  const salon = await consultar<Salon>(rutaSalon(slug), { signal });
  if (
    !Array.isArray(salon.servicios) ||
    !Array.isArray(salon.estilistas) ||
    salon.estilistas.some((estilista) => !Array.isArray(estilista.servicioIds))
  ) {
    throw new Error("Catálogo inválido");
  }
  return salon;
}

export function cargarDisponibilidad(
  slug: string,
  servicioId: number,
  estilistaId: number,
  fecha: string,
  signal: AbortSignal,
) {
  const query = new URLSearchParams({
    servicioId: String(servicioId),
    estilistaId: String(estilistaId),
    fecha,
  });
  return consultar<Disponibilidad>(
    rutaSalon(slug) + "/disponibilidad?" + query,
    { signal },
  );
}

export function crearReserva(slug: string, solicitud: CitaSolicitud) {
  return consultar<CitaRespuesta>(rutaSalon(slug) + "/reservas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(solicitud),
  });
}
