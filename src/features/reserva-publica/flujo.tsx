import { useState, type FormEvent } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { CitaSolicitud, CitaRespuesta } from "@/lib/citas";
import { ErrorApi } from "@/lib/http";
import { hoy, iniciales, precio } from "@/lib/formato";
import { crearReserva, type Estilista, type Salon, type Servicio } from "./api";
import { Encabezado } from "./componentes/encabezado";
import { ServicioProfesional } from "./componentes/servicio-profesional";
import { Horarios } from "./componentes/horarios";
import { DatosCliente } from "./componentes/datos-cliente";
import { Resultado } from "./componentes/resultado";

type Paso = 1 | 2 | 3;

export function Flujo({
  salon,
  slug,
  reiniciar,
}: {
  salon: Salon;
  slug: string;
  reiniciar: () => void;
}) {
  const servicios = salon.servicios.filter((s) => s.activo !== false);
  const [paso, setPaso] = useState<Paso>(1);
  const [servicio, setServicio] = useState<Servicio | undefined>(
    () =>
      servicios.find((s) =>
        salon.estilistas.some((e) => e.servicioIds.includes(s.id)),
      ) ?? servicios[0],
  );
  const equipo = salon.estilistas.filter((e) =>
    e.servicioIds.some((id) => id === servicio?.id),
  );
  const [profesional, setProfesional] = useState<number>();
  const estilista = equipo.find((e) => e.id === profesional) ?? equipo[0];
  const [fecha, setFecha] = useState(hoy);
  const [turno, setTurno] = useState("");
  const [ocupada, setOcupada] = useState("");
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [cita, setCita] = useState<CitaRespuesta>();

  function ir(siguiente: Paso) {
    setPaso(siguiente);
    setError("");
    window.scrollTo(0, 0);
  }

  function limpiar() {
    setTurno("");
    setOcupada("");
  }

  async function solicitar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enviando || !servicio || !estilista || !turno) return;
    const peticion: CitaSolicitud = {
      clienteNombre: nombre.trim(),
      clienteTelefono: telefono.trim(),
      servicioId: servicio.id,
      estilistaId: estilista.id,
      inicio: fecha + "T" + turno,
    };
    if (!peticion.clienteNombre || peticion.clienteTelefono.length < 7) {
      setError("Escribe tu nombre y un celular de al menos 7 caracteres.");
      return;
    }
    setEnviando(true);
    setError("");
    try {
      const resultado = await crearReserva(slug, peticion);
      setCita(resultado);
      window.scrollTo(0, 0);
    } catch (e) {
      if (
        e instanceof ErrorApi &&
        e.status === 409 &&
        /ya tiene una cita en ese horario|cita en el pasado|dentro del horario del salón/i.test(
          e.message,
        )
      ) {
        setOcupada(turno);
        setTurno("");
        ir(2);
      } else
        setError(
          e instanceof ErrorApi
            ? e.message
            : "No pudimos verificar la reserva. Consulta con el salón antes de volver a enviarla.",
        );
    } finally {
      setEnviando(false);
    }
  }

  if (cita) {
    return <Resultado cita={cita} salon={salon.nombre} reiniciar={reiniciar} />;
  }

  const resumen = servicio && estilista && (
    <div className="flex items-center justify-between gap-3">
      <Avatar className="size-9 shrink-0 ring-1 ring-white/25">
        <AvatarFallback className="bg-ocre text-xs font-bold text-tinta">
          {iniciales(estilista.nombre)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        {paso === 2 ? (
          <p className="text-sm font-medium text-crema wrap-anywhere">
            {servicio.nombre} · {estilista.nombre}
          </p>
        ) : (
          <>
            <p className="text-base font-semibold text-white wrap-anywhere">
              {servicio.nombre}
            </p>
            <p className="mt-0.5 text-xs text-crema/80">
              {salon.nombre} · Con {estilista.nombre} ·{" "}
              {servicio.duracionMinutos} min
            </p>
          </>
        )}
      </div>
      <Badge className="shrink-0 border-0 bg-ocre px-2.5 py-1 text-xs font-semibold text-tinta tabular-nums">
        {precio(servicio.precio)}
      </Badge>
    </div>
  );

  function elegirServicio(nuevo: Servicio) {
    if (nuevo.id === servicio?.id) return;
    setProfesional(estilista?.id);
    setServicio(nuevo);
    limpiar();
  }

  function elegirEstilista(nuevo: Estilista) {
    if (nuevo.id === estilista?.id) return;
    setProfesional(nuevo.id);
    limpiar();
  }

  return (
    <div className="flex flex-1 flex-col lg:grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:items-start lg:gap-12 xl:gap-16">
      <div className="lg:sticky lg:top-8">
        <Encabezado
          salon={salon}
          paso={paso}
          resumen={resumen}
          enviando={enviando}
          volver={() => ir(paso === 3 ? 2 : 1)}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        {paso === 1 && (
          <ServicioProfesional
            slug={slug}
            servicios={servicios}
            servicio={servicio}
            equipo={equipo}
            estilista={estilista}
            onServicio={elegirServicio}
            onEstilista={elegirEstilista}
            continuar={() => ir(2)}
          />
        )}
        {paso === 2 && servicio && estilista && (
          <Horarios
            slug={slug}
            servicioId={servicio.id}
            estilistaId={estilista.id}
            fecha={fecha}
            seleccion={turno}
            ocupada={ocupada}
            onFecha={(dia) => {
              if (dia === fecha) return;
              setFecha(dia);
              limpiar();
            }}
            onHora={setTurno}
            continuar={() => ir(3)}
          />
        )}
        {paso === 3 && (
          <DatosCliente
            resumen={resumen}
            fecha={fecha}
            turno={turno}
            nombre={nombre}
            telefono={telefono}
            onNombre={setNombre}
            onTelefono={setTelefono}
            solicitar={solicitar}
            enviando={enviando}
            error={error}
          />
        )}
      </div>
    </div>
  );
}
