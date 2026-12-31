import { Formulario } from "@/features/auth/formulario";
import { MarcoAcceso } from "@/features/auth/marco";

export const metadata = { title: "Iniciar sesión | Sillón" };

export default function Login() {
  return (
    <MarcoAcceso vista="login">
      <Formulario />
    </MarcoAcceso>
  );
}
