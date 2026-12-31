import { Campo, Formulario } from "@/components/formularios";
import { Clave } from "@/features/auth/clave";
import { MarcoAcceso } from "@/features/auth/marco";
import { registrarSalon } from "@/features/auth/registro";

export const metadata = { title: "Registrar salón | Sillón" };

const campo = "h-12 rounded-[10px] bg-white shadow-none";
const titulo = "mb-4 w-full border-b border-border pb-2 text-base font-semibold text-bosque";

export default function Registro() {
  return (
    <MarcoAcceso vista="registro">
      <Formulario
        accion={registrarSalon}
        boton="Crear cuenta y registrar salón"
        classNameBoton="mt-1 h-12 w-full rounded-[10px] px-2 text-[15px] font-semibold"
      >
        <fieldset className="min-w-0 pb-2">
          <legend className={titulo}>Datos del salón</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo
              etiqueta="Nombre del salón"
              name="salonNombre"
              className={campo}
              placeholder="Barbería El Origen"
              autoComplete="organization"
              maxLength={100}
              required
            />
            <Campo
              etiqueta="Teléfono del salón"
              name="telefono"
              className={campo}
              type="tel"
              placeholder="300 551 5175"
              autoComplete="tel"
              maxLength={30}
              required
            />
            <Campo
              etiqueta="Dirección"
              name="direccion"
              className={campo}
              placeholder="Calle 4B # 32-69"
              autoComplete="street-address"
              maxLength={150}
              required
            />
            <Campo
              etiqueta="Ciudad"
              name="ciudad"
              className={campo}
              placeholder="Cali"
              autoComplete="address-level2"
              maxLength={60}
              required
            />
          </div>
        </fieldset>
        <fieldset className="min-w-0 space-y-4">
          <legend className={titulo}>Cuenta del dueño</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo
              etiqueta="Tu nombre"
              name="nombre"
              className={campo}
              placeholder="Carlos Mendoza"
              autoComplete="name"
              maxLength={100}
              required
            />
            <Campo
              etiqueta="Correo electrónico"
              name="email"
              className={campo}
              type="email"
              placeholder="tu@salon.com"
              autoComplete="email"
              required
            />
          </div>
          <Clave nueva />
        </fieldset>
      </Formulario>
    </MarcoAcceso>
  );
}
