"use client";

import { useActionState, useState } from "react";
import { ArrowRight, CircleAlert, KeyRound, Loader2 } from "lucide-react";
import { Campo } from "@/components/formularios";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { iniciarSesion } from "./acciones";
import { Clave } from "./clave";

const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL || "jhova@example.com";
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD || "12345678";

export function Formulario() {
  const [{ error, email: emailPrevio }, accion, enviando] = useActionState(
    iniciarSesion,
    {
      error: "",
      email: "",
    },
  );
  const [email, setEmail] = useState(emailPrevio);
  const [password, setPassword] = useState("");
  const [demoListo, setDemoListo] = useState(false);

  function usarCuentaDemo() {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setDemoListo(true);
  }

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
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setDemoListo(false);
        }}
        autoComplete="username"
        required
        aria-invalid={!!error}
        readOnly={enviando}
      />
      <Clave
        error={!!error}
        enviando={enviando}
        value={password}
        onChange={(val) => {
          setPassword(val);
          setDemoListo(false);
        }}
      />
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

      <div className="rounded-xl border border-border bg-papel/75 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-bosque">
              ¿Quieres explorar la demo?
            </p>
            <p className="mt-0.5 text-[11px] text-suave">
              {demoListo
                ? "Credenciales listas. Pulsa Iniciar sesión para entrar."
                : "Rellena el acceso de prueba en un clic."}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={enviando}
            onClick={usarCuentaDemo}
            className="h-9 rounded-lg border-bosque/25 bg-white px-3 text-xs font-semibold text-bosque hover:bg-menta/50"
          >
            <KeyRound className="size-3.5 text-ocre" />
            Rellenar demo
          </Button>
        </div>
      </div>
    </form>
  );
}
