# Sillón

Configura `NEXT_PUBLIC_API_URL=http://localhost:8080` en `.env.local` antes de arrancar Next.js.
Inicia el backend Spring Boot y usa `pnpm dev` en este proyecto.

| Ruta | Función | API de Spring |
| --- | --- | --- |
| `/` | Acceso a la agenda con redirección al login si hace falta | |
| `/login` | Acceso de dueños y estilistas | `POST /api/auth/login` |
| `/agenda?fecha=AAAA-MM-DD` | Agenda del día y detalle al pulsar una cita | `GET /api/citas?fecha=AAAA-MM-DD` |
| `/agenda` | Cambio de estado en el panel de detalle | `PATCH /api/citas/{id}/estado` |
| `/agenda/salon` | Ficha del salón, catálogo y equipo para el dueño | `GET /api/salon`, `GET /api/servicios`, `GET /api/estilistas` |
| `/registro` | Alta del salón y de la cuenta del dueño | `POST /api/auth/registro` |
| `/agenda/salon` | Edición del horario, de servicios y alta de estilistas | `PUT /api/salon/configuracion`, `POST /api/servicios`, `PUT /api/servicios/{id}`, `POST /api/estilistas` |
| `/agenda/nueva` | Creación de una cita confirmada | `POST /api/citas` |
| `/agenda` | Borrador de recordatorio desde el detalle de una cita | `POST /api/citas/{id}/recordatorio` |
| `/agenda/plan` | Inicio de la suscripción en Stripe | `POST /api/pagos/suscripcion` |
| `/api/pagos/resultado` | Pantalla de retorno del checkout | `GET /api/pagos/resultado` |
| `/reservar/<slug>/consulta` | Consulta pública por chat | `POST /api/publico/salones/{slug}/chat` |
| `/agenda/solicitudes` | Bandeja de contacto y acción para marcar atendida | `GET /api/solicitudes`, `PATCH /api/solicitudes/{id}/atendida` |
| `/reservar/<slug>` | Reserva sin cuenta | `GET /api/publico/salones/{slug}`, `GET …/disponibilidad`, `POST …/reservas` |

El dueño ve el equipo mediante `GET /api/estilistas` y el salón mediante `GET /api/salon`.
El estilista ve su propia agenda y los datos públicos de su salón.
El enlace **Reserva pública** abre la página de clientes del salón de la sesión.

Para que Stripe vuelva a la pantalla de resultado del frontend, configura `URL_PUBLICA`
en el backend con el origen del frontend, por ejemplo `http://localhost:3000`.
El webhook de Stripe sigue apuntando al backend en `/api/pagos/webhook`.
Chat y recordatorios requieren que Spring tenga un proveedor de IA configurado
y que el salón tenga créditos disponibles.

Para probar una reserva usa un salón de pruebas. Ejecuta `pnpm lint` y `pnpm build` para verificar el proyecto.
