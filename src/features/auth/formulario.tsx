"use client";

import { useActionState } from "react";
import { ArrowRight, CircleAlert, Loader2 } from "lucide-react";
import { Campo } from "@/components/formularios";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { iniciarSesion } from "./acciones";
import { Clave } from "./clave";

export function Formulario() {
  const [{ error, email }, accion, enviando] = useActionState(iniciarSesion, {
    error: "",
    email: "",
  });

  return (
    <form action={accion} className="space-y-5">
      {error && (
        <Alert variant="destructive" className="bg-red-50/80">
          <CircleAlert />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <Campo
        etiqueta="Correo electrónico"
        id="login-email"
        className="h-12 rounded-[10px] bg-white shadow-none"
        type="email"
        name="email"
        placeholder="tu@salon.com"
        defaultValue={email}
        autoComplete="username"
        required
        aria-invalid={!!error}
        readOnly={enviando}
      />
      <Clave error={!!error} enviando={enviando} />
      <Button
        type="submit"
        size="lg"
        className="mt-1 h-12 w-full rounded-[10px] text-[15px] font-semibold"
        disabled={enviando}
      >
        {enviando ? (
          <>
            Ingresando…
            <Loader2 className="size-4 motion-safe:animate-spin" />
          </>
        ) : (
          <>
            Iniciar sesión
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}
