"use client";

import { useState, useTransition } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { iniciales } from "@/lib/formato";
import { cn } from "@/lib/utils";
import { consultarSalon } from "./acciones";

type Turno = { rol: "CLIENTE" | "ASISTENTE"; texto: string };

const SUGERENCIAS = [
  "¿Qué servicios y precios tienen?",
  "¿Cuál es el horario de atención?",
  "¿Atienden los domingos?",
];

export function Chat({ slug, salon }: { slug: string; salon: string }) {
  const [historial, guardar] = useState<Turno[]>([]);
  const [nombre, setNombre] = useState("");
  const [contacto, setContacto] = useState("");
  const [texto, escribir] = useState("");
  const [error, mostrarError] = useState("");
  const [solicitud, escalar] = useState(false);
  const [pendiente, iniciar] = useTransition();
  const cerrado = solicitud || historial.length >= 20;

  function enviarConsulta() {
    if (
      pendiente ||
      cerrado ||
      !texto.trim() ||
      !nombre.trim() ||
      !contacto.trim()
    ) {
      return;
    }
    const turnos = [
      ...historial,
      { rol: "CLIENTE" as const, texto: texto.trim() },
    ];
    mostrarError("");
    iniciar(async () => {
      const resultado = await consultarSalon(
        slug,
        nombre.trim(),
        contacto.trim(),
        turnos.map((turno) => ({
          ...turno,
          texto: turno.texto.slice(0, 500),
        })),
      );
      if (resultado.error) mostrarError(resultado.error);
      if (resultado.consulta) {
        guardar([
          ...turnos,
          { rol: "ASISTENTE", texto: resultado.consulta.respuesta },
        ]);
        escalar(resultado.consulta.escalado);
        escribir("");
      }
    });
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(evento) => {
        evento.preventDefault();
        enviarConsulta();
      }}
    >
      <fieldset disabled={pendiente} className="space-y-3">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="consulta-nombre">Tu nombre</Label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="consulta-nombre"
                name="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Laura Gómez"
                maxLength={100}
                autoComplete="name"
                readOnly={!!historial.length}
                required
                className={cn(
                  "h-11 rounded-xl bg-card pl-10",
                  historial.length > 0 && "bg-papel/70 text-muted-foreground",
                )}
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="consulta-contacto">Teléfono o correo</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="consulta-contacto"
                name="contacto"
                value={contacto}
                onChange={(e) => setContacto(e.target.value)}
                placeholder="Ej. 300 123 4567"
                maxLength={120}
                readOnly={!!historial.length}
                required
                className={cn(
                  "h-11 rounded-xl bg-card pl-10",
                  historial.length > 0 && "bg-papel/70 text-muted-foreground",
                )}
              />
            </div>
          </div>
        </div>
      </fieldset>

      {historial.length === 0 ? (
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            Preguntas frecuentes:
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS.map((sugerencia) => (
              <button
                key={sugerencia}
                type="button"
                disabled={pendiente}
                onClick={() => escribir(sugerencia)}
                className="rounded-full border border-border bg-papel/80 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-bosque/40 hover:bg-menta/50 hover:text-bosque"
              >
                {sugerencia}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <ol
          aria-label="Conversación"
          aria-live="polite"
          className="flex max-h-[360px] flex-col gap-3 overflow-y-auto rounded-2xl border border-border/80 bg-papel/65 p-4 text-sm"
        >
          {historial.map((turno, index) => {
            const esCliente = turno.rol === "CLIENTE";
            return (
              <li
                key={index}
                className={cn(
                  "flex items-end gap-2.5",
                  esCliente ? "flex-row-reverse self-end" : "self-start",
                )}
              >
                <Avatar className="size-7 shrink-0 ring-1 ring-border">
                  <AvatarFallback
                    className={cn(
                      "text-[11px] font-bold",
                      esCliente
                        ? "bg-bosque text-crema"
                        : "bg-durazno text-[#6b3406]",
                    )}
                  >
                    {esCliente ? (
                      iniciales(nombre || "Tú")
                    ) : (
                      <Sparkles className="size-3.5 text-ocre" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    "max-w-[82%] rounded-2xl px-3.5 py-2.5 shadow-2xs",
                    esCliente
                      ? "rounded-br-sm bg-bosque text-white"
                      : "rounded-bl-sm border border-border bg-card text-foreground",
                  )}
                >
                  <p
                    className={cn(
                      "mb-0.5 text-[11px] font-semibold",
                      esCliente ? "text-crema/75" : "text-bosque",
                    )}
                  >
                    {esCliente ? "Tú" : "Asistente"}
                  </p>
                  <p className="leading-relaxed whitespace-pre-wrap wrap-anywhere">
                    {turno.texto}
                  </p>
                </div>
              </li>
            );
          })}
          {pendiente && (
            <li className="flex items-center gap-2 self-start text-xs text-muted-foreground">
              <Loader2 className="size-3.5 animate-spin text-bosque" />
              El asistente está escribiendo…
            </li>
          )}
        </ol>
      )}

      {solicitud && (
        <Alert
          role="status"
          className="border-bosque/25 bg-menta/70 text-bosque"
        >
          <CheckCircle2 className="text-bosque" />
          <AlertDescription className="text-bosque">
            {salon} recibió tu solicitud de contacto y te responderá pronto.
          </AlertDescription>
        </Alert>
      )}

      {cerrado && !solicitud && (
        <Alert role="status" className="bg-papel">
          <AlertDescription>
            Llegaste al límite de esta conversación. Puedes iniciar una nueva
            consulta si tienes más preguntas.
          </AlertDescription>
        </Alert>
      )}

      {!cerrado && (
        <>
          <Separator />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="consulta-mensaje">Tu consulta</Label>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {texto.length}/500
              </span>
            </div>
            <Textarea
              id="consulta-mensaje"
              value={texto}
              onChange={(event) => escribir(event.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  enviarConsulta();
                }
              }}
              maxLength={500}
              required
              disabled={pendiente}
              placeholder="Ej. ¿Cuánto cuesta un corte y barba? ¿Tienen disponibilidad hoy en la tarde?"
              className="min-h-28 resize-none rounded-xl bg-card"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Respuestas inmediatas con IA o derivación directa al salón.
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={pendiente || !texto.trim()}
              className="h-11 rounded-xl px-6 font-semibold shadow-xs"
            >
              {pendiente ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Consultando…
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  Enviar pregunta
                </>
              )}
            </Button>
          </div>
        </>
      )}

      {cerrado && (
        <Button
          type="button"
          variant="outline"
          className="h-10 rounded-xl bg-card"
          onClick={() => {
            guardar([]);
            escalar(false);
          }}
        >
          <RotateCcw className="size-4" />
          Iniciar nueva consulta
        </Button>
      )}

      {error && (
        <Alert variant="destructive" className="bg-red-50/80">
          <AlertCircle />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}
