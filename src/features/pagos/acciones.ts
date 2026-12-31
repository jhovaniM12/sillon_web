"use server";

import { redirect } from "next/navigation";
import { leerDueno } from "@/features/auth/sesion";
import { errorOperacion } from "@/lib/formulario";
import { spring } from "@/lib/spring";

export async function comprarSuscripcion() {
  const { token } = await leerDueno();
  let checkout: URL;
  try {
    const pago = await spring<{ urlPago: string }>("pagos/suscripcion", token, {
      method: "POST",
    });
    checkout = new URL(pago.urlPago);
    if (
      checkout.protocol !== "https:" ||
      checkout.hostname !== "checkout.stripe.com" ||
      checkout.username ||
      checkout.password ||
      checkout.port
    ) {
      return {
        error: "El servidor devolvió una dirección de pago inesperada.",
      };
    }
  } catch (error) {
    return errorOperacion(error, "No pudimos iniciar el pago.");
  }
  redirect(checkout.href);
}
