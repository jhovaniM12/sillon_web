"use client";

import {
  useId,
  useState,
  useTransition,
  type ComponentProps,
  type ReactNode,
} from "react";
import { unstable_rethrow } from "next/navigation";
import { AlertCircle, CircleCheck, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export type ResultadoFormulario = { error?: string; mensaje?: string };

export function Formulario({
  accion,
  boton,
  children,
  limpiar = false,
  onExito,
  classNameBoton,
}: {
  accion: (datos: FormData) => Promise<ResultadoFormulario>;
  boton: string;
  children?: ReactNode;
  limpiar?: boolean;
  onExito?: () => void;
  classNameBoton?: string;
}) {
  const [resultado, mostrar] = useState<ResultadoFormulario>({});
  const [pendiente, iniciar] = useTransition();

  return (
    <form
      onSubmit={(evento) => {
        evento.preventDefault();
        if (pendiente) return;
        const form = evento.currentTarget;
        const datos = new FormData(form);
        mostrar({});
        iniciar(async () => {
          try {
            const respuesta = await accion(datos);
            if (!respuesta) return;
            mostrar(respuesta);
            if (respuesta.mensaje) {
              if (limpiar) form.reset();
              onExito?.();
            }
          } catch (error) {
            unstable_rethrow(error);
            mostrar({
              error:
                "No pudimos completar la solicitud. Revisa si el cambio se aplicó antes de reintentar.",
            });
          }
        });
      }}
    >
      <fieldset disabled={pendiente} className="min-w-0 space-y-4">
        {children}
        <Button
          type="submit"
          disabled={pendiente}
          className={cn("h-10 px-5", classNameBoton)}
        >
          {pendiente && <Loader2 className="size-4 animate-spin" />}
          {pendiente ? "Procesando…" : boton}
        </Button>
      </fieldset>
      {resultado.error && (
        <Alert variant="destructive" className="mt-4 bg-red-50/80">
          <AlertCircle />
          <AlertDescription>{resultado.error}</AlertDescription>
        </Alert>
      )}
      {resultado.mensaje && (
        <Alert role="status" className="mt-4 border-bosque/25 bg-menta/70">
          <CircleCheck className="text-bosque" />
          <AlertDescription className="text-bosque">
            {resultado.mensaje}
          </AlertDescription>
        </Alert>
      )}
    </form>
  );
}

export function Campo({
  etiqueta,
  className,
  id,
  ...props
}: ComponentProps<typeof Input> & { etiqueta: string }) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={fieldId}>{etiqueta}</Label>
      <Input id={fieldId} className={cn("h-10 bg-card", className)} {...props} />
    </div>
  );
}

export function CampoTexto({
  etiqueta,
  className,
  id,
  ...props
}: ComponentProps<typeof Textarea> & { etiqueta: string }) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={fieldId}>{etiqueta}</Label>
      <Textarea id={fieldId} className={className} {...props} />
    </div>
  );
}

export const estiloSelect =
  "h-10 w-full rounded-lg border border-input bg-card px-3 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";
