export type CitaSolicitud = {
  clienteNombre: string;
  clienteTelefono: string;
  servicioId: number;
  estilistaId: number;
  inicio: string;
  nota?: string | null;
};
export type CitaRespuesta = CitaSolicitud & {
  id: number;
  fin: string;
  estado:
    | "PENDIENTE"
    | "CONFIRMADA"
    | "COMPLETADA"
    | "CANCELADA"
    | "NO_ASISTIO";
  origen: "SALON" | "EN_LINEA";
  fechaCreacion: string;
  fechaActualizacion: string;
  servicioNombre: string;
  estilistaNombre: string;
  precio: number;
};
