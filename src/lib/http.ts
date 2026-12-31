export class ErrorApi extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function consultar<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(url, { cache: "no-store", ...options });
  const body = await response.json().catch(() => null);
  if (!response.ok)
    throw new ErrorApi(
      response.status,
      body?.mensaje ||
        (response.status === 404
          ? "No encontramos el recurso solicitado."
          : "No pudimos completar la solicitud."),
    );
  if (!body) throw new Error("Respuesta inválida");
  return body;
}
