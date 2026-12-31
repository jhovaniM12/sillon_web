"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  nueva?: boolean;
  error?: boolean;
  enviando?: boolean;
  value?: string;
  onChange?: (value: string) => void;
};

export function Clave({ nueva, error, enviando, value, onChange }: Props) {
  const [visible, mostrar] = useState(false);
  const id = nueva ? "registro-password" : "login-password";

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>Contraseña</Label>
      <div className="relative">
        <Input
          id={id}
          className="h-12 rounded-[10px] bg-white pr-12 shadow-none"
          type={visible ? "text" : "password"}
          name="password"
          placeholder={nueva ? "Mínimo 8 caracteres" : "Ingresa tu contraseña"}
          autoComplete={nueva ? "new-password" : "current-password"}
          minLength={nueva ? 8 : undefined}
          maxLength={nueva ? 72 : undefined}
          required
          aria-invalid={error}
          aria-describedby={nueva ? "requisitos-clave" : undefined}
          readOnly={enviando}
          {...(onChange
            ? {
                value: value ?? "",
                onChange: (e) => onChange(e.target.value),
              }
            : {})}
        />
        <button
          type="button"
          aria-label={visible ? "Ocultar contraseña" : "Ver contraseña"}
          aria-controls={id}
          onClick={() => mostrar(!visible)}
          className="absolute top-1/2 right-0.5 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-suave hover:bg-papel hover:text-bosque"
        >
          {visible ? (
            <EyeOff className="size-[18px]" />
          ) : (
            <Eye className="size-[18px]" />
          )}
        </button>
      </div>
      {nueva && (
        <p id="requisitos-clave" className="text-xs text-suave">
          Usa entre 8 y 72 caracteres.
        </p>
      )}
    </div>
  );
}
