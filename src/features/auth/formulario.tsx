"use client";

import { useActionState, useState } from "react";
import {
  ArrowRight,
  CircleAlert,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { iniciarSesion } from "./acciones";

export function Formulario() {
  const [{ error, email }, accion, enviando] = useActionState(iniciarSesion, {
    error: "",
    email: "",
  });
  const [verClave, setVerClave] = useState(false);

  return (
    <Card className="w-full rounded-2xl border-border/90 bg-card shadow-xl shadow-tinta/5">
      <CardHeader className="space-y-2 pb-2">
        <Badge
          variant="outline"
          className="w-fit border-bosque/20 bg-menta/60 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-bosque uppercase"
        >
          Acceso del personal
        </Badge>
        <CardTitle className="font-marca text-3xl font-bold tracking-tight text-tinta">
          Ingresa a tu agenda
        </CardTitle>
        <CardDescription className="text-sm">
          Usa el correo y la contraseña asociados a tu salón.
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-4">
        <form action={accion} className="space-y-4">
          {error && (
            <Alert variant="destructive" className="bg-red-50/80">
              <CircleAlert />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-1.5">
            <Label htmlFor="login-email">Correo electrónico</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="login-email"
                className="h-11 rounded-xl bg-card pl-10"
                type="email"
                name="email"
                placeholder="tu@salon.com"
                defaultValue={email}
                autoComplete="username"
                required
                aria-invalid={!!error}
                readOnly={enviando}
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="login-password">Contraseña</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="login-password"
                className="h-11 rounded-xl bg-card pr-10 pl-10"
                type={verClave ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                autoComplete="current-password"
                required
                aria-invalid={!!error}
                readOnly={enviando}
              />
              <button
                type="button"
                tabIndex={-1}
                aria-label={verClave ? "Ocultar contraseña" : "Ver contraseña"}
                onClick={() => setVerClave((prev) => !prev)}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {verClave ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="mt-2 h-11 w-full rounded-xl text-[15px] font-semibold shadow-xs"
            disabled={enviando}
          >
            {enviando ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Ingresando…
              </>
            ) : (
              <>
                Iniciar sesión
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
