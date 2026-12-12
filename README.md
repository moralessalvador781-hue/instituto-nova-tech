# Instituto Nova Tech — despliegue propio (Render + Neon)

Reconstrucción fuera de Muse de la app `analisis-de-datos-desde-cero`, para publicarla en una URL
pública con servidor y base de datos propios.

**Estado: RECONSTRUIDA Y PROBADA (2026-12-11).** Servidor y cliente completos:
34 lecciones con video y cuestionario (texto exacto del inventario), 18 proyectos con revisión
del mentor (nota 0–100, fortalezas, mejoras, siguiente paso), mentor Salvador, sesiones semanales
de preguntas, comunidad, módulo de empleo (CV, checklist, postulaciones), garantía de reembolso,
diploma descargable en PNG, perfil y registro de estudio con racha, tour de bienvenida de 9 pasos,
venta con Stripe/SPEI (concepto «datos») y códigos de acceso, panel del creador.

## Stack (el mismo de Ejercicio y Nutrición y de Colegio Patria)

- Node 20 + TypeScript, servidor Express (`server/src/index.ts`).
- Cliente React + Vite (`client/`).
- Postgres en Neon con Drizzle ORM (`db/schema.ts`, migraciones en `db/migrations/`).
- Pagos: Stripe (enlaces que el creador pega en su panel) + transferencia SPEI a CLABE Spin con
  concepto «datos», detección automática leyendo Gmail (OAuth solo lectura, cada minuto por cron).
- Correo: Brevo (códigos de acceso de 6 dígitos). Despliegue: Render Blueprint plan Free, sin tarjeta.

## Comandos

- `npm install` — instala dependencias.
- `npm run dev` — servidor en desarrollo (puerto 3000, o `PORT`).
- `npm run build` — construye cliente y servidor.
- `npm start` — arranca el servidor compilado.
- `npm run typecheck` — solo revisión de tipos del servidor.
- `npm run db:migrate` — aplica las migraciones a Neon (conexión directa, puerto 5432).
- `npm run db:migrate:dataapi` — aplica las migraciones por Data API HTTPS (usar este en la VM,
  donde el puerto 5432 está bloqueado).
- `npm run test:e2e` — pruebas de punta a punta contra un servidor local en MemoryStore
  (requiere `PORT=3002 node server/dist/index.js` corriendo; PINs solo de prueba).

## Despliegue (Render gratis + Neon gratis)

1. Subir este repo a GitHub.
2. En Render: New → Blueprint, elegir el repo. Plan Free. El `render.yaml` ya trae el servicio
   `instituto-nova-tech` con `PUBLIC_BASE_URL=https://instituto-nova-tech.onrender.com`.
3. Crear la base Neon (proyecto nuevo o base nueva en el proyecto existente) y poner
   `DATABASE_URL` / `DATABASE_URL_UNPOOLED` en el dashboard de Render.
4. Aplicar las migraciones: `npm run db:migrate` (o `db:migrate:dataapi`).
5. Pegar los secretos en el dashboard de Render (ver `.env.example`; nunca en el repo):
   Stripe, Gmail OAuth, Brevo, `INTERNAL_ACTION_SECRET`, `CRON_SECRET` (estos dos se generan).
   Se pueden reutilizar los de Ejercicio y Nutrición (misma cuenta de Stripe).
6. UptimeRobot (gratis) pegando a `/health` cada 5 min para que el servicio no duerma y para
   correr la revisión de pagos (`POST /api/cron/sweep` con `CRON_SECRET`).
7. Verificar `/health` y el flujo registro → pago → código → lección.
8. El creador entra con su PIN (lo crea la primera vez en su panel), pega su CLABE Spin, su
   banco, su titular y sus 3 enlaces de Stripe, y solo entonces enciende el modo venta.
   **El modo venta está apagado por defecto.**

## Precios y reglas (de la app original, 2026-12-11)

- Mensualidad: $2,300 MXN/mes (código con 30 días desde la primera entrada).
- Pago único: $14,700 MXN (acceso de por vida).
- Inglés intermedio (extra): $500 MXN/mes. El inglés básico va incluido.
- Prueba gratis de 24 h desde la primera entrada con el código.
- Concepto SPEI: «datos» (fijo, sin correo ni usuario). Montos exactos: 2300 / 14700 / 500.
  Con varios pagos esperando el mismo monto, el sistema NO activa solo: lo decide el creador.
  Los montos combinados (mensual + inglés $2,800; único + inglés $15,200) tampoco se activan
  solos: los decide el creador desde su panel.
- Creador: usuario `salvador`, gratis de por vida, con PIN (hash scrypt; la primera vez lo crea).
- Diploma: exige 34 lecciones + conclusión del proyecto final + 3 proyectos revisados.
  La garantía exige los 18 proyectos revisados + postulaciones + 6 meses sin empleo desde el
  diploma. La revisión de la garantía es manual (el servidor solo guarda la solicitud).
- Proyectos: 18 (la descripción de la acción original decía «12» por error; en pantalla son 18).

## El mentor en esta reconstrucción

En la app original el mentor respondía con IA. Aquí responde de forma **determinista** desde el
contenido del curso (glosario, lecciones, proyectos) y el avance del alumno
(`server/src/mentor.ts`): plan de hoy, promedio vs mediana, JOIN, SQL, Excel, dashboards, inglés,
entrevistas (una pregunta a la vez) y revisión de la conclusión del proyecto final. La revisión de
proyectos usa la rúbrica de 4 puntos del original (pregunta clara, datos y método correctos,
hallazgo con números, conclusión con acción) y da nota 0–100 con fortalezas, mejoras y siguiente paso.
Para conectar una clave de IA, poner la variable de entorno que use el proveedor elegido y sustituir
`askMentor()` por una llamada al modelo con el mismo sistema y contexto; la interfaz no cambia.
Ninguna clave va en el código ni en el repo.

## Qué NO viaja con el código

- **Alumnos, pagos, mensajes, proyectos ni ningún dato de la app original**: no se migraron
  (la base original no se consultó; además tenía 0 alumnos y 0 pagos según el parte).
- **Secretos**: Stripe, Gmail OAuth, Brevo, `INTERNAL_ACTION_SECRET`, `CRON_SECRET`: solo por
  variables de entorno (`.env.example` trae solo los nombres).
- **CLABE, banco, titular y enlaces de Stripe**: quedan VACÍOS por defecto. El creador los pone
  en su panel. Jamás se inventó una CLABE ni se pegaron enlaces en el código.
- **PIN del creador y modo venta**: no existen hasta que el creador los crea/enciende en su panel.

## Pendientes / NO VERIFICADO (del inventario, no inventado)

1. **Valores configurados en vivo del panel del creador** (CLABE real, banco, titular, los 3 enlaces
   Stripe, PIN y si el modo venta está activado): viven en la base de la app original, que las
   reglas del artefacto prohíben consultar. En el código solo constan los valores por defecto
   (WhatsApp `9981838125`, banco «Spin») y los placeholders. La memoria del usuario registra enlaces
   Stripe creados el 2026-12-11 (mensual y pago único), pero eso NO se verificó contra el artefacto
   y por eso NO se pegaron en el código: el creador los pega en su panel.
2. **Contenido dinámico guardado** (alumnos, pagos, mensajes del mentor, respuestas de sesiones,
   comunidad, postulaciones, estadísticas): depende de la base original; no se leyó ni se migró.
3. **Render visual en pantalla**: los textos se extrajeron del código fuente del artefacto, no de
   una captura en vivo. El orden y la visibilidad reales en el navegador no se comprobaron visualmente.
4. **Reglas de la comunidad**: no existe ninguna lista de reglas en el artefacto; no se inventó ninguna.
5. **Términos completos de la garantía**: no hay un documento de términos en el artefacto (monto exacto
   a devolver con mensualidad, mínimo de postulaciones, plazo para reclamar tras los 6 meses). Solo
   los textos citados en el inventario. La acción `claimrefund` solo guarda la solicitud como pendiente.
6. **Fecha concreta de la próxima sesión de preguntas**: se calcula en vivo (próximo jueves, 19:00 CDMX).
7. **Discrepancia 18 vs 12 proyectos**: confirmada; se usó 18 (lo que muestra la pantalla).
8. **Orden del «Proyecto final»**: pertenece al Módulo 5 pero en el orden del curso aparece en último
   lugar (lección 34 de 34). El inventario trae las dos lecturas; se siguió la del orden del curso.
9. **Glosario**: el inventario no lo transcribió término por término, pero las 39 definiciones se
   recuperaron del mismo código fuente del artefacto (`content.ts` GLOSSARY + `course.ts`
   ALL_GLOSSARY) en solo lectura, sin editar nada, y van completas en `client/src/content.ts`.
10. **QR de inscripción**: el artefacto apunta el QR al enlace de WhatsApp; esta reconstrucción
    muestra ese mismo enlace con botón (no se genera imagen QR en el cliente).
