export function precio(valor: number) {
  return "$" + valor.toLocaleString("es-CO");
}

export function hora(valor: string) {
  const [h, m] = valor.split(":");
  return (
    (Number(h) % 12 || 12) + ":" + m + (Number(h) < 12 ? " a. m." : " p. m.")
  );
}

export function rangoHorario(inicio: string, fin: string) {
  const desde = hora(inicio.slice(11));
  const hasta = hora(fin.slice(11));
  const mismaMitad = desde.slice(-6) === hasta.slice(-6);
  return (mismaMitad ? desde.slice(0, -6) : desde) + "–" + hasta;
}

export function hoy() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "America/Bogota" });
}

export function fechaTexto(
  fecha: string,
  formato: Intl.DateTimeFormatOptions = {
    weekday: "long",
    day: "numeric",
    month: "long",
  },
) {
  const texto = new Date(fecha + "T12:00:00Z")
    .toLocaleDateString("es-CO", { ...formato, timeZone: "UTC" })
    .replace(",", "")
    .replace(".", "");
  return texto[0].toUpperCase() + texto.slice(1);
}

export function iniciales(nombre: string) {
  return nombre.slice(0, 2).toUpperCase();
}
