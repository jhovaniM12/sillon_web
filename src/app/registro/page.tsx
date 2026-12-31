import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Store,
  UserCheck,
} from "lucide-react";
import { MarcaSillon } from "@/components/marca";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Campo, Formulario } from "@/components/formularios";
import { registrarSalon } from "@/features/auth/registro";

export const metadata = { title: "Registrar salón | Sillón" };

export default function Registro() {
  return (
    <main className="flex min-h-dvh flex-col bg-crema lg:flex-row">
      <aside className="relative isolate flex flex-col justify-between overflow-hidden bg-tinta p-6 text-crema lg:w-[38%] lg:p-12">
        <Image
          src="/barberia.png"
          alt=""
          fill
          priority
          sizes="(max-width:1024px) 100vw, 38vw"
          className="-z-20 hidden object-cover opacity-35 lg:block"
        />
        <div className="absolute inset-0 -z-10 hidden bg-linear-to-t from-tinta via-tinta/80 to-tinta/50 lg:block" />

        <Link href="/login" className="w-fit transition-opacity hover:opacity-90">
          <MarcaSillon variante="completa" tema="oscuro" tamano="md" />
        </Link>

        <div className="my-auto hidden space-y-6 py-10 lg:block">
          <div className="h-1 w-12 rounded-full bg-ocre" />
          <h2 className="max-w-sm font-marca text-4xl leading-[1.15] font-bold tracking-tight text-white">
            Lleva tu salón a reservas en línea hoy mismo.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-crema/80">
            En menos de dos minutos tendrás tu página pública de reservas y tu
            agenda lista para recibir clientes.
          </p>

          <ul className="space-y-3 pt-2 text-sm text-crema/90">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="size-4 shrink-0 text-ocre" />
              Enlace público propio para compartir por WhatsApp o Instagram
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="size-4 shrink-0 text-ocre" />
              Catálogo de servicios, horarios y cuentas por estilista
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="size-4 shrink-0 text-ocre" />
              Empieza gratis y actualiza cuando tu equipo crezca
            </li>
          </ul>
        </div>

        <p className="hidden border-t border-white/15 pt-5 text-xs text-crema/65 lg:block">
          Sin tarjeta de crédito para comenzar
        </p>
      </aside>

      <section className="grid flex-1 place-items-center px-4 py-8 sm:px-8 lg:py-12">
        <div className="animar-entrada w-full max-w-xl space-y-5">
          <Card className="rounded-2xl border-border/90 bg-card shadow-xl shadow-tinta/5">
            <CardHeader className="space-y-2 border-b border-border/80 pb-5">
              <Badge
                variant="outline"
                className="w-fit border-bosque/20 bg-menta/60 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-bosque uppercase"
              >
                Alta de negocio
              </Badge>
              <CardTitle className="font-marca text-3xl font-bold tracking-tight text-tinta">
                Registra tu salón
              </CardTitle>
              <CardDescription className="text-sm">
                Crea el perfil de tu salón y tu cuenta de administrador.
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-2">
              <Formulario
                accion={registrarSalon}
                boton="Crear cuenta y registrar salón"
                classNameBoton="h-11 w-full rounded-xl text-[15px] font-semibold shadow-xs"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-bosque">
                    <span className="grid size-7 place-items-center rounded-lg bg-papel text-bosque">
                      <Store className="size-4" />
                    </span>
                    Datos del salón
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <Campo
                      etiqueta="Nombre del salón"
                      name="salonNombre"
                      placeholder="Ej. Barbería El Origen"
                      maxLength={100}
                      required
                    />
                    <Campo
                      etiqueta="Ciudad"
                      name="ciudad"
                      placeholder="Ej. Cali"
                      maxLength={60}
                      required
                    />
                    <Campo
                      etiqueta="Dirección"
                      name="direccion"
                      placeholder="Ej. Calle 4B # 32-69"
                      maxLength={150}
                      required
                    />
                    <Campo
                      etiqueta="Teléfono"
                      name="telefono"
                      type="tel"
                      placeholder="Ej. 300 551 5175"
                      maxLength={30}
                      required
                    />
                  </div>
                </div>

                <Separator className="my-1" />

                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-bosque">
                    <span className="grid size-7 place-items-center rounded-lg bg-papel text-bosque">
                      <UserCheck className="size-4" />
                    </span>
                    Cuenta del dueño
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <Campo
                      etiqueta="Tu nombre"
                      name="nombre"
                      placeholder="Ej. Carlos Mendoza"
                      autoComplete="name"
                      maxLength={100}
                      required
                    />
                    <Campo
                      etiqueta="Correo electrónico"
                      name="email"
                      type="email"
                      placeholder="tu@salon.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Campo
                      etiqueta="Contraseña"
                      name="password"
                      type="password"
                      placeholder="Mínimo 8 caracteres"
                      autoComplete="new-password"
                      minLength={8}
                      maxLength={72}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Usa al menos 8 caracteres para proteger el acceso a tu
                      panel.
                    </p>
                  </div>
                </div>
              </Formulario>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground">
            ¿Ya tienes una cuenta?{" "}
            <Link
              href="/login"
              className="font-semibold text-bosque underline underline-offset-4 hover:text-bosque/80"
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
