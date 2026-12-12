# Inventario detallado de contenido — Instituto Nova Tech

**Artefacto:** `analisis-de-datos-desde-cero` (Instituto Nova Tech — «De Excel a analista de datos»)
**Fecha de inspección:** 2026-12-11
**Método:** `artifact.inspect` no está disponible para los subagentes (la herramienta devuelve «Unknown tool»), por lo que la inspección se hizo por lectura directa, sin modificar nada, de los archivos fuente del artefacto en `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/` y `server/src/actions.ts`. Los datos guardados en la base de datos de la app (`app.db`) NO se consultaron (las reglas del artefacto lo prohíben). Los textos aquí son los literales del código fuente, que es lo que la pantalla muestra; no hubo verificación visual en vivo de la interfaz renderizada.

## Resumen

- **Lecciones:** 34 (todas con título, minutos de lectura, objetivo, texto completo, video de YouTube incrustado y cuestionario de 3 preguntas) — M1: 4, M2: 3, M3: 2, M4: 2, M5: 5, M6: 6, M7: 6, M8: 6
- **Videos de YouTube:** 34 (un ID exacto por lección; se reproducen dentro de la plataforma con `youtube-nocookie.com/embed/<id>`; nunca se descargan)
- **Proyectos:** 18 (todos transcritos íntegros). **Discrepancia verificada:** la descripción de la acción del servidor `reviewProject` dice «uno de los 12 proyectos», pero ninguna pantalla dice 12; todos los textos usan 18. El diploma exige solo 3 proyectos revisados; la garantía exige los 18.
- **Pasos del recorrido de bienvenida:** 9 (transcritos íntegros)
- **Precios:** $2,300 MXN/mes o $14,700 MXN pago único de por vida; inglés intermedio extra $500 MXN/mes
- **Garantía de reembolso:** «Si terminas el curso, te postulas y no consigues trabajo en 6 meses, te devolvemos el dinero.»
- **Pago:** tarjeta por Stripe (3 enlaces: mensual, único, inglés) o transferencia SPEI a CLABE Spin con concepto «datos» (fijo en el código), detección en Gmail en ~1 min, código por correo, prueba gratis 24 h, QR a WhatsApp 998 183 8125
- **Voz al mentor:** mensajes y revisiones del mentor se escuchan en español (es-MX, masculina), con Escuchar/Pausar/Detener
- **Sesiones semanales de preguntas:** próximo jueves 19:00 CDMX, 7 temas
- **Módulo de empleo:** lista de 8 pasos, generador de CV, registro de postulaciones, entrevistas simuladas
- **Glosario:** 39 definiciones (no transcritas una por una en este inventario)
- **Preguntas frecuentes en la página de venta:** no hay ninguna (verificado)
- **No verificado:** valores configurados en vivo (CLABE real, enlaces Stripe, PIN, modo venta) — viven en `app.db`; render visual en vivo; respuestas reales del mentor (se generan con IA); fecha concreta de la próxima sesión; reglas de la comunidad (no existe ninguna lista en el artefacto); términos completos de la garantía (monto con mensualidad, mínimo de postulaciones, plazo para reclamar).

## Partes del inventario

1. `inventory-parts/01-venta-y-estructura.md` — página de venta, estructura del curso, tour de 9 pasos, panel del creador.
2. `inventory-parts/02-lecciones-modulos-1-4.md` — lecciones 1–11 con texto completo y cuestionarios.
3. `inventory-parts/03-lecciones-modulos-5-8.md` — lecciones 12–34 con texto completo y cuestionarios.
4. `inventory-parts/04-proyectos-empleo-comunidad.md` — 18 proyectos, mentor, sesiones, comunidad, empleo, garantía, diploma, perfil.

---

# Inventario — Instituto Nova Tech · artefacto `analisis-de-datos-desde-cero`

> Fecha de inspección: 2026-12-11. Método: `artifact.inspect` NO está disponible para este subagente (la herramienta devolvió «Unknown tool `artifact.inspect`», no reintentable); se inspeccionó en su lugar el código fuente del artefacto en `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/` (archivos `App.tsx`, `extras.tsx`, `tour.tsx`, `course.ts`, `content.ts`, `english.ts`, `projects.ts`, `brand.tsx`) y `server/src/actions.ts`. NO se editó nada del artefacto. Los valores guardados en la base de datos de la app (`app.db`) NO se consultaron (las reglas del artefacto lo prohíben) y por eso los valores configurados en vivo (CLABE, enlaces Stripe, PIN, modo venta) quedan como NO VERIFICADO. Los textos aquí son los literales del código fuente, que es lo que la pantalla muestra.

> Diseño: escudo azul marino (`#0b1f3a`) y dorado (`#c9a86a` / `#a8842c`), tipografía Georgia/serif para títulos. `space.json`: nombre «Instituto Nova Tech», descripción: «Instituto Nova Tech — De Excel a analista de datos: curso completo en español para empleados de oficina en México, con mentor Salvador que revisa 18 proyectos, sesiones de preguntas, comunidad, videos, inglés básico incluido, diploma, garantía de reembolso y página de venta con QR ($2,300 MXN/mes o $14,700 pago único de por vida; inglés intermedio extra $500/mes).»

---

## 1. PÁGINA DE VENTA COMPLETA (`SalesPage`, en `extras.tsx`)

### 1.1 Encabezado de venta (sección azul marino, borde dorado superior)

Masthead (escudo + texto):

- «INSTITUTO NOVA TECH» (con «Nova Tech» en dorado)
- «Formación profesional en análisis de datos»

Etiqueta superior:

- «Garantía institucional de reembolso»

Titular principal (gancho de garantía):

- «Si terminas el curso, te postulas y no consigues trabajo en 6 meses, te devolvemos el dinero.»

Párrafo bajo el titular:

- «Así de simple: terminas todas las lecciones y los 18 proyectos revisados por tu mentor Salvador, registras tus postulaciones en el módulo de empleo y, si en 6 meses desde tu diploma no consigues trabajo de analista o un puesto mejor, te devolvemos lo que pagaste. Tú pones el esfuerzo; nosotros ponemos el mentor, las sesiones, la comunidad y la garantía.»

Botón (si está disponible el recorrido):

- «Ver recorrido de bienvenida: el curso paso a paso»

### 1.2 Titular y subtítulo del curso

Etiqueta:

- «Programa de Análisis de Datos · México»

Titular (H1):

- «De Excel a analista de datos»

Subtítulo:

- «Ya trabajas con Excel en administración, ventas, contabilidad o atención al cliente. Este curso te lleva al siguiente puesto —o a cambiar a analista de datos— sin dejar tu empleo, en español y a tu ritmo, con un mentor que revisa tu trabajo.»

Dos tarjetas de datos:

- «+2,000» / «vacantes de analista de datos en México»
- «$15,000–$25,000» / «MXN al mes, sueldo junior local»

Párrafo de honestidad:

- «Sin promesas falsas: los puestos remotos en dólares piden inglés fluido. Por eso el curso incluye inglés básico para analistas y apunta primero al mercado de México, donde tu experiencia de oficina ya vale.»

### 1.3 Contenido del programa (lista con ✓)

Título de sección:

- «Contenido del programa»

Ítems exactos (11):

1. «8 módulos y 34 lecciones: fundamentos, Excel, SQL, Python, Power BI, Tableau, IA, nivel profesional e inglés básico incluido»
2. «34 clases en video en español: una clase por cada lección, sin excepción»
3. «18 proyectos reales revisados por tu mentor, con nota y siguiente paso»
4. «Mentor personal Salvador: resuelve tus dudas, revisa tus proyectos con retroalimentación y te prepara para entrevistas»
5. «Sesiones semanales de preguntas con tu mentor y comunidad de alumnos»
6. «Módulo de empleo completo: CV, LinkedIn, portafolio y entrevistas simuladas»
7. «Garantía de reembolso: termina el curso y los proyectos, postúlate y si en 6 meses no consigues trabajo, te devolvemos tu dinero»
8. «Diploma descargable al terminar, con tu avance real»
9. «Plan de empleo en México: portafolio, CV en un clic y lista de pasos»
10. «Práctica interactiva: ventas, SQL en pantalla y reto de fórmulas»
11. «Prueba gratis de 24 horas al entrar con tu código»

Caja ámbar (extra opcional):

- «Extra opcional: inglés intermedio para analistas —presentar dashboards, reuniones, entrevista completa y negociación— por $500 MXN al mes adicionales, por Stripe o transferencia. El básico ya va incluido en tu precio.»

### 1.4 Opciones de inscripción (3 tarjetas de plan + complemento)

Título de sección:

- «Opciones de inscripción»

Tarjeta 1 — Mensualidad:

- Título: «Mensualidad»
- Precio: «$2,300 MXN/mes»
- Detalle: «Suscripción con tarjeta por Stripe, renovable y cancelable cuando quieras, o transferencia mensual. Acceso completo mientras tu pago esté activo.»

Tarjeta 2 — Pago único:

- Título: «Pago único · de por vida»
- Precio: «$14,700 MXN»
- Detalle: «Un solo pago y el curso es tuyo de por vida, sin mensualidades. Equivale a unas 6 mensualidades.»

Tarjeta 3 — Solo inglés intermedio:

- Título: «Solo inglés intermedio (extra)»
- Precio: «$500 MXN/mes»
- Detalle: «Para alumnos que ya tienen el curso y quieren sumar el módulo de inglés intermedio.»

Complemento (checkbox, solo si el plan no es «ingles»):

- «Agregar inglés intermedio: +$500 MXN al mes»
- «Se suma a tu primer pago y se renueva cada mes mientras lo quieras. El inglés básico ya está incluido sin costo.»

Comparación mensual vs pago único: NO hay tabla comparativa como tal; la comparación está solo en los textos de las tarjetas: la mensualidad es «renovable y cancelable cuando quieras» y el pago único es «de por vida, sin mensualidades. Equivale a unas 6 mensualidades.»

### 1.5 Proceso de inscripción

Título de sección:

- «Proceso de inscripción»

Pasos exactos (lista numerada):

1. «Pon tu correo y elige cómo pagar.»
2. «Paga con tarjeta por Stripe o por transferencia a la CLABE Spin poniendo «datos» en el concepto. Sin folios ni referencias.»
3. «El servidor detecta tu pago en alrededor de 1 minuto y te manda tu código a ese correo. Con el código entras y empieza tu prueba gratis de 24 horas; después sigues con tu pago activo.»

#### Paso 1 del formulario

- Etiqueta: «Tu nombre» · placeholder: «Tu nombre»
- Etiqueta: «Tu correo (ahí llega tu código)» · placeholder: «tucorreo@ejemplo.com»
- «¿Cómo pagas?»
- Botones: «Tarjeta» / «Transferencia»
- Botón principal: «Continuar a pagar $X MXN» (el monto cambia según plan + complemento; ej. mensual $2,300; mensual + inglés $2,800; único $14,700; único + inglés $15,200; solo inglés $500)

#### Paso 2 del formulario (tras registrarse)

- «Registro listo para {correo}. Ahora paga $X MXN y tu código llegará a ese correo en alrededor de 1 minuto tras detectarse el pago.»
- Tarjeta: botón «Pagar con tarjeta por Stripe» (abre el enlace Stripe configurado en nueva pestaña).
- Si NO hay enlace Stripe configurado: «El enlace de tarjeta se está activando. Pídelo por WhatsApp al {whatsapp} o paga por transferencia.»
- Transferencia (si hay CLABE configurada): «Transferencia a la CLABE {banco} · Titular: {titular}» + la CLABE en grande + «Monto exacto: $X MXN · Concepto: datos» + botón «Copiar CLABE» (cambia a «CLABE copiada»).
- Si NO hay CLABE configurada: «La CLABE se está activando. Pídela por WhatsApp al {whatsapp}.»
- Botón: «Ya pagué, consultar mi activación»
- Mensajes de consulta de estado (exactos):
  - Aprobado: «Tu pago ya fue confirmado. Tu código va en camino a tu correo: revísalo y escríbelo abajo para entrar.»
  - Pendiente: «Todavía no detectamos tu pago. Si ya pagaste, espera alrededor de 1 minuto y vuelve a consultar. En transferencia, confirma que el concepto diga «datos».»
  - Rechazado: «Tu pago no se pudo confirmar. Escríbenos por WhatsApp y lo revisamos.»
  - Sin registro: «No encontramos un registro con ese correo. Primero pon tu correo en el paso 1.»
  - Error: «No se pudo consultar. Inténtalo otra vez.»
- «¿Dudas con tu pago? WhatsApp {whatsapp}» (enlace a `https://wa.me/52{whatsapp}`)

### 1.6 Textos de WhatsApp

- Número usado en toda la página: `9981838125` (valor por defecto en el código; el panel del creador lo puede cambiar; el valor guardado en vivo es NO VERIFICADO).
- Enlace de dudas de pago (mensaje prellenado): «Hola Instituto Nova Tech, tengo una duda sobre el curso De Excel a analista de datos.»
- Enlace del QR (mensaje prellenado): «Hola Instituto Nova Tech, quiero inscribirme al curso De Excel a analista de datos.»

### 1.7 Acceso de alumnos

Título de sección:

- «Acceso de alumnos»

Texto:

- «Escríbelo y entras al curso completo. Al entrar empieza tu prueba gratis de 24 horas. El creador entra con su PIN de salvador.»

- Etiqueta: «Código de acceso» · placeholder: «XXXX-XXXX» · botón: «Entrar»
- Código inválido / no activo: «Ese código no es válido o todavía no se activa. Revisa tu correo o escríbenos por WhatsApp.»
- Mensualidad vencida: «Tu mensualidad venció. Renueva tu pago y tu acceso sigue con el mismo código.»
- Error de verificación: «No se pudo verificar el código. Inténtalo otra vez.»

### 1.8 Inscripción mediante código QR

Título de sección:

- «Inscripción mediante código QR»

Texto:

- «Apunta la cámara de tu teléfono al código QR del Instituto Nova Tech y te lleva directo a inscribirte por WhatsApp. También puedes inscribirte en esta misma página, en el paso 1 de arriba.»

- El QR apunta a `https://wa.me/529981838125?text=Hola%20Instituto%20Nova%20Tech%2C%20quiero%20inscribirme%20al%20curso%20De%20Excel%20a%20analista%20de%20datos.` (con el WhatsApp configurado).
- Título del QR: «Código QR para inscribirse al Instituto Nova Tech»
- Bajo el QR: «Instituto Nova Tech» (con «Nova Tech» en dorado)
- «De Excel a analista de datos · WhatsApp {whatsapp}»

### 1.9 Plan de estudios en la página de venta

Título de sección:

- «Plan de estudios»

Muestra los 8 módulos con sus lecciones (título + «· con video» cuando la lección tiene video). Mismo contenido que la sección 2 de este inventario.

Nota final de la página de venta:

- «El diploma es interno del curso, no una certificación oficial de Microsoft ni de Tableau. Lo que sí garantizamos es el reembolso: mentor, proyectos revisados, portafolio y plan para competir por las vacantes de México, y tu dinero de vuelta si terminas todo, te postulas y en 6 meses desde tu diploma no consigues empleo. La mensualidad se puede cancelar cuando quieras; el pago único es acceso de por vida.»

### 1.10 Pie de página (InstituteFooter)

- «Instituto Nova Tech»
- «Programa de Análisis de Datos · De Excel a analista de datos»
- «Mentoría personal, proyectos revisados, sesiones de preguntas, comunidad de alumnos y módulo de empleo. El diploma es interno del programa y acredita la terminación del curso; no es una certificación oficial de Microsoft ni de Tableau.»

### 1.11 Preguntas frecuentes

- NO HAY sección de preguntas frecuentes en la página de venta ni en el artefacto. Búsqueda en todo el código fuente: sin resultados para «pregunta frecuente» ni «FAQ». (La única coincidencia es el encabezado de una lección de inglés: «Preguntas técnicas frecuentes», dentro de la lección «Entrevista completa en inglés».)

### 1.12 Otros textos de la página de venta

- Botón de vista previa (solo creador): «← Volver a mi curso (vista previa de venta)»
- Texto mientras verifica código al entrar: «Verificando tu código…»
- Texto de carga del avance: «Cargando tu avance…»
- Error de carga: «No se pudo cargar tu avance guardado.» / «Intentar otra vez»

---

## 2. VISTA GENERAL DEL CURSO (pestaña «Programa» / Ruta)

### 2.1 Encabezado del programa

- Etiqueta: «Programa de Análisis de Datos»
- Título (H1): «De Excel a analista de datos»
- Descripción: «Plan de estudios de 8 módulos y 34 lecciones, cada una con su clase en video en español, mentoría personal con revisión de proyectos e inglés básico incluido. Formación en línea, sin dejar su empleo.»
- Botón: «Ver recorrido de bienvenida»
- Avance: «Avance del programa: {n} de 34 lecciones terminadas» (porcentaje grande)
- Botón de inicio: «Comenzar la primera lección» (o «Seguir: {título de la siguiente lección}»)
- Al completar: «Programa completado. Su diploma y el módulo de empleo están en la sección Empleo.»
- Botón de reinicio: «Empezar la ruta de nuevo» → confirmación: «¿Borrar todo tu avance y tu conclusión?» / «Sí, borrar» / «No, conservar»
- Cada módulo muestra: «{n} lecciones · con video»

### 2.2 Tarjeta de mentoría (en el programa)

- Título: «Mentoría académica · Salvador»
- Mensajes según estado (exactos):
  - Ruta terminada: «Ruta terminada. Ahora toca portafolio y empleo: en Trabajo tiene su diploma y la lista completa.»
  - Meta de hoy cumplida: «Meta de hoy cumplida: {minutos} minutos. Si quiere, un paso más y cerramos el día como se debe.»
  - Con siguiente lección: «Hoy toca «{título}». Con {meta} minutos avanza sin dejar su trabajo. Yo reviso lo que produzca.»
  - Sin avance: «Empecemos por el paso 1. Yo le acompaño y reviso cada proyecto.»
- «Hoy lleva {minutos} de {meta} minutos. Registre su estudio:» — botones «+15 min», «+30 min», «+60 min» y «Consultar a mi mentor»
- Racha: «Constancia: {n} día(s)»

### 2.3 Duración estimada del programa

- Título: «Duración estimada del programa»
- Texto base: «El programa completo suma ≈6.3 horas de lectura y práctica, más la clase en video en español de cada una de las 34 lecciones, que puede verse por partes. Las bases —fundamentos y Excel, módulos 1 y 2— son ≈1.0 horas de lectura y ya le permiten analizar ventas, gastos o cualquier tabla suya.» (Los valores de horas se calculan del total de minutos de lectura: 376 min en total; módulos 1 y 2: 61 min.)
- «¿Cuánto tiempo puede dedicar al día? (5 días por semana)» — botones «15 min», «30 min», «60 min»
- Resultado (con 30 min/día, valor por defecto): «Con 30 minutos al día termina el programa en unas 3 semanas de lectura y práctica, además de las clases en video, que puede ver por partes. Y con honestidad: terminar el programa no es lo mismo que dominarlo. Para nivel de trabajo sume 2 o 3 proyectos propios (unas 30 a 60 horas más de práctica); a este ritmo eso da en total unos 2 a 3 meses además de las clases en video. Como referencia, las rutas completas del área se planean hasta en 12 meses a ritmo tranquilo (ruta de analista de datos de DataCamp).» (Enlace: https://www.datacamp.com/es/blog/data-analyst-roadmap)

### 2.4 Los 8 módulos (34 lecciones en total — VERIFICADO)

Conteo por módulo (contado del código fuente `course.ts` + `english.ts`):

| Módulo | Lecciones |
|---|---|
| Módulo 1 · Fundamentos | 4 |
| Módulo 2 · Excel y hojas de cálculo | 3 |
| Módulo 3 · SQL | 2 |
| Módulo 4 · Python | 2 |
| Módulo 5 · Dashboards, IA y proyecto | 5 |
| Módulo 6 · Nivel profesional | 6 |
| Módulo 7 · Inglés básico para analistas (incluido) | 6 |
| Módulo 8 · Inglés intermedio (extra $500/mes) | 6 |
| **Total** | **34** |

#### Módulo 1 · Fundamentos (4 lecciones)

1. «¿Qué es un dato?» — 6 min de lectura — Objetivo: «Entender qué es un dato y cómo se ordena en una tabla.»
2. «Promedio, mediana y moda» — 8 min — Objetivo: «Resumir muchos números en uno solo, sin engañarte.»
3. «Gráficas que se entienden» — 7 min — Objetivo: «Elegir la gráfica correcta para cada pregunta.»
4. «Estadística aplicada: dispersión y correlación» — 10 min — Objetivo: «Saber qué tan parejos son tus números y si dos cosas se mueven juntas.»

#### Módulo 2 · Excel y hojas de cálculo (3 lecciones)

5. «Hojas de cálculo: tus primeras fórmulas» — 10 min — Objetivo: «Usar Excel o Google Sheets para sumar, promediar y contar sin hacerlo a mano.»
6. «Tablas dinámicas y BUSCARV» — 12 min — Objetivo: «Resumir miles de filas en segundos y cruzar datos de dos tablas.»
7. «Limpiar datos: el trabajo invisible» — 8 min — Objetivo: «Detectar y arreglar los errores típicos antes de calcular nada.»

#### Módulo 3 · SQL (2 lecciones)

8. «SQL: preguntarle a una base de datos» — 10 min — Objetivo: «Escribir tu primera consulta: pedir, filtrar y ordenar datos con palabras.»
9. «SQL nivel 2: unir tablas con JOIN» — 12 min — Objetivo: «Cruzar ventas con clientes y productos, como se hace en el trabajo real.»

#### Módulo 4 · Python (2 lecciones)

10. «Python y pandas: el siguiente nivel» — 10 min — Objetivo: «Saber qué es Python, qué hace pandas y leer tus primeras líneas sin miedo.»
11. «Primer vistazo a la predicción (machine learning)» — 10 min — Objetivo: «Entender qué es un modelo predictivo sin humo: datos pasados para estimar el futuro.»

#### Módulo 5 · Dashboards, IA y proyecto (5 lecciones)

12. «Power BI: tu primer dashboard» — 12 min — Objetivo: «Convertir tablas en un tablero visual que se actualiza solo.»
13. «Tableau: el otro dashboard que piden las empresas» — 12 min — Objetivo: «Saber qué es Tableau, en qué se diferencia de Power BI y armar tu primera vista.»
14. «IA para analizar: tu tutor, no tu muleta» — 10 min — Objetivo: «Usar la IA para aprender y trabajar más rápido, verificando siempre lo que te da.»
15. «Tu portafolio: mostrar lo que sabes» — 8 min — Objetivo: «Convertir lo aprendido en proyectos que puedas enseñar para conseguir trabajo o clientes.»
16. «Proyecto final: tu primer análisis completo» — 15 min — Objetivo: «Juntar todo: pregunta, limpieza, cálculo, gráfica y conclusión.»

#### Módulo 6 · Nivel profesional (6 lecciones)

17. «¿Es real o fue suerte? Muestra e intervalo» — 12 min — Objetivo: «Saber cuándo un resultado se puede creer y cuándo es solo ruido.»
18. «SQL nivel 3: funciones ventana» — 14 min — Objetivo: «Calcular rankings y acumulados sin perder el detalle de cada fila.»
19. «pandas nivel 2: limpiar y unir tablas en código» — 14 min — Objetivo: «Repetir en Python la limpieza y los cruces que ya haces en Excel y SQL.»
20. «Pruebas A/B: decidir con evidencia» — 12 min — Objetivo: «Probar dos versiones y saber si la ganadora ganó de verdad.»
21. «Contar datos: que te entiendan y te hagan caso» — 10 min — Objetivo: «Presentar un análisis en 2 minutos sin perder a nadie.»
22. «Automatizar reportes: trabajar una vez, cobrar siempre» — 12 min — Objetivo: «Que el reporte del lunes se haga solo y tú solo lo revises.»

#### Módulo 7 · Inglés básico para analistas (incluido) (6 lecciones)

23. «Inglés de Excel: las palabras de tu pantalla» — 10 min — Objetivo: «Entender los menús y fórmulas de Excel en inglés sin traductor.»
24. «Inglés de SQL: ya lo hablas sin saber» — 10 min — Objetivo: «Leer consultas y errores de SQL entendiendo cada palabra.»
25. «Inglés de Python y pandas» — 10 min — Objetivo: «Entender el código que lees y los errores que te salen.»
26. «Leer una vacante en inglés sin miedo» — 10 min — Objetivo: «Entender qué pide una vacante de analista y si te conviene postularte.»
27. «Tu entrevista en inglés: lo básico que sí te preguntan» — 12 min — Objetivo: «Responder en inglés las 5 preguntas más comunes de una entrevista de analista.»
28. «Inglés de oficina: correos y juntas sin sufrir» — 10 min — Objetivo: «Escribir correos cortos y sobrevivir una junta en inglés.»

#### Módulo 8 · Inglés intermedio (extra $500/mes) (6 lecciones)

29. «Presentar tu dashboard en inglés» — 14 min — Objetivo: «Explicar hallazgos y recomendaciones en inglés con estructura profesional.»
30. «Reuniones en inglés: opinar y negociar» — 14 min — Objetivo: «Dar tu opinión, pedir aclaraciones y cerrar acuerdos en una junta.»
31. «Entrevista completa en inglés» — 16 min — Objetivo: «Sostener una entrevista de analista en inglés de principio a fin.»
32. «Correos profesionales en inglés» — 12 min — Objetivo: «Escribir correos claros de reporte, seguimiento y negociación.»
33. «Negociar sueldo y condiciones en inglés» — 12 min — Objetivo: «Hablar de dinero en inglés con calma y con datos.»
34. «Trabajo remoto en inglés: el siguiente nivel» — 12 min — Objetivo: «Entender qué piden los puestos remotos y cómo prepararte sin promesas falsas.»

Nota de orden: el orden en pantalla es el de la lista anterior (1–34). El «Proyecto final» es la lección 16 en orden de ruta dentro del módulo 5, pero aparece al final de la lista de lecciones del curso en el código (posición 34 del orden interno); en pantalla el orden mostrado es por el arreglo `ORDER` de `course.ts`, que es el de esta lista.

### 2.5 Textos de la vista de lección

- Encabezado: «{módulo} · Lección {n} de 34 · {min} min de lectura + video ≈{min} min» (o «+ video» si el video no tiene duración registrada)
- «Objetivo de la lección: {objetivo}»
- Sección de video: título «Clase en video» — «Clase en español de esta lección, sin salir del aula virtual. Puede verla completa o por partes.»
- Evaluación: título «Evaluación de la lección» — «Seleccione una respuesta; la corrección es inmediata.»
- Al responder: «Correcto. {explicación}» / «Casi. {explicación}»
- Al completar el cuestionario: «Sacaste {n} de 3 ({n}%)»
- Botón: «Marcar lección como terminada» (antes de responder todo: «Responda las 3 preguntas para terminar»)
- Lección terminada: «Lección terminada» / «Continuar a la siguiente lección» / «Marcar como pendiente»
- Proyecto final: título «Conclusión del proyecto» — «Después de jugar con los números en «Practicar», escribe aquí qué encontraste y qué recomiendas. Se guarda para que la releas cuando quieras.» — Etiqueta: «Mi conclusión del proyecto» — Placeholder: «Ejemplo: El sábado es el día que más vende, casi el doble del promedio. Conviene tener más producto listo ese día.» — Botón: «Guardar mi conclusión» — Confirmación: «Conclusión guardada.»

### 2.6 Pestaña «Videos» (Clases en video)

- Título: «Clases en video»
- Texto: «34 clases en video en español: una por cada lección del programa, en el orden del plan de estudios. Todas se reproducen dentro de la plataforma, sin salir a ninguna página externa.»
- Cada video muestra su módulo y el título de la lección como enlace.
- El reproductor es un iframe de YouTube recortado 72 px arriba y abajo (sin título, sin «Ver en YouTube», sin pantalla completa de YouTube ni picture-in-picture); controles propios debajo: pausa, avance, velocidad, silencio, detener. Al terminar, capa con «Ver de nuevo».

### 2.7 Otras secciones del aula (textos de encabezado)

- Navegación inferior (6 pestañas): «Programa», «Mentor», «Empleo», «Videos», «Práctica», «Glosario»
- «Mentoría académica» (pestaña Mentor): «Su mentor personal, Salvador, del Instituto Nova Tech, resuelve sus dudas, revisa sus proyectos con retroalimentación formal y lo prepara para entrevistas. Conoce su avance y le exige como corresponde: no hace el trabajo por usted, lo guía y le pregunta. Cada mensaje y revisión de su mentor se puede escuchar en voz alta en español, con reproducir, pausar y detener.»
- Expediente del alumno: «Tu nombre (para tu diploma)» (placeholder «Ejemplo: Salvador Morales»), «Tu meta» (opciones: «Elige tu meta…», «Subir de puesto en mi trabajo actual», «Cambiar a analista de datos», «Analizar los datos de mi negocio», «Trabajar como freelance», «Aprender por gusto»), «Minutos de estudio al día» (15/30/45/60), botón «Guardar mi ficha», confirmación: «Ficha guardada. Tu mentor ya trabaja con tu meta y tu ritmo.»
- Saludo del mentor (chat vacío): «Soy Salvador, su mentor en este curso. Dígame en qué paso va o qué no le quedó claro, y lo trabajamos. También puedo darle su plan de hoy o practicar una entrevista.»
- Preguntas rápidas: «¿Qué me toca estudiar hoy? Dame el plan con minutos.», «Explícame la diferencia entre promedio y mediana con un ejemplo de oficina.», «Revisa mi conclusión del proyecto final y dime cómo mejorarla.», «Practiquemos una entrevista para analista de datos. Hazme la primera pregunta.», «No entiendo el JOIN. Explícamelo paso a paso y hazme una pregunta.»
- «Tu mentor está pensando…»
- Sesiones de preguntas: «Sesiones de preguntas con tu mentor Salvador» — «Cada semana hay sesión grupal de preguntas. Reserva tu lugar, deja tu duda y el mentor Salvador la responde con ejemplo y tarea. La respuesta queda guardada aquí para que la releas.» — «Próxima sesión: Sesión grupal · {próximo jueves} · 19:00 (hora CDMX)» — Botón: «Reservar mi lugar y enviar mi pregunta» / «Reservando tu lugar…»
- Comunidad: «Comunidad académica de alumnos» — «Empleados de oficina como tú, subiendo de puesto con datos. Comparte tu avance, tu proyecto o tu duda: la comunidad y tu mentor Salvador leen aquí.» — Mensaje inicial del mentor: «Bienvenidos. Aquí compartimos avances, proyectos y dudas. Preséntate: en qué trabajas hoy y a qué puesto quieres llegar.»
- «Laboratorio de práctica»: «Estas son las ventas de ejemplo de una tiendita en una semana. Cambia cualquier número — o pon los tuyos — y todo se recalcula al instante, igual que en una hoja de cálculo.» — «Ventas de la semana ($)» — «La barra ámbar es el día que más vende.» — Tarjetas: «Total de la semana», «Promedio por día», «Mediana (día típico)», «Rango (mayor − menor)» — «Lo que dicen los datos: el mejor día es el {día} con ${max} y el más flojo el {día} con ${min}. Un día típico vende cerca de ${mediana} (la mediana), aunque el promedio es ${promedio}.» — «Volver a los números de ejemplo»
- «Práctica de SQL en el aula virtual» — «Tabla de ejemplo productos. Toca una consulta y mira qué devuelve.»
- «Ejercicio de fórmulas» — «Como en Excel o Google Sheets en español. Elige la fórmula correcta.» — Al completar todo bien: «Perfecto: ya hablas el idioma de las hojas de cálculo.»
- «Glosario del programa» — «Cada término técnico del programa, definido en una frase clara.» — Placeholder de búsqueda: «Buscar: mediana, SQL, filtrar…» — Sin resultados: «No hay ninguna palabra con «{búsqueda}». Prueba con «promedio» o «tabla».»
- Lección de inglés intermedio bloqueada (sin el extra): «Esta lección es del módulo de inglés intermedio, un extra opcional de $500 MXN al mes. El inglés básico ya está incluido en tu curso.» — Botón: «Agregar inglés intermedio por $500/mes»

---

## 3. RECORRIDO DE BIENVENIDA (9 pasos, `tour.tsx`)

Encabezado del diálogo: «Recorrido de bienvenida» — «Paso {n} de 9» — botón «Saltar». Botones de navegación: «Atrás» / «Siguiente». Se abre solo la primera vez en cada dispositivo (marca `nova-tech-recorrido-visto` en localStorage) y se puede volver a ver con el botón «Ver recorrido de bienvenida». Botón final (según estado): «Ir a inscribirme» (si está bloqueado o en vista previa de venta), «Empezar mi primera lección» / «Seguir con mi curso» (si hay siguiente lección) o «Ir a Empleo y diploma» (si la ruta está completa).

### Paso 1 — «Bienvenido al Instituto Nova Tech»

- «Este es el curso De Excel a analista de datos, pensado para empleados de oficina que ya usan Excel y quieren subir de puesto o cambiar a analista de datos sin dejar su empleo, en español y a su ritmo.»
- «En este recorrido breve le mostramos qué incluye el curso, cómo empezar y cómo inscribirse. Puede saltarlo cuando quiera y volver a verlo después.»

### Paso 2 — «Los 8 módulos del programa»

- «La ruta va paso a paso, de lo que ya conoce a lo profesional:»
- Lista de los 8 módulos con su número de lecciones cada uno (dinámico: «Módulo 1 · Fundamentos — 4 lecciones», etc.).
- «El inglés básico para analistas ya está incluido; el intermedio es un extra opcional de $500 MXN al mes.»
- Botón: «Ver el programa»

### Paso 3 — «Lecciones con video en español»

- «Son 34 lecciones y cada una tiene su clase en video en español, que se reproduce aquí mismo, sin salir del aula virtual.»
- Viñetas:
  - «Cada lección trae su objetivo, la explicación escrita y ejemplos de oficina.»
  - «Al final hay una evaluación corta con corrección inmediata.»
  - «Su avance se guarda solo: al volver, sigue donde se quedó.»
  - «Además tiene laboratorio de práctica, glosario y la sección Videos con todas las clases en orden.»
- Botón: «Ver las clases en video»

### Paso 4 — «18 proyectos revisados por su mentor»

- «No basta con ver videos: durante el curso entrega 18 proyectos reales —ventas, inventario, clientes, dashboards en Power BI y Tableau— y su mentor Salvador los revisa uno por uno.»
- Viñetas:
  - «Cada proyecto recibe nota de 0 a 100, fortalezas, mejoras y el siguiente paso concreto.»
  - «Los mensajes y las revisiones del mentor se pueden escuchar en voz alta en español, con reproducir, pausar y detener.»
  - «El mentor también resuelve sus dudas por chat y conoce su avance.»
  - «Esos proyectos forman su portafolio para postularse a empleo.»
- Botón: «Ver los proyectos»

### Paso 5 — «Sesiones de preguntas y comunidad»

- «Cada semana hay sesión grupal de preguntas con el mentor: reserva su lugar, deja su duda y recibe respuesta directa, con ejemplo de oficina y una tarea pequeña.»
- «Y en la comunidad de alumnos comparte su avance, su proyecto o su duda con los demás estudiantes del instituto. Todo está en la sección Mentor.»
- Botón: «Ir a Mentor»

### Paso 6 — «Módulo de empleo y diploma»

- «Al terminar, el módulo de empleo lo acompaña a conseguir el puesto: lista de preparación, CV, LinkedIn, portafolio y práctica de entrevistas con el mentor.»
- Viñetas:
  - «Diploma descargable del Instituto Nova Tech con su avance real, al completar lecciones y proyectos.»
  - «Registro de sus postulaciones dentro del curso.»
  - «Garantía de reembolso: si termina todo, se postula y en 6 meses desde su diploma no consigue trabajo, se le devuelve su dinero.»
- Botón: «Ver Empleo y diploma»

### Paso 7 — «Cómo empezar»

Pasos numerados:

1. «Entre con su código de acceso: al entrar empieza su prueba gratis de 24 horas.»
2. «En Programa, toque «Comenzar la primera lección» y avance en orden, módulo por módulo.»
3. «En Mentor ponga su nombre, su meta y sus minutos al día: con 30 minutos diarios, 5 días por semana, el programa se termina en unas semanas de lectura y práctica, además de los videos.»
4. «Entregue cada proyecto cuando toque y reserve su lugar en la sesión semanal de preguntas.»
- Botón: «Ir al programa»

### Paso 8 — «Cómo inscribirse»

- Tarjeta 1: «$2,300 MXN/mes» / «Mensualidad, renovable y cancelable cuando quiera»
- Tarjeta 2: «$14,700 MXN» / «Pago único: el curso es suyo de por vida»
- Pasos numerados:
  1. «Ponga su correo en la página de inscripción y elija cómo pagar.»
  2. «Pague con tarjeta por Stripe o por transferencia a la CLABE poniendo «datos» en el concepto. Sin folios ni referencias.»
  3. «El sistema detecta su pago en alrededor de 1 minuto y le manda su código de acceso a ese correo.»
  4. «Escriba el código, entre y empiece su prueba gratis de 24 horas. Dudas: WhatsApp {whatsapp}.»

### Paso 9 — «Todo listo para comenzar»

- «Ya conoce el instituto: 8 módulos, 34 lecciones con video en español, 18 proyectos con revisión del mentor, sesiones de preguntas, comunidad, módulo de empleo y diploma con garantía de reembolso.»
- «Puede volver a ver este recorrido cuando quiera con el botón «Ver recorrido de bienvenida».»

---

## 4. PANEL DEL CREADOR (pestaña «Empleo» / Trabajo — `TrabajoTab` + `SaleAdmin`, en `extras.tsx`)

La pestaña «Empleo» se titula en pantalla: «Proyectos, diploma y vinculación laboral» — «18 proyectos reales revisados por tu mentor, tu diploma descargable y el plan para subir de puesto o cambiar a analista de datos sin dejar tu empleo.»

### 4.1 Diploma (requisitos)

- Título: «Tu diploma»
- Requisitos (con ✓ al cumplirse):
  - «Terminar las 34 lecciones ({n}/34)»
  - «Escribir la conclusión de tu proyecto final»
  - «3 proyectos revisados por tu mentor ({n}/3)»
- Botón: «Descargar mi diploma» (si no está listo: «Completa los requisitos para descargarla»)
- Si no hay nombre: «Pon tu nombre en la pestaña Mentor para que salga en el diploma.»
- «Es el diploma de este curso, con tu avance real. No es una certificación oficial de Microsoft ni de Tableau; tu evidencia fuerte son tus proyectos.»
- El diploma descargable (imagen PNG) dice: «INSTITUTO NOVA TECH», «DIPLOMA DE TERMINACIÓN», «Se otorga a», «por completar satisfactoriamente el programa», «De Excel a Analista de Datos», «34 lecciones con clase en video · Excel, SQL, Python, Power BI, Tableau e IA», «{n} proyectos revisados por su mentor» (o «Fundamentos, práctica interactiva y proyecto final»), firma «Salvador», «Mentor del programa», sello «NT», fecha, y al pie: «Diploma interno del programa. No es una certificación oficial de Microsoft ni de Tableau.»

### 4.2 Plan de empleo en México

- Título: «Plan de empleo en México»
- «Hay más de 2,000 vacantes de analista de datos en México y el sueldo junior local va de $15,000 a $25,000 MXN al mes. Este plan apunta a ese mercado, en español y sin dejar tu empleo. Los puestos remotos en dólares piden inglés y este curso no lo enseña: no te lo prometemos.»
- Lista de verificación (8 ítems, cada uno con su pista):
  1. «Portafolio con 3 proyectos contados» — «Excel, SQL y un dashboard. Cada uno: pregunta, hallazgo con números y recomendación.»
  2. «CV de una página» — «Usa el generador de abajo y ajústalo. Herramientas y proyectos primero, sin relleno.»
  3. «LinkedIn al día» — «Titular claro: «Analista de datos | Excel · SQL · Power BI». Sube tus proyectos.»
  4. «Lista de 20 vacantes reales» — «Anota qué piden. Si algo se repite y no lo sabes, esa es tu siguiente lección.»
  5. «Postular 5 por semana» — «Constancia gana: 5 postulaciones semanales, anotando fecha y empresa.»
  6. «Practicar entrevista con tu mentor» — «En la pestaña Mentor: «Practiquemos una entrevista». Una pregunta a la vez.»
  7. «Repasar preguntas técnicas» — «JOIN, GROUP BY, tabla dinámica, promedio vs mediana. Que salgan sin pensar.»
  8. «Primer cliente o proyecto real» — «Un negocio conocido vale oro: un dashboard de sus ventas abre más puertas que un curso.»
- Botón: «Practicar entrevista con mi mentor»
- «Y con garantía de reembolso: si terminas todo el curso y los proyectos, te postulas registrándolo abajo y en 6 meses desde tu diploma no consigues trabajo, te devolvemos tu dinero.»

### 4.3 Currículum del alumno

- Título: «Currículum del alumno»
- «Se arma con tu avance y tus proyectos revisados. Ajústalo con tus datos de contacto y tu experiencia de oficina.»
- Botón: «Generar mi CV» — luego «Copiar CV» / «Copiado» y «Descargar» (archivo `mi-cv-analista-de-datos.txt`)
- Plantilla del CV (texto generado, con los datos del alumno):
  - «{NOMBRE}»
  - «Analista de datos en formación | Excel · SQL · Python (pandas) · Power BI · Tableau»
  - «PERFIL»
  - «Empleado de oficina en México con experiencia en Excel, formado en análisis de datos: {n} de 34 lecciones del curso del Instituto Nova Tech: De Excel a analista de datos{ y {n} proyectos revisados por mentor}. Busco {meta}.»
  - «HERRAMIENTAS»
  - «Excel (tablas dinámicas, BUSCARV, Power Query) · SQL (JOIN, GROUP BY, funciones ventana) · Python con pandas · Power BI · Tableau · IA como apoyo de análisis»
  - «PROYECTOS» (lista de proyectos revisados con nota, o «- Completa y envía a revisión tus proyectos del curso para llenar esta sección.»)
  - «FORMACIÓN»
  - «Instituto Nova Tech — De Excel a analista de datos ({n}/34 lecciones){ · Constancia de terminación}»

### 4.4 Garantía institucional de reembolso (rastreador)

- Título: «Garantía institucional de reembolso»
- «Si terminas todo el curso y los 18 proyectos, te postulas a empleos registrándolos aquí y en 6 meses desde tu diploma no consigues trabajo de analista o un puesto mejor, te devolvemos tu dinero. Así de claro: tu parte es terminar y postularte; la nuestra es enseñarte y acompañarte con mentor, sesiones, comunidad y módulo de empleo.»
- Indicadores:
  - «Curso completo: {n}/34 lecciones»
  - «Proyectos revisados: {n}/18»
  - «Postulaciones registradas: {n}»
  - «Diploma emitido (desde ahí corren los 6 meses)»
- «Registro de postulaciones» — campos: «Empresa» (placeholder «Ejemplo: Banco / empresa de logística»), «Puesto» (placeholder «Ejemplo: Analista de datos junior») — botón «Registrar postulación»
- «Solicitud de la garantía» — «Cuando se cumplan los 6 meses desde tu diploma sin conseguir empleo, solicita aquí tu reembolso con el correo con el que pagaste.» — campos: «Correo con el que pagaste» (placeholder «tucorreo@ejemplo.com»), «Cuéntanos tu caso» (placeholder «Fecha de tu diploma, cuántas postulaciones hiciste y qué respuestas recibiste…») — botón «Solicitar mi reembolso por garantía» — confirmación: «Solicitud registrada. Revisamos tu avance, tus proyectos y tus postulaciones, y te contactamos a ese correo.»

### 4.5 Administración del instituto (panel del creador — `SaleAdmin`)

- Título: «Administración del instituto»
- Texto introductorio: «Usuario salvador, gratis de por vida: usted entra siempre con su PIN. Precios: mensualidad $2,300 MXN (suscripción Stripe renovable y cancelable), pago único $14,700 MXN (acceso de por vida) e inglés intermedio extra $500 MXN al mes. El inglés básico va incluido.»
- Texto del flujo: «Flujo automático: el comprador pone su correo, paga con tarjeta o por transferencia a su CLABE Spin poniendo «datos» en el concepto, el servidor detecta el pago en su Gmail en alrededor de 1 minuto y le manda su código a ese correo, sin pedir folios ni referencias. Con el código entra y empieza su prueba gratis de 24 horas; después sigue con su pago activo.»

Campos del panel (etiqueta exacta — placeholder — valor por defecto en el código):

1. «Crea tu PIN de creador» (cambia a «Tu PIN de creador» cuando ya existe un PIN) — placeholder «Mínimo 4 caracteres» — tipo contraseña — mínimo 4 caracteres para guardar o consultar.
2. «CLABE Spin (la misma de Ejercicio y Nutrición)» — placeholder «18 dígitos»
3. «Banco» — placeholder «Spin» — valor por defecto «Spin»
4. «Titular de la cuenta» — placeholder «Nombre del titular»
5. «Stripe: enlace suscripción mensual $2,300» — placeholder «https://buy.stripe.com/…»
6. «Stripe: enlace pago único $14,700» — placeholder «https://buy.stripe.com/…»
7. «Stripe: enlace inglés intermedio $500/mes» — placeholder «https://buy.stripe.com/…»
8. «WhatsApp para aclaraciones» — placeholder «9981838125» — valor por defecto «9981838125»

- Checkbox «Activar modo venta»: «Al activarlo, quien entre sin código verá solo la página de venta. Usted entra con su PIN. Actívelo cuando su CLABE y enlaces de Stripe estén puestos.»
- Botones: «Guardar configuración» (confirmación: «Configuración de venta guardada, señor.»), «Ver página de venta», «Ver alumnos y pagos»
- Estadísticas (tras «Ver alumnos y pagos» con el PIN): «Alumnos», «Pagos aprobados», «Activaciones», «En prueba 24 h», «Pendientes», «Inglés intermedio activo», «Cobrado» ($).
- Lista «Pagos y activaciones»: «Todavía no hay pagos registrados.» (si está vacía). Cada pago muestra: «{nombre} · {correo}» — «Mensualidad» / «Pago único de por vida» / «Inglés intermedio» (+ « + inglés intermedio») · «${monto} MXN» · «Tarjeta» / «Transferencia» · «Aprobado» / «Esperando detección» / «Rechazado» (+ « · Código {código}» si existe). Pendientes: botones «Confirmar pago y activar» y «Rechazar».
- PIN incorrecto: «PIN incorrecto.»

---

## 5. PROYECTOS (¿18 o 12?)

### 5.1 Veredicto

**El curso anuncia 18 proyectos en pantalla. VERIFICADO.** El arreglo `PROJECTS` en `projects.ts` tiene 18 entradas (p1–p18). Todos los textos dinámicos usan `PROJECTS.length` (= 18): página de venta («18 proyectos reales revisados por tu mentor»), recorrido paso 4 («18 proyectos revisados por su mentor»), pestaña Empleo («18 proyectos reales revisados por tu mentor»), garantía («todo el curso y los 18 proyectos»).

**Discrepancia «12»: NO se encontró ningún texto que anuncie 12 proyectos.** Búsqueda de «12 proyectos» / «doce proyectos» en todo el código fuente: sin resultados. Los únicos «12» relacionados con proyectos son: (a) el número del proyecto 12 («12. Proyecto de portafolio completo») y (b) que el diploma exige solo 3 proyectos revisados (no 12 ni 18) y la garantía exige los 18. Si alguna pantalla externa o material anterior dice 12, no corresponde al artefacto actual.

### 5.2 Los 18 proyectos (texto exacto)

Formato de cada tarjeta en pantalla: «{título}» — «{herramienta} · {horas} · {después de}» (+ «· Nota del mentor: {n}/100» si está revisado). Al abrir: «Pregunta: {pregunta}», «Datos: {datos}», pasos numerados, «Tu entrega para el mentor» + «{entregable}» (placeholder del cuadro de texto: «Escribe aquí tus números, tu método y tu conclusión…»). Aviso si la entrega es corta: «Tu entrega necesita al menos 40 caracteres con números y conclusión para que el mentor la revise.» Botones: «Enviar a mi mentor para revisión» (o «Enviar otra vez a revisión») / «Guardar borrador» / «El mentor está revisando…». Revisión: «Nota del mentor: {n}/100», «Fortalezas», «A mejorar», «Siguiente paso: {texto}».

1. **«1. Las ventas de una semana»** — Excel / Sheets — «≈1 h» — «Después del paso 2»
   - Pregunta: «¿Qué día vende más un negocio y cuánto vende un día típico?»
   - Datos: «Los números de la pestaña Practicar, o ventas reales de un negocio que conozcas.»
   - Pasos: «Escribe las ventas de 7 días en una tabla: día y monto.» / «Calcula total, promedio, mediana, mayor y menor con fórmulas.» / «Haz una gráfica de barras y marca el mejor día.» / «Escribe tu conclusión: hallazgo con números + una acción recomendada.»
   - Entregable: «Pega aquí tu conclusión con los números que encontraste (total, promedio, mediana, mejor día) y tu recomendación.»
2. **«2. ¿En qué se va el dinero?»** — Excel / Sheets — «≈2 h» — «Después del paso 5»
   - Pregunta: «¿En qué categoría gastas más cada mes y dónde podrías recortar?»
   - Datos: «Tus gastos reales de un mes (o los de tu negocio), anotados en una tabla: fecha, categoría, monto.»
   - Pasos: «Anota al menos 30 gastos con fecha, categoría y monto.» / «Suma por categoría con SUMAR.SI o una tabla dinámica.» / «Calcula qué porcentaje del total es cada categoría.» / «Concluye: la categoría mayor, su porcentaje y un recorte concreto con monto.»
   - Entregable: «Pega el resumen por categoría con montos y porcentajes, y tu conclusión con el recorte que propones.»
3. **«3. Limpiar una lista sucia»** — Excel + Power Query — «≈2 h» — «Después del paso 7»
   - Pregunta: «¿Cuántos clientes reales hay en una lista con duplicados y nombres mal escritos?»
   - Datos: «Una lista de clientes o productos tuya, o crea una de 40 filas con errores a propósito: «Playera», «playera», «PLAYERA», duplicados y vacíos.»
   - Pasos: «Trabaja en una copia, nunca en el original.» / «Quita duplicados y unifica nombres (mayúsculas, acentos, espacios).» / «Decide qué hacer con los vacíos y anota tu decisión.» / «Cuenta antes y después: cuántas filas había y cuántas quedaron limpias.»
   - Entregable: «Pega cuántas filas había, cuántas quedaron, qué errores encontraste y cómo los arreglaste.»
4. **«4. Resumen con tabla dinámica»** — Excel — «≈2 h» — «Después del paso 6»
   - Pregunta: «¿Qué producto deja más dinero cada mes?»
   - Datos: «Ventas con fecha, producto y monto. Si no tienes, inventa una tabla de práctica de 60 ventas y dilo en tu entrega.»
   - Pasos: «Convierte tus datos en Tabla oficial (Ctrl+T).» / «Crea la tabla dinámica: producto en filas, mes en columnas, suma de monto en valores.» / «Ordena de mayor a menor y encuentra el producto líder y su mes más fuerte.» / «Concluye con números: cuánto deja el líder contra el último.»
   - Entregable: «Pega el resumen por producto (totales), el mes más fuerte y tu conclusión con recomendación.»
5. **«5. Preguntarle a una tienda con SQL»** — SQL — «≈2 h» — «Después del paso 8»
   - Pregunta: «¿Qué productos se venden más y cuáles dejan más ingreso?»
   - Datos: «La tabla productos de la pestaña Practicar, o una tabla tuya en cualquier editor SQL gratuito en línea.»
   - Pasos: «Escribe una consulta que ordene por vendidos (ORDER BY … DESC).» / «Escribe otra que calcule ingreso = precio × vendidos y ordene por ingreso.» / «Escribe una con WHERE: solo productos con precio mayor a un monto que elijas.» / «Compara: ¿el más vendido es también el que más deja? Explica con números.»
   - Entregable: «Pega tus 3 consultas SQL y la respuesta a la pregunta final, con los números que devolvieron.»
6. **«6. Los clientes que más compran (JOIN)»** — SQL — «≈3 h» — «Después del paso 9»
   - Pregunta: «¿Quiénes son los 5 mejores clientes y quiénes nunca han comprado?»
   - Datos: «Dos tablas: clientes (id, nombre, ciudad) y ventas (id, cliente_id, monto). Crea datos de práctica si no tienes reales y dilo en tu entrega.»
   - Pasos: «Une ventas con clientes usando JOIN por cliente_id = id.» / «Agrupa por cliente con GROUP BY y suma el monto; ordena de mayor a menor.» / «Usa LEFT JOIN desde clientes para encontrar los que nunca compraron.» / «Usa HAVING para quedarte solo con clientes arriba de un monto que elijas.»
   - Entregable: «Pega tu consulta con JOIN y GROUP BY, el top de clientes con montos y cuántos nunca compraron.»
7. **«7. Tu primer análisis en Python»** — Python + pandas — «≈3 h» — «Después del paso 10»
   - Pregunta: «Lo mismo que en Excel, pero en código: ¿qué producto deja más y cómo va el promedio?»
   - Datos: «Un archivo CSV de ventas (el tuyo o uno de práctica) abierto en Google Colab, gratis y sin instalar.»
   - Pasos: «Carga el CSV con pd.read_csv y mira las primeras filas con head().» / «Saca el resumen rápido con describe().» / «Agrupa por producto con groupby y suma el monto.» / «Escribe qué encontraste y en qué se pareció a hacerlo en Excel.»
   - Entregable: «Pega tu código, la salida del groupby con números y tu conclusión.»
8. **«8. ¿Se mueven juntas dos cosas?»** — Excel o Python — «≈2 h» — «Después del paso 4»
   - Pregunta: «¿Los días de más publicidad (o más calor, o más visitas) son los de más venta?»
   - Datos: «Al menos 14 días con dos números por día: por ejemplo gasto en publicidad y ventas, o visitas y pedidos.»
   - Pasos: «Arma la tabla con las dos columnas, día por día.» / «Calcula la correlación (=COEF.DE.CORREL en Excel).» / «Haz una gráfica de dispersión y mira la forma de los puntos.» / «Concluye con cuidado: qué dice la correlación y qué otra explicación podría haber.»
   - Entregable: «Pega el valor de correlación, qué significa en palabras simples y la otra explicación posible que consideraste.»
9. **«9. Dashboard en Power BI»** — Power BI — «≈4 h» — «Después del paso 12»
   - Pregunta: «¿Cómo va el negocio de un vistazo: ventas, mejor producto y tendencia?»
   - Datos: «Tu tabla de ventas de los proyectos anteriores, conectada a Power BI Desktop (gratis).»
   - Pasos: «Conecta la fuente y limpia con Power Query si hace falta.» / «Crea 4 tarjetas KPI: total, promedio diario, mejor producto, número de ventas.» / «Agrega una gráfica de tendencia por fecha y una de barras por producto.» / «Agrega un filtro por mes y prueba que todo se actualiza.»
   - Entregable: «Describe tu dashboard: los 4 KPI con sus valores, qué gráficas pusiste y qué se ve de un vistazo.»
10. **«10. Dashboard en Tableau»** — Tableau Public — «≈4 h» — «Después del paso 13»
    - Pregunta: «La misma historia de ventas, contada en Tableau: ¿qué cambia contra Power BI?»
    - Datos: «La misma tabla de ventas, en Tableau Public (gratis). Ojo: lo que publiques ahí queda público, usa datos de práctica si son sensibles.»
    - Pasos: «Conecta tu archivo y revisa dimensiones y medidas.» / «Crea una gráfica de barras por producto y una de líneas por fecha.» / «Arma el dashboard con filtro interactivo.» / «Compara: qué te costó más y qué te gustó más contra Power BI.»
    - Entregable: «Describe tu dashboard de Tableau, los hallazgos con números y tu comparación honesta con Power BI.»
11. **«11. IA como tutor, no como muleta»** — IA + Excel/SQL — «≈2 h» — «Después del paso 14»
    - Pregunta: «¿Puedes usar la IA para aprender más rápido sin que te engañe?»
    - Datos: «Una fórmula o consulta que no entiendas, y la IA de tu preferencia (incluido tu mentor de este curso).»
    - Pasos: «Pide a la IA que te explique la fórmula paso a paso, sin resolverte todo.» / «Pídele una fórmula o consulta para un problema tuyo.» / «Verifica el resultado a mano con un caso pequeño que puedas comprobar.» / «Anota si la IA se equivocó en algo y cómo lo detectaste.»
    - Entregable: «Pega la fórmula o consulta, cómo la verificaste con tu caso pequeño y qué error o acierto encontraste.»
12. **«12. Proyecto de portafolio completo»** — La que domines — «≈6 h» — «Al final del curso»
    - Pregunta: «Un análisis completo de un negocio real: pregunta, datos, limpieza, hallazgo y recomendación.»
    - Datos: «Datos reales tuyos o de un negocio que conozcas. Es la pieza que enseñarás para conseguir trabajo o clientes.»
    - Pasos: «Escribe la pregunta de negocio en una frase.» / «Limpia los datos y anota qué arreglaste.» / «Calcula y grafica: al menos 3 hallazgos con números.» / «Cierra con recomendaciones concretas: qué hacer, cuánto ganaría o ahorraría.» / «Cuéntalo en media página, sin tecnicismos, como para quien contrata.»
    - Entregable: «Pega tu historia completa en media página: pregunta, datos, 3 hallazgos con números y recomendaciones.»
13. **«13. Inventario ABC: qué cuidar y qué soltar»** — Excel o SQL — «≈3 h» — «Después del paso 6»
    - Pregunta: «¿Qué pocos productos generan casi todo el dinero y cuáles solo ocupan espacio?»
    - Datos: «Ventas por producto de al menos un mes: producto, unidades, ingreso.»
    - Pasos: «Ordena los productos por ingreso, de mayor a menor.» / «Calcula el porcentaje acumulado: ¿cuántos productos suman el 80% del ingreso? (grupo A)» / «Marca B (siguiente 15%) y C (el resto).» / «Recomienda: qué nunca debe faltar, qué vigilar y qué dejar de comprar.»
    - Entregable: «Pega tus grupos A, B y C con productos y porcentajes, y tu recomendación de inventario.»
14. **«14. Embudo de ventas: dónde se pierden los clientes»** — Excel / dashboard — «≈3 h» — «Después del paso 12»
    - Pregunta: «De cada 100 interesados, ¿cuántos compran y en qué paso se pierde la mayoría?»
    - Datos: «Conteos de un proceso real: visitas o mensajes, cotizaciones, pedidos, pagos. De tu negocio o de práctica, dilo en la entrega.»
    - Pasos: «Anota cuántos llegan a cada paso del embudo.» / «Calcula la conversión de cada paso: cuántos pasan al siguiente, en porcentaje.» / «Encuentra el paso con la peor conversión: ahí está la fuga.» / «Propón una mejora para ese paso y cuánto venderías de más si mejora 10 puntos.»
    - Entregable: «Pega tu embudo con números y conversiones, la fuga principal y tu propuesta con su impacto en dinero.»
15. **«15. Clientes que vuelven (retención)»** — SQL o pandas — «≈4 h» — «Después del paso 18»
    - Pregunta: «¿Cuántos clientes compran una sola vez y cuántos regresan?»
    - Datos: «Ventas con cliente_id y fecha, de al menos 3 meses. Reales o de práctica, dilo en la entrega.»
    - Pasos: «Cuenta compras por cliente y separa: una vez, dos veces, tres o más.» / «Calcula qué porcentaje del ingreso viene de clientes que repiten.» / «Encuentra clientes que compraban y dejaron de venir hace más de 60 días.» / «Recomienda una acción para recuperarlos y a cuántos afectaría.»
    - Entregable: «Pega tus conteos por frecuencia, el porcentaje de ingreso de los que repiten y tu plan de recuperación.»
16. **«16. Precios y margen: vender más no siempre es ganar más»** — Excel — «≈3 h» — «Después del paso 4»
    - Pregunta: «¿Qué producto deja más ganancia real después de costos?»
    - Datos: «Tus productos con precio de venta, costo y unidades vendidas al mes.»
    - Pasos: «Calcula margen por unidad: precio menos costo, y su porcentaje.» / «Calcula ganancia mensual por producto: margen × unidades.» / «Compara el ranking por ventas contra el ranking por ganancia.» / «Recomienda: qué empujar, qué subir de precio y qué descontinuar, con números.»
    - Entregable: «Pega tu tabla de márgenes y ganancias, los dos rankings y tu recomendación de precios.»
17. **«17. Tu primera prueba A/B real»** — Negocio + Excel — «≈1 semana» — «Después del paso 20»
    - Pregunta: «¿Funciona mejor la versión A o la B de tu anuncio, precio o mensaje?»
    - Datos: «Dos versiones mostradas al mismo tiempo a grupos parecidos: dos anuncios, dos mensajes de WhatsApp, dos precios en días alternos equivalentes.»
    - Pasos: «Define antes: qué cambia (una sola cosa), qué medirás y cuántos datos juntarás.» / «Corre la prueba el tiempo definido, sin detenerla antes.» / «Compara resultados con números y considera si la diferencia pudo ser suerte.» / «Decide y explica: qué versión queda y por qué, con la evidencia.»
    - Entregable: «Pega tu diseño de prueba, los resultados de A y B con números y tu decisión fundamentada.»
18. **«18. Automatiza tu reporte semanal»** — Power Query / Python — «≈4 h» — «Después del paso 22»
    - Pregunta: «¿Puedes pasar tu reporte más repetido de horas a minutos?»
    - Datos: «El reporte que haces igual cada semana, con su archivo de datos más reciente.»
    - Pasos: «Anota los pasos manuales que haces hoy y cuánto tardan.» / «Graba la limpieza en Power Query o escríbela en pandas.» / «Conecta el dashboard o genera la tabla final automáticamente.» / «Mide el tiempo nuevo y calcula las horas que ahorras al mes.»
    - Entregable: «Pega tus pasos antes y después, el tiempo ahorrado al mes y qué revisión humana dejaste.»

Nota: los «Después del paso N» de los proyectos se refieren a pasos numerados de un esquema anterior (hay referencias hasta «paso 22» aunque el curso tiene 34 lecciones); se transcriben tal cual, sin corregir.

---

## 6. VIDEOS DE YOUTUBE (IDs — sin descargar)

Todas las 34 lecciones tienen video (YouTube, reproducido dentro de la plataforma). IDs y títulos exactos del código fuente:

| # | Lección | YouTube ID | Título del video | Duración aprox. en pantalla |
|---|---|---|---|---|
| 1 | ¿Qué es un dato? | `IjbKZiugUPM` | Estadística descriptiva desde cero: conceptos básicos, variables y análisis de datos | (sin duración registrada) |
| 2 | Promedio, mediana y moda | `dfxCsCZ1c3A` | Medidas de tendencia central: media, mediana y moda | (sin duración registrada) |
| 3 | Gráficas que se entienden | `6yKC-j2Qh4s` | Gráficos en Excel: cómo crearlos desde cero fácilmente | (sin duración registrada) |
| 4 | Estadística aplicada: dispersión y correlación | `VWX6cuV7hsQ` | Análisis estadístico completo en Excel: media, mediana, moda y dispersión | ≈15 min |
| 5 | Hojas de cálculo: tus primeras fórmulas | `stRd64hplfQ` | Cómo usar Excel para principiantes: curso básico completo | ≈11 min |
| 6 | Tablas dinámicas y BUSCARV | `Qslu3EuH-oQ` | Curso de tablas dinámicas de cero a experto | ≈154 min |
| 7 | Limpiar datos: el trabajo invisible | `e6BVhHpyfi8` | ¿Excel desordenado? Aprende a limpiarlo como un experto con Power Query | (sin duración registrada) |
| 8 | SQL: preguntarle a una base de datos | `bKtKHA-HbY4` | Curso de SQL desde cero en español, paso a paso | ≈150 min |
| 9 | SQL nivel 2: unir tablas con JOIN | `Lr7iqHLw3Uw` | SQL desde cero: incluye INNER JOIN y LEFT JOIN paso a paso | ≈125 min |
| 10 | Python y pandas: el siguiente nivel | `9P2oNqRbdyI` | Análisis de datos con pandas en Python y Google Colab | ≈50 min |
| 11 | Primer vistazo a la predicción (machine learning) | `qZq8BIA5_Ec` | Tu primer modelo predictivo en Python en 10 minutos | ≈10 min |
| 12 | Power BI: tu primer dashboard | `YaiS6eWCFQQ` | Dashboard profesional en Power BI en 2 horas: curso completo | ≈130 min |
| 13 | Tableau: el otro dashboard que piden las empresas | `Whn07Z2Udhk` | Curso de Tableau completo en español, desde cero | ≈200 min |
| 14 | IA para analizar: tu tutor, no tu muleta | `s8tUYRsJgQ8` | ChatGPT como tutor de fórmulas y análisis | ≈18 min |
| 15 | Tu portafolio: mostrar lo que sabes | `p_NRtz32Ab4` | Cómo crear un portafolio para conseguir trabajo como analista de datos | (sin duración registrada) |
| 16 | Proyecto final: tu primer análisis completo | `vGDfINz9-do` | Cómo afrontar un proyecto de análisis de datos | (sin duración registrada) |
| 17 | ¿Es real o fue suerte? Muestra e intervalo | `VQJpcYPfEI4` | Intervalo de confianza para la media poblacional | (sin duración registrada) |
| 18 | SQL nivel 3: funciones ventana | `kUZyfAHqWfE` | Funciones de ventana en SQL Server | (sin duración registrada) |
| 19 | pandas nivel 2: limpiar y unir tablas en código | `EaHt4PvGY_A` | Curso de análisis de datos desde cero con Python: pandas, limpieza y merge | (sin duración registrada) |
| 20 | Pruebas A/B: decidir con evidencia | `4mdaZdOAyn0` | A/B Testing: cómo tomar decisiones basadas en datos | (sin duración registrada) |
| 21 | Contar datos: que te entiendan y te hagan caso | `LLnw9ReJaAM` | Storytelling con datos: crear impacto al presentar | (sin duración registrada) |
| 22 | Automatizar reportes: trabajar una vez, cobrar siempre | `ry1iLZ7SxrM` | Cómo crear un reporte en Excel que se actualiza solo con Power Query | (sin duración registrada) |
| 23 | Inglés de Excel: las palabras de tu pantalla | `BTDdF3L7mcs` | Excel en inglés explicado en español: limpieza de datos | (sin duración registrada) |
| 24 | Inglés de SQL: ya lo hablas sin saber | `GRSy4KnDsj8` | SQL en español: la sentencia WHERE, palabra por palabra | (sin duración registrada) |
| 25 | Inglés de Python y pandas | `nqsM4daPF14` | Inglés para programadores: clase grabada en español | (sin duración registrada) |
| 26 | Leer una vacante en inglés sin miedo | `Sq1eS8_TjNI` | Oferta de trabajo en inglés: salario y condiciones | (sin duración registrada) |
| 27 | Tu entrevista en inglés: lo básico que sí te preguntan | `FOZXPOcTAg0` | Preguntas de entrevista de trabajo en inglés y cómo contestarlas | (sin duración registrada) |
| 28 | Inglés de oficina: correos y juntas sin sufrir | `zISPQg8oOuo` | Inglés para el trabajo en 10 minutos | (sin duración registrada) |
| 29 | Presentar tu dashboard en inglés | `5F90ML-uI-M` | Cómo presentar en inglés en el trabajo: frases para empezar | (sin duración registrada) |
| 30 | Reuniones en inglés: opinar y negociar | `tbT7zKRAzyw` | Cómo discrepar en inglés sin sonar grosero | (sin duración registrada) |
| 31 | Entrevista completa en inglés | `iEHa5DzXZD4` | Entrevista de trabajo en inglés, nivel intermedio | (sin duración registrada) |
| 32 | Correos profesionales en inglés | `nY64Jgl5RwI` | Correos profesionales en inglés: plantillas y trucos | (sin duración registrada) |
| 33 | Negociar sueldo y condiciones en inglés | `yRbMkjNmP8g` | Negociar el sueldo en inglés: expectativas salariales | (sin duración registrada) |
| 34 | Trabajo remoto en inglés: el siguiente nivel | `hPkOx_zebhQ` | Inglés para programadores: cómo pedir ayuda en el trabajo remoto | (sin duración registrada) |

URLs: `https://www.youtube.com/watch?v={ID}` en todos los casos. Ningún video fue descargado.

---

## 7. NO VERIFICADO

1. **Valores configurados en vivo del panel del creador** (CLABE real, banco, titular, los 3 enlaces Stripe, PIN y si el modo venta está activado o no): viven en `app.db`, que las reglas del artefacto prohíben consultar con sqlite/scripts. En el código solo constan los valores por defecto y los placeholders: WhatsApp por defecto `9981838125`, banco por defecto «Spin», placeholders de Stripe «https://buy.stripe.com/…». (La memoria del usuario registra enlaces Stripe creados el 2026-12-11 — mensual `https://buy.stripe.com/4gMeVccdP2pZfDZd1y5Ne00` y pago único `https://buy.stripe.com/14A7sKcdPfcLezV6Da5Ne01` — pero eso NO se verificó contra el artefacto en esta inspección.)
2. **Contenido dinámico guardado** (alumnos, pagos, mensajes del mentor, respuestas de sesiones, comunidad, postulaciones, estadísticas del creador): depende de `app.db` y del estado en vivo; no se leyó.
3. **Render visual en pantalla** (`artifact.inspect` no disponible para este subagente): los textos se extrajeron del código fuente, no de una captura de la página renderizada. El orden y la visibilidad reales en el navegador no se comprobaron visualmente.
4. **Glosario completo**: se verificó su existencia y formato (término + definición en una frase), pero las 39 definiciones no se transcribieron una por una en este inventario (están en `content.ts` — `GLOSSARY`, 18 términos — y `course.ts` — `ALL_GLOSSARY`, 21 términos más).
5. **Contenido interno de cada lección** (secciones de explicación y preguntas de cuestionario): no se transcribió completo; solo título, minutos, objetivo y video de cada lección. El contenido completo está en `content.ts`, `course.ts` y `english.ts`.
6. **Precios de la lección de inglés intermedio bloqueada y del botón del tour**: verificados en código ($500 MXN/mes), no en pantalla.
# Inventario de lecciones — Módulos 1 al 4
## Instituto Nova Tech · Curso «De Excel a analista de datos»
## Artefacto Muse: `analisis-de-datos-desde-cero`

- **Fecha del inventario:** 2026-12-11
- **Alcance:** módulos 1, 2, 3 y 4 (11 lecciones). El curso completo tiene 8 módulos y 34 lecciones en el orden (`ORDER`) del artefacto.
- **Método / nota importante:** la herramienta `artifact.inspect` no está disponible para este subagente (la llamada devuelve «Unknown tool `artifact.inspect`»), así que el inventario se levantó leyendo directamente el código fuente que renderiza el artefacto, sin editar nada: `client/src/content.ts` (lecciones base: `LESSONS`) y `client/src/course.ts` (módulos `M1`–`M4`, videos `META` y `EXTRA_VIDEOS`, lecciones nuevas `NEW_LESSONS` y orden `ORDER`). El video se reproduce dentro de la plataforma mediante un iframe de `https://www.youtube-nocookie.com/embed/<youtubeId>` (ver `client/src/App.tsx`, función `VideoCard`, línea ~1402). Por tanto, el contenido aquí transcrito es el contenido exacto que muestra la plataforma; no se verificó con una captura en vivo de la interfaz.
- **Lecciones inventariadas:** 11
- **Lecciones NO VERIFICADAS:** 0 (ninguna; todas las lecciones de los módulos 1–4 existen en el código y su texto completo está transcrito abajo).

## Resumen

| Módulo | Lección | Título exacto | Duración lección | Video YouTube (ID) |
|---|---|---|---|---|
| Módulo 1 · Fundamentos | 1.1 | ¿Qué es un dato? | 6 min | `IjbKZiugUPM` |
| Módulo 1 · Fundamentos | 1.2 | Promedio, mediana y moda | 8 min | `dfxCsCZ1c3A` |
| Módulo 1 · Fundamentos | 1.3 | Gráficas que se entienden | 7 min | `6yKC-j2Qh4s` |
| Módulo 1 · Fundamentos | 1.4 | Estadística aplicada: dispersión y correlación | 10 min | `VWX6cuV7hsQ` |
| Módulo 2 · Excel y hojas de cálculo | 2.1 | Hojas de cálculo: tus primeras fórmulas | 10 min | `stRd64hplfQ` |
| Módulo 2 · Excel y hojas de cálculo | 2.2 | Tablas dinámicas y BUSCARV | 12 min | `Qslu3EuH-oQ` |
| Módulo 2 · Excel y hojas de cálculo | 2.3 | Limpiar datos: el trabajo invisible | 8 min | `e6BVhHpyfi8` |
| Módulo 3 · SQL | 3.1 | SQL: preguntarle a una base de datos | 10 min | `bKtKHA-HbY4` |
| Módulo 3 · SQL | 3.2 | SQL nivel 2: unir tablas con JOIN | 12 min | `Lr7iqHLw3Uw` |
| Módulo 4 · Python | 4.1 | Python y pandas: el siguiente nivel | 10 min | `9P2oNqRbdyI` |
| Módulo 4 · Python | 4.2 | Primer vistazo a la predicción (machine learning) | 10 min | `qZq8BIA5_Ec` |

Nota sobre los videos: en las lecciones 1.1, 1.2 y 1.3 el video viene de `EXTRA_VIDEOS` en `course.ts` (lecciones que aún no tenían video propio); en 2.1, 2.3, 3.1 y 4.1 el video viene de `META` en `course.ts` (videos originales del curso, que «se quedan como están»); en 1.4, 2.2, 3.2 y 4.2 el video está definido dentro de la propia lección en `NEW_LESSONS`.

Convención en los cuestionarios: «Respuesta correcta» indica la opción correcta (índice en el código + texto exacto) y se reproduce también el «porqué» (`why`) tal como aparece en el código, cuando existe.

---

# MÓDULO 1 · Fundamentos

## Lección 1.1 — ¿Qué es un dato?

- **ID en el código:** `que-es-un-dato`
- **Módulo:** Módulo 1 · Fundamentos
- **Título exacto:** ¿Qué es un dato?
- **Duración de la lección:** 6 minutos
- **Objetivo de la lección:** Entender qué es un dato y cómo se ordena en una tabla.
- **Video de YouTube incrustado:**
  - **ID:** `IjbKZiugUPM`
  - **Título del video:** Estadística descriptiva desde cero: conceptos básicos, variables y análisis de datos
  - **Enlace:** https://www.youtube.com/watch?v=IjbKZiugUPM
  - **Duración del video:** no indicada en el código

### Texto completo de la lección

#### Un dato es un pedacito de información

Tu edad es un dato. El precio de una playera es un dato. El nombre de un cliente también. Analizar datos es juntar muchos pedacitos para responder una pregunta, por ejemplo: «¿qué día vendo más?».

#### Los datos viven en tablas

Una tabla es como una lista ordenada. Cada fila es una cosa (una venta, una persona). Cada columna es una característica (fecha, producto, precio).

Código / ejemplo:

```
fecha       | producto | precio
2026-12-01  | playera     | 549
2026-12-01  | pan      | 45
2026-12-02  | playera     | 549
```

#### Tres tipos de datos que verás siempre

Números (549, 3.5), texto (playera, Ana) y fechas (2026-12-01). Saber el tipo importa: con números puedes sumar; con texto, contar y agrupar.

Consejo (tip): Antes de analizar, haz siempre una pregunta clara. Sin pregunta, los números no dicen nada.

### Cuestionario

**Pregunta 1:** En la tabla de arriba, ¿qué es cada fila?
- Opciones: 1) Una característica · 2) Una venta · 3) Un precio
- **Respuesta correcta:** 2) Una venta
- Porqué: Cada fila es una cosa completa: en este caso, una venta.

**Pregunta 2:** ¿Cuál de estos es un dato de tipo texto?
- Opciones: 1) 549 · 2) 2026-12-01 · 3) playera
- **Respuesta correcta:** 3) playera
- Porqué: «playera» es texto. 549 es número y 2026-12-01 es fecha.

**Pregunta 3:** ¿Qué va primero al analizar datos?
- Opciones: 1) Hacer una gráfica bonita · 2) Tener una pregunta clara · 3) Comprar un programa
- **Respuesta correcta:** 2) Tener una pregunta clara
- Porqué: La pregunta manda: ella decide qué datos buscar y qué calcular.

---

## Lección 1.2 — Promedio, mediana y moda

- **ID en el código:** `promedio-y-compania`
- **Módulo:** Módulo 1 · Fundamentos
- **Título exacto:** Promedio, mediana y moda
- **Duración de la lección:** 8 minutos
- **Objetivo de la lección:** Resumir muchos números en uno solo, sin engañarte.
- **Video de YouTube incrustado:**
  - **ID:** `dfxCsCZ1c3A`
  - **Título del video:** Medidas de tendencia central: media, mediana y moda
  - **Enlace:** https://www.youtube.com/watch?v=dfxCsCZ1c3A
  - **Duración del video:** no indicada en el código

### Texto completo de la lección

#### El promedio: repartir en partes iguales

Sumas todo y divides entre cuántos son. Ventas de 3 días: 100, 200 y 300. Suma = 600. Promedio = 600 ÷ 3 = 200 por día.

Código / ejemplo:

```
promedio = suma ÷ cantidad
```

#### La mediana: el número de en medio

Ordenas los números y tomas el del centro. Con 100, 200, 300 la mediana es 200. Si un día vendes 10,000 por un pedido enorme, el promedio se dispara, pero la mediana casi no se mueve. Por eso la mediana muestra mejor un día «normal».

#### La moda y el rango

La moda es el valor que más se repite (el producto que más se vende). El rango es la diferencia entre el mayor y el menor: te dice qué tan dispersos están los números.

Consejo (tip): Regla práctica: si hay valores extremos, mira la mediana. Si no, el promedio basta.

### Cuestionario

**Pregunta 1:** Ventas: 10, 20, 30. ¿Cuál es el promedio?
- Opciones: 1) 15 · 2) 20 · 3) 60
- **Respuesta correcta:** 2) 20
- Porqué: (10 + 20 + 30) ÷ 3 = 60 ÷ 3 = 20.

**Pregunta 2:** Ventas: 100, 110, 120, 130, 5000. ¿Qué resume mejor un día normal?
- Opciones: 1) El promedio · 2) La mediana · 3) El mayor
- **Respuesta correcta:** 2) La mediana
- Porqué: El 5000 es un caso raro que infla el promedio. La mediana (120) refleja el día normal.

**Pregunta 3:** En 5, 5, 8, 9, 5 — ¿cuál es la moda?
- Opciones: 1) 8 · 2) 9 · 3) 5
- **Respuesta correcta:** 3) 5
- Porqué: El 5 se repite tres veces: es el valor más frecuente.

---

## Lección 1.3 — Gráficas que se entienden

- **ID en el código:** `graficas`
- **Módulo:** Módulo 1 · Fundamentos
- **Título exacto:** Gráficas que se entienden
- **Duración de la lección:** 7 minutos
- **Objetivo de la lección:** Elegir la gráfica correcta para cada pregunta.
- **Video de YouTube incrustado:**
  - **ID:** `6yKC-j2Qh4s`
  - **Título del video:** Gráficos en Excel: cómo crearlos desde cero fácilmente
  - **Enlace:** https://www.youtube.com/watch?v=6yKC-j2Qh4s
  - **Duración del video:** no indicada en el código

### Texto completo de la lección

#### Barras: comparar cantidades

¿Qué producto vende más? Barras. Cada barra es una categoría y su altura es la cantidad. La más alta gana, se ve de un vistazo.

#### Líneas: ver cambios en el tiempo

¿Las ventas suben o bajan mes a mes? Línea. Los puntos se unen y la pendiente cuenta la historia: sube, baja o se queda igual.

#### Pastel: partes de un todo (con cuidado)

El pastel sirve solo con pocas partes (2 a 4) que suman 100%. Con muchas rebanadas nadie distingue cuál es mayor. Ante la duda, usa barras.

Consejo (tip): Toda gráfica necesita título y etiquetas. Una gráfica sin título es un dibujo, no una respuesta.

### Cuestionario

**Pregunta 1:** Quieres ver si las ventas suben mes a mes. ¿Qué gráfica?
- Opciones: 1) Pastel · 2) Líneas · 3) Barras
- **Respuesta correcta:** 2) Líneas
- Porqué: Cambios en el tiempo = líneas. La pendiente muestra la tendencia.

**Pregunta 2:** Quieres comparar ventas de 6 productos. ¿Qué gráfica?
- Opciones: 1) Barras · 2) Pastel · 3) Ninguna
- **Respuesta correcta:** 1) Barras
- Porqué: Comparar categorías = barras. Con 6 rebanadas el pastel se vuelve ilegible.

**Pregunta 3:** ¿Qué no puede faltar en una gráfica?
- Opciones: 1) Colores brillantes · 2) Título y etiquetas · 3) Efecto 3D
- **Respuesta correcta:** 2) Título y etiquetas
- Porqué: Sin título ni etiquetas, nadie sabe qué está mirando.

---

## Lección 1.4 — Estadística aplicada: dispersión y correlación

- **ID en el código:** `estadistica-aplicada`
- **Módulo:** Módulo 1 · Fundamentos
- **Título exacto:** Estadística aplicada: dispersión y correlación
- **Duración de la lección:** 10 minutos
- **Objetivo de la lección:** Saber qué tan parejos son tus números y si dos cosas se mueven juntas.
- **Video de YouTube incrustado:**
  - **ID:** `VWX6cuV7hsQ`
  - **Título del video:** Análisis estadístico completo en Excel: media, mediana, moda y dispersión
  - **Enlace:** https://www.youtube.com/watch?v=VWX6cuV7hsQ
  - **Duración del video:** 15 minutos

### Texto completo de la lección

#### La desviación estándar: qué tan dispersos están

Dos tienditas venden en promedio $1,000 al día. Una vende casi siempre entre $950 y $1,050. La otra salta entre $200 y $1,800. El promedio es igual, pero el riesgo no. La desviación estándar mide ese salto: chica = números parejos, grande = números locos.

#### Correlación: ¿se mueven juntas dos cosas?

Si los días de más calor también son los de más venta de refresco, hay correlación positiva. Se mide de -1 a 1: cerca de 1 se mueven juntas, cerca de -1 una sube y la otra baja, cerca de 0 no hay relación.

Código / ejemplo:

```
correlación cerca de  1 → suben juntas
correlación cerca de  0 → sin relación
correlación cerca de -1 → una sube, otra baja
```

#### Correlación no es causa

Que dos cosas se muevan juntas no prueba que una cause la otra. En verano suben el calor y las ventas de helado, pero también hay vacaciones. Antes de concluir, busca la tercera explicación.

Consejo (tip): En Excel: =DESVEST(...) para la dispersión y =COEF.DE.CORREL(...) para la correlación.

### Cuestionario

**Pregunta 1:** Dos negocios tienen el mismo promedio, pero uno tiene desviación estándar mucho mayor. ¿Qué significa?
- Opciones: 1) Vende más · 2) Sus ventas diarias varían mucho más · 3) Es más nuevo
- **Respuesta correcta:** 2) Sus ventas diarias varían mucho más
- Porqué: La desviación mide la dispersión: mayor = números más alejados del promedio.

**Pregunta 2:** Correlación de -0.9 entre precio y ventas. ¿Qué pasa si sube el precio?
- Opciones: 1) Las ventas tienden a bajar · 2) Las ventas tienden a subir · 3) Nada, no hay relación
- **Respuesta correcta:** 1) Las ventas tienden a bajar
- Porqué: Cerca de -1 es relación fuerte e inversa: una sube, la otra baja.

**Pregunta 3:** Hay correlación entre dos cosas. ¿Puedes afirmar que una causa la otra?
- Opciones: 1) Sí, siempre · 2) No, puede haber otra explicación · 3) Solo si es positiva
- **Respuesta correcta:** 2) No, puede haber otra explicación
- Porqué: Correlación muestra que se mueven juntas, no por qué. Busca la tercera causa.

---

# MÓDULO 2 · Excel y hojas de cálculo

## Lección 2.1 — Hojas de cálculo: tus primeras fórmulas

- **ID en el código:** `hojas-de-calculo`
- **Módulo:** Módulo 2 · Excel y hojas de cálculo
- **Título exacto:** Hojas de cálculo: tus primeras fórmulas
- **Duración de la lección:** 10 minutos
- **Objetivo de la lección:** Usar Excel o Google Sheets para sumar, promediar y contar sin hacerlo a mano.
- **Video de YouTube incrustado:**
  - **ID:** `stRd64hplfQ`
  - **Título del video:** Cómo usar Excel para principiantes: curso básico completo
  - **Enlace:** https://www.youtube.com/watch?v=stRd64hplfQ
  - **Duración del video:** 11 minutos

### Texto completo de la lección

#### La celda y la fórmula

Una hoja es una cuadrícula de celdas: columnas con letras (A, B, C) y filas con números (1, 2, 3). Una fórmula empieza con «=» y le ordena a la hoja calcular.

Código / ejemplo:

```
=A1+B1        suma dos celdas
=SUMA(A1:A10)  suma un rango completo
```

#### Las 5 fórmulas que usarás el 90% del tiempo

SUMA suma todo. PROMEDIO saca el promedio. MAX y MIN dan el mayor y el menor. CONTAR cuenta cuántos números hay. En Excel en inglés se llaman SUM, AVERAGE, MAX, MIN y COUNT.

Código / ejemplo:

```
=PROMEDIO(B2:B8)
=MAX(B2:B8)
=CONTAR(B2:B8)
```

#### Filtrar y ordenar

Ordenar pone los datos de mayor a menor (o por fecha). Filtrar muestra solo lo que cumple una condición, por ejemplo solo las ventas de playera. No borra nada: solo esconde lo demás.

Consejo (tip): Practica en la pestaña «Practicar»: cambia los números y mira cómo se recalcula todo, igual que en una hoja.

### Cuestionario

**Pregunta 1:** ¿Con qué signo empieza toda fórmula?
- Opciones: 1) + · 2) = · 3) #
- **Respuesta correcta:** 2) =
- Porqué: El «=» le dice a la hoja: «esto se calcula».

**Pregunta 2:** Quieres el promedio de B2 a B8. ¿Cuál es correcta?
- Opciones: 1) =SUMA(B2:B8) · 2) =PROMEDIO(B2:B8) · 3) =MAX(B2:B8)
- **Respuesta correcta:** 2) =PROMEDIO(B2:B8)
- Porqué: PROMEDIO suma y divide entre la cantidad, automáticamente.

**Pregunta 3:** Al filtrar una tabla, ¿qué pasa con los datos que no cumplen?
- Opciones: 1) Se borran · 2) Se esconden, no se borran · 3) Se duplican
- **Respuesta correcta:** 2) Se esconden, no se borran
- Porqué: Filtrar solo esconde. Al quitar el filtro, todo vuelve.

---

## Lección 2.2 — Tablas dinámicas y BUSCARV

- **ID en el código:** `tablas-dinamicas`
- **Módulo:** Módulo 2 · Excel y hojas de cálculo
- **Título exacto:** Tablas dinámicas y BUSCARV
- **Duración de la lección:** 12 minutos
- **Objetivo de la lección:** Resumir miles de filas en segundos y cruzar datos de dos tablas.
- **Video de YouTube incrustado:**
  - **ID:** `Qslu3EuH-oQ`
  - **Título del video:** Curso de tablas dinámicas de cero a experto
  - **Enlace:** https://www.youtube.com/watch?v=Qslu3EuH-oQ
  - **Duración del video:** 154 minutos

### Texto completo de la lección

#### La tabla dinámica resume sola

Tienes 5,000 ventas y quieres el total por producto y por mes. A mano sería eterno. La tabla dinámica lo hace arrastrando campos: producto en filas, mes en columnas, monto en valores. Cambias el arreglo y el resumen cambia al instante, sin tocar tus datos.

Código / ejemplo:

```
Filas:    producto
Columnas: mes
Valores:  suma de monto
```

#### BUSCARV: traer datos de otra tabla

Tu tabla de ventas tiene el código del producto, pero el precio vive en otra tabla. BUSCARV busca el código allá y trae el precio acá. Es el cruce de datos más usado en oficinas.

Código / ejemplo:

```
=BUSCARV(A2, precios!A:B, 2, FALSO)
```

#### SUMAR.SI y CONTAR.SI: sumar con condición

«Suma solo las ventas de playera» es =SUMAR.SI(rango, "playera", montos). CONTAR.SI cuenta cuántas cumplen. Son el puente entre las fórmulas básicas y las tablas dinámicas.

Consejo (tip): Antes de crear la tabla dinámica, convierte tus datos en Tabla oficial (Ctrl+T): así crece sola cuando agregas filas.

### Cuestionario

**Pregunta 1:** ¿Para qué sirve una tabla dinámica?
- Opciones: 1) Para decorar la hoja · 2) Para resumir y agrupar datos sin fórmulas · 3) Para borrar duplicados
- **Respuesta correcta:** 2) Para resumir y agrupar datos sin fórmulas
- Porqué: Agrupa y resume miles de filas arrastrando campos, sin escribir fórmulas.

**Pregunta 2:** El precio está en otra tabla y lo quieres traer por código. ¿Qué usas?
- Opciones: 1) SUMA · 2) BUSCARV · 3) PROMEDIO
- **Respuesta correcta:** 2) BUSCARV
- Porqué: BUSCARV busca un valor en otra tabla y trae el dato de al lado.

**Pregunta 3:** Quieres sumar solo las ventas mayores a $500. ¿Cuál sirve?
- Opciones: 1) CONTAR · 2) SUMAR.SI · 3) MAX
- **Respuesta correcta:** 2) SUMAR.SI
- Porqué: SUMAR.SI suma únicamente las filas que cumplen la condición.

---

## Lección 2.3 — Limpiar datos: el trabajo invisible

- **ID en el código:** `limpiar-datos`
- **Módulo:** Módulo 2 · Excel y hojas de cálculo
- **Título exacto:** Limpiar datos: el trabajo invisible
- **Duración de la lección:** 8 minutos
- **Objetivo de la lección:** Detectar y arreglar los errores típicos antes de calcular nada.
- **Video de YouTube incrustado:**
  - **ID:** `e6BVhHpyfi8`
  - **Título del video:** ¿Excel desordenado? Aprende a limpiarlo como un experto con Power Query
  - **Enlace:** https://www.youtube.com/watch?v=e6BVhHpyfi8
  - **Duración del video:** no indicada en el código

### Texto completo de la lección

#### Basura entra, basura sale

Si los datos tienen errores, cualquier cálculo sale mal aunque la fórmula esté bien. Los analistas pasan gran parte del tiempo limpiando. Es normal, no es falla tuya.

#### Los 4 problemas más comunes

Duplicados: la misma venta registrada dos veces. Vacíos: celdas sin dato. Formatos mezclados: «Playera», «playera» y «PLAYERA» cuentan como tres productos distintos. Números como texto: «549» guardado como texto no se puede sumar.

Código / ejemplo:

```
Playera   ← parece igual…
playera   ← …pero la computadora
PLAYERA   ← los cuenta como 3
```

#### El orden correcto

1) Quita duplicados. 2) Unifica nombres y formatos. 3) Decide qué hacer con los vacíos: llenarlos o dejarlos fuera, pero anótalo. 4) Recién entonces calcula.

Consejo (tip): Nunca limpies sobre el archivo original. Trabaja en una copia y guarda el original intacto.

### Cuestionario

**Pregunta 1:** «Playera», «playera» y «PLAYERA» en una columna. ¿Qué pasa al contar por producto?
- Opciones: 1) Se cuentan como uno · 2) Se cuentan como tres · 3) Da error
- **Respuesta correcta:** 2) Se cuentan como tres
- Porqué: La computadora distingue mayúsculas y acentos: hay que unificar antes de contar.

**Pregunta 2:** ¿Cuál es el primer paso antes de calcular?
- Opciones: 1) Hacer la gráfica · 2) Limpiar los datos · 3) Presentar resultados
- **Respuesta correcta:** 2) Limpiar los datos
- Porqué: Con datos sucios, todo cálculo posterior sale mal.

**Pregunta 3:** ¿Dónde se limpia un archivo?
- Opciones: 1) En el original · 2) En una copia · 3) No importa
- **Respuesta correcta:** 2) En una copia
- Porqué: El original se guarda intacto; si algo sale mal, vuelves a empezar.

---

# MÓDULO 3 · SQL

## Lección 3.1 — SQL: preguntarle a una base de datos

- **ID en el código:** `sql`
- **Módulo:** Módulo 3 · SQL
- **Título exacto:** SQL: preguntarle a una base de datos
- **Duración de la lección:** 10 minutos
- **Objetivo de la lección:** Escribir tu primera consulta: pedir, filtrar y ordenar datos con palabras.
- **Video de YouTube incrustado:**
  - **ID:** `bKtKHA-HbY4`
  - **Título del video:** Curso de SQL desde cero en español, paso a paso
  - **Enlace:** https://www.youtube.com/watch?v=bKtKHA-HbY4
  - **Duración del video:** 150 minutos

### Texto completo de la lección

#### SQL es pedir datos con frases

Cuando los datos son millones, ya no caben en una hoja: viven en una base de datos. SQL es el idioma para pedirlos. Se lee casi como inglés simple.

Código / ejemplo:

```
SELECT producto, precio
FROM ventas;
```

#### Filtrar con WHERE y ordenar con ORDER BY

WHERE pone la condición («solo playera»). ORDER BY ordena el resultado («de mayor a menor precio»).

Código / ejemplo:

```
SELECT *
FROM ventas
WHERE producto = 'playera'
ORDER BY precio DESC;
```

#### Agrupar con GROUP BY: el resumen poderoso

GROUP BY junta las filas por categoría y calcula sobre cada grupo: total vendido por producto, conteo por ciudad. Es la pregunta más útil en cualquier negocio.

Código / ejemplo:

```
SELECT producto, SUM(precio) AS total
FROM ventas
GROUP BY producto;
```

Consejo (tip): Pruébalo en la pestaña «Practicar»: elige una consulta y mira qué filas devuelve.

### Cuestionario

**Pregunta 1:** ¿Qué hace SELECT?
- Opciones: 1) Borra datos · 2) Pide columnas · 3) Crea una tabla
- **Respuesta correcta:** 2) Pide columnas
- Porqué: SELECT dice qué columnas quieres ver.

**Pregunta 2:** Quieres solo las ventas de playera. ¿Qué palabra usas?
- Opciones: 1) ORDER BY · 2) WHERE · 3) GROUP BY
- **Respuesta correcta:** 2) WHERE
- Porqué: WHERE filtra: solo pasan las filas que cumplen la condición.

**Pregunta 3:** Total vendido por cada producto. ¿Qué necesitas?
- Opciones: 1) GROUP BY con SUM · 2) Solo SELECT · 3) ORDER BY
- **Respuesta correcta:** 1) GROUP BY con SUM
- Porqué: GROUP BY agrupa por producto y SUM suma dentro de cada grupo.

---

## Lección 3.2 — SQL nivel 2: unir tablas con JOIN

- **ID en el código:** `sql-joins`
- **Módulo:** Módulo 3 · SQL
- **Título exacto:** SQL nivel 2: unir tablas con JOIN
- **Duración de la lección:** 12 minutos
- **Objetivo de la lección:** Cruzar ventas con clientes y productos, como se hace en el trabajo real.
- **Video de YouTube incrustado:**
  - **ID:** `Lr7iqHLw3Uw`
  - **Título del video:** SQL desde cero: incluye INNER JOIN y LEFT JOIN paso a paso
  - **Enlace:** https://www.youtube.com/watch?v=Lr7iqHLw3Uw
  - **Duración del video:** 125 minutos

### Texto completo de la lección

#### Los datos reales viven repartidos

En una empresa no hay una sola tabla gigante. Hay una de ventas (fecha, cliente_id, producto_id, monto), una de clientes (id, nombre, ciudad) y una de productos (id, nombre, precio). El id es la llave que conecta todo.

Código / ejemplo:

```
ventas:    id | cliente_id | producto_id | monto
clientes:  id | nombre     | ciudad
productos: id | nombre     | precio
```

#### JOIN: pegar tablas por la llave

INNER JOIN trae solo las filas que coinciden en ambas tablas. LEFT JOIN trae todas las de la izquierda, aunque no tengan pareja (ahí verás nulos, y eso también es información).

Código / ejemplo:

```
SELECT c.nombre, SUM(v.monto) AS total
FROM ventas v
JOIN clientes c ON v.cliente_id = c.id
GROUP BY c.nombre
ORDER BY total DESC;
```

#### HAVING: filtrar después de agrupar

WHERE filtra filas antes de agrupar. HAVING filtra grupos ya resumidos: «solo clientes que compraron más de $10,000 en total».

Código / ejemplo:

```
GROUP BY c.nombre
HAVING SUM(v.monto) > 10000
```

Consejo (tip): Regla de oro: WHERE = antes del resumen, HAVING = después del resumen.

### Cuestionario

**Pregunta 1:** ¿Qué hace un JOIN?
- Opciones: 1) Borra tablas · 2) Une tablas usando una columna en común · 3) Ordena el resultado
- **Respuesta correcta:** 2) Une tablas usando una columna en común
- Porqué: JOIN pega tablas por su llave, por ejemplo cliente_id con id.

**Pregunta 2:** Quieres todos los clientes, incluso los que nunca compraron. ¿Cuál usas?
- Opciones: 1) INNER JOIN · 2) LEFT JOIN desde clientes · 3) GROUP BY
- **Respuesta correcta:** 2) LEFT JOIN desde clientes
- Porqué: LEFT JOIN conserva todas las filas de la izquierda; sin compra, saldrá nulo.

**Pregunta 3:** Filtrar clientes cuyo total supera $10,000. ¿Dónde va la condición?
- Opciones: 1) WHERE · 2) HAVING · 3) ORDER BY
- **Respuesta correcta:** 2) HAVING
- Porqué: El total existe después de agrupar: eso se filtra con HAVING.

---

# MÓDULO 4 · Python

## Lección 4.1 — Python y pandas: el siguiente nivel

- **ID en el código:** `python-pandas`
- **Módulo:** Módulo 4 · Python
- **Título exacto:** Python y pandas: el siguiente nivel
- **Duración de la lección:** 10 minutos
- **Objetivo de la lección:** Saber qué es Python, qué hace pandas y leer tus primeras líneas sin miedo.
- **Video de YouTube incrustado:**
  - **ID:** `9P2oNqRbdyI`
  - **Título del video:** Análisis de datos con pandas en Python y Google Colab
  - **Enlace:** https://www.youtube.com/watch?v=9P2oNqRbdyI
  - **Duración del video:** 50 minutos

### Texto completo de la lección

#### ¿Para qué programar si existe Excel?

Excel sirve para miles de filas. Python sirve para millones, y repite el mismo análisis cada semana con un solo clic, sin errores de dedo. Es la herramienta principal del analista profesional.

#### pandas: la tabla dentro de Python

pandas es una librería (una caja de herramientas) que carga tablas y las analiza. Una tabla en pandas se llama DataFrame.

Código / ejemplo:

```
import pandas as pd

datos = pd.read_csv("ventas.csv")
datos.head()        # primeras filas
datos.describe()    # resumen rápido
```

#### Las mismas preguntas, en código

Todo lo que aprendiste se traduce: promedio, agrupar, filtrar. No es otro mundo, es lo mismo con otra ropa.

Código / ejemplo:

```
datos["precio"].mean()                 # promedio
datos.groupby("producto")["precio"].sum()  # total por producto
```

Consejo (tip): No necesitas instalar nada hoy. Primero domina las ideas; el código viene después y se aprende practicando.

### Cuestionario

**Pregunta 1:** ¿Qué es pandas?
- Opciones: 1) Un animal · 2) Una librería de Python para tablas · 3) Un tipo de gráfica
- **Respuesta correcta:** 2) Una librería de Python para tablas
- Porqué: pandas carga, limpia y analiza tablas dentro de Python.

**Pregunta 2:** ¿Qué ventaja tiene Python sobre Excel?
- Opciones: 1) Es más bonito · 2) Repite análisis grandes sin errores manuales · 3) No necesita computadora
- **Respuesta correcta:** 2) Repite análisis grandes sin errores manuales
- Porqué: Automatiza: el mismo análisis, cada semana, con un clic.

**Pregunta 3:** datos["precio"].mean() — ¿qué calcula?
- Opciones: 1) El total · 2) El promedio del precio · 3) El máximo
- **Respuesta correcta:** 2) El promedio del precio
- Porqué: mean() es «promedio» en inglés, igual que PROMEDIO en Excel.

---

## Lección 4.2 — Primer vistazo a la predicción (machine learning)

- **ID en el código:** `prediccion-intro`
- **Módulo:** Módulo 4 · Python
- **Título exacto:** Primer vistazo a la predicción (machine learning)
- **Duración de la lección:** 10 minutos
- **Objetivo de la lección:** Entender qué es un modelo predictivo sin humo: datos pasados para estimar el futuro.
- **Video de YouTube incrustado:**
  - **ID:** `qZq8BIA5_Ec`
  - **Título del video:** Tu primer modelo predictivo en Python en 10 minutos
  - **Enlace:** https://www.youtube.com/watch?v=qZq8BIA5_Ec
  - **Duración del video:** 10 minutos

### Texto completo de la lección

#### Predecir es buscar el patrón

Si cada diciembre vendes el doble, puedes estimar el próximo diciembre. Un modelo hace eso con matemáticas: aprende el patrón de los datos pasados y lo aplica a datos nuevos. No adivina: extrapola.

#### Entrenar y probar: no te engañes

El modelo se entrena con una parte de los datos y se prueba con otra que nunca vio. Si solo lo pruebas con lo que ya estudió, parece perfecto y falla en la vida real, igual que un alumno que memorizó el examen.

Código / ejemplo:

```
datos → 80% entrenar el modelo
      → 20% probar si de verdad funciona
```

#### Cuándo NO necesitas machine learning

Si la pregunta se responde con un promedio, una tabla dinámica o un SQL, eso es la respuesta. El modelo predictivo vale cuando hay un patrón complejo y muchos datos. Primero domina lo simple: es el 90% del trabajo.

Consejo (tip): El video de esta lección arma un modelo completo en 10 minutos. Míralo para perderle el miedo, no para memorizarlo.

### Cuestionario

**Pregunta 1:** ¿Qué hace un modelo predictivo?
- Opciones: 1) Adivina el futuro · 2) Aprende patrones pasados y los aplica a datos nuevos · 3) Borra datos viejos
- **Respuesta correcta:** 2) Aprende patrones pasados y los aplica a datos nuevos
- Porqué: Extrapola patrones: si el patrón cambia, la predicción falla.

**Pregunta 2:** ¿Por qué se separan datos de entrenamiento y de prueba?
- Opciones: 1) Para ahorrar espacio · 2) Para comprobar que funciona con datos que nunca vio · 3) Porque sí
- **Respuesta correcta:** 2) Para comprobar que funciona con datos que nunca vio
- Porqué: Probar con lo ya estudiado engaña: hay que medirlo con datos nuevos.

**Pregunta 3:** Tu jefe pide el total vendido por mes. ¿Qué necesitas?
- Opciones: 1) Machine learning · 2) Un GROUP BY o una tabla dinámica · 3) Una red neuronal
- **Respuesta correcta:** 2) Un GROUP BY o una tabla dinámica
- Porqué: Lo simple primero: la mayoría de preguntas de negocio se responden sin modelos.

---

## Cierre del inventario (módulos 1–4)

- **Total inventariado:** 11 lecciones (M1: 4, M2: 3, M3: 2, M4: 2), cada una con 3 secciones de texto y 3 preguntas de cuestionario (33 preguntas en total en estos módulos).
- **Videos:** las 11 lecciones tienen video de YouTube incrustado (reproducido dentro de la plataforma vía `youtube-nocookie`); ningún video fue descargado.
- **Lecciones NO VERIFICADAS:** ninguna en los módulos 1–4.
- **Fuentes exactas (solo lectura, sin edición):** `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/content.ts` y `client/src/course.ts`; confirmación del reproductor en `client/src/App.tsx` (`VideoCard`).
# Inventario — Lecciones de los módulos 5, 6, 7 y 8

- **Artefacto:** Instituto Nova Tech — curso «De Excel a analista de datos» (slug de artefacto Muse: `analisis-de-datos-desde-cero`)
- **Fecha del inventario:** 2026-12-11
- **Alcance:** módulos 5, 6, 7 y 8 (lecciones 12–34 del curso, en el orden en que aparecen en el curso; el curso tiene 8 módulos y 34 lecciones en total)
- **Método:** inspección de solo lectura, sin editar nada del artefacto. La herramienta `artifact.inspect` no estaba disponible en este subagente (su espacio de herramientas solo exponía `restore`/`share`/`unshare`), por lo que el contenido se leyó directamente de los archivos fuente del artefacto en `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/` (`course.ts`, `content.ts`, `english.ts`), que es el contenido que sirve el artefacto, y cada ID de video de YouTube se comprobó además en el paquete compilado (`client/dist/assets/index-*.js`), donde los 23 IDs aparecen.
- **Resultado:** 23 lecciones inventariadas. **0 lecciones sin verificar.**
- **Nota sobre los videos:** el video se reproduce dentro de la plataforma mediante el reproductor incrustado de YouTube (`youtube-nocookie.com`). Se anota solo el ID y el enlace; ningún video fue descargado.
- **Nota sobre los cuestionarios:** en la plataforma, al responder, la lección marca la opción correcta y muestra la explicación (`why`) de cada pregunta. Aquí se anota la respuesta correcta y su explicación tal como están en el artefacto.
- **Nota sobre el orden:** el «Proyecto final» pertenece al Módulo 5, pero en el orden del curso aparece en último lugar (lección 34 de 34). Se inventaría al final del Módulo 5, en su posición real del curso.

---

# Módulo 5 · Dashboards, IA y proyecto

## Lección 12 — Power BI: tu primer dashboard

- **ID interno:** `power-bi`
- **Duración indicada:** 12 min
- **Video:** ID `YaiS6eWCFQQ` — «Dashboard profesional en Power BI en 2 horas: curso completo» — https://www.youtube.com/watch?v=YaiS6eWCFQQ — ≈130 min
- **Objetivo:** Convertir tablas en un tablero visual que se actualiza solo.

### Texto completo

**Qué es un dashboard**

Un dashboard es una sola pantalla con los números clave (KPI) y gráficas que responden de un vistazo: cuánto vendí, qué producto manda, cómo va el mes contra el anterior. Power BI es la herramienta de Microsoft para construirlos y es gratis en su versión de escritorio.

**El flujo completo**

1) Conectas la fuente (Excel, SQL). 2) Limpias con Power Query, igual que en el módulo 2. 3) Relacionas las tablas. 4) Creas medidas con DAX, el idioma de fórmulas de Power BI. 5) Armas las gráficas y filtros.

```
Total ventas = SUM(ventas[monto])
Ticket promedio = AVERAGE(ventas[monto])
```

**La ventaja: se actualiza solo**

Cuando llegan datos nuevos, el dashboard se refresca con un clic. Nada de rehacer el reporte cada lunes a mano. Por eso las empresas lo piden tanto en las vacantes.

> Consejo: Empieza con 4 tarjetas KPI y 2 gráficas. Un dashboard saturado no se lee; uno simple se usa diario.

### Cuestionario

**1. ¿Qué es un KPI?**

- a) Un tipo de gráfica
- b) Un número clave que resume cómo va el negocio
- c) Un archivo de Excel

**Respuesta correcta: b) Un número clave que resume cómo va el negocio.** Explicación: KPI = indicador clave: ventas del mes, ticket promedio, clientes nuevos.

**2. ¿Para qué sirve Power Query dentro de Power BI?**

- a) Para limpiar y transformar los datos antes de graficar
- b) Para enviar correos
- c) Para programar en Python

**Respuesta correcta: a) Para limpiar y transformar los datos antes de graficar.** Explicación: Es el mismo limpiador del módulo 2: deja los datos listos y repite los pasos solo.

**3. ¿Cuál es la gran ventaja de un dashboard bien hecho?**

- a) Se ve bonito
- b) Se actualiza con datos nuevos sin rehacerlo a mano
- c) Usa muchos colores

**Respuesta correcta: b) Se actualiza con datos nuevos sin rehacerlo a mano.** Explicación: Conectado a la fuente, se refresca solo: el reporte del lunes deja de ser manual.

---

## Lección 13 — Tableau: el otro dashboard que piden las empresas

- **ID interno:** `tableau`
- **Duración indicada:** 12 min
- **Video:** ID `Whn07Z2Udhk` — «Curso de Tableau completo en español, desde cero» — https://www.youtube.com/watch?v=Whn07Z2Udhk — ≈200 min
- **Objetivo:** Saber qué es Tableau, en qué se diferencia de Power BI y armar tu primera vista.

### Texto completo

**Qué es Tableau**

Tableau es, junto con Power BI, la herramienta de dashboards más pedida en vacantes. Su fuerte es explorar datos arrastrando campos: pones producto en columnas, monto en filas, y la gráfica aparece. Tableau Public es gratis para practicar y publicar, con un aviso importante: todo lo que subas ahí queda público, así que nunca subas datos sensibles de un negocio.

**Dimensiones y medidas: la idea central**

Tableau separa tus columnas en dimensiones (texto y fechas: producto, ciudad, mes) y medidas (números que se suman o promedian: monto, cantidad). Casi todo en Tableau es combinar una dimensión con una medida.

```
Dimensiones: producto, ciudad, fecha
Medidas:     monto, cantidad, precio
```

**Tableau o Power BI: ¿cuál aprender?**

Los dos hacen dashboards. Power BI se lleva mejor con Excel y Microsoft, y su versión de escritorio es gratis sin publicar nada. Tableau es muy fuerte explorando y en mapas. Para trabajar, dominar uno y conocer el otro te cubre casi todas las vacantes.

> Consejo: El video es un curso completo de unas 3 horas: míralo por partes, practicando cada capítulo en Tableau Public.

### Cuestionario

**1. ¿Qué cuidado debes tener con Tableau Public?**

- a) Es de pago
- b) Lo que publicas queda visible para todo el mundo
- c) No acepta archivos de Excel

**Respuesta correcta: b) Lo que publicas queda visible para todo el mundo.** Explicación: Public es gratis, pero público: practica con datos que no sean sensibles.

**2. En Tableau, «producto» y «ciudad» son…**

- a) Medidas
- b) Dimensiones
- c) Filtros

**Respuesta correcta: b) Dimensiones.** Explicación: Texto y fechas son dimensiones; los números que se suman son medidas.

**3. ¿Qué estrategia cubre más vacantes?**

- a) Solo Tableau
- b) Dominar un dashboard y conocer el otro
- c) Ninguno, solo Excel

**Respuesta correcta: b) Dominar un dashboard y conocer el otro.** Explicación: Power BI y Tableau se reparten el mercado: uno fuerte y el otro conocido te cubre.

---

## Lección 14 — IA para analizar: tu tutor, no tu muleta

- **ID interno:** `ia-para-analizar`
- **Duración indicada:** 10 min
- **Video:** ID `s8tUYRsJgQ8` — «ChatGPT como tutor de fórmulas y análisis» — https://www.youtube.com/watch?v=s8tUYRsJgQ8 — ≈18 min
- **Objetivo:** Usar la IA para aprender y trabajar más rápido, verificando siempre lo que te da.

### Texto completo

**Pídele que te enseñe, no que te resuelva**

La IA puede darte la fórmula hecha en 5 segundos, y no aprendes nada. Mejor: «Explícame paso a paso qué hace esta fórmula, como si nunca hubiera usado Excel, y hazme una pregunta para comprobar que entendí». Así la IA se vuelve tu tutor, igual que tu mentor en este curso.

```
Prompt tutor:
«Explícame esta fórmula paso a paso y
hazme una pregunta para comprobar que entendí: =SUMAR.SI(...)»
```

**Verifica siempre con un caso pequeño**

La IA se equivoca con mucha seguridad. Antes de usar una fórmula o consulta suya, pruébala con 3 o 4 datos que puedas sumar a mano. Si el caso pequeño cuadra, confía. Si no, pídele que revise. Este hábito vale más que cualquier herramienta.

**Cuida los datos que le das**

No pegues en una IA pública datos sensibles: nombres de clientes, teléfonos, precios de costo, información de tu negocio que no quieres que salga. Describe la estructura («columnas: fecha, producto, monto») en vez de pegar la tabla completa.

> Consejo: En la pestaña Mentor tienes tu tutor dentro del curso: pregúntale dudas, pídele el plan de hoy o practica una entrevista.

### Cuestionario

**1. ¿Cuál es el mejor uso de la IA al aprender?**

- a) Que resuelva todo por ti
- b) Que te explique paso a paso y te haga preguntas
- c) Que escriba tu conclusión sin leerla

**Respuesta correcta: b) Que te explique paso a paso y te haga preguntas.** Explicación: Como tutor acelera tu aprendizaje; como muleta, te deja sin saber.

**2. La IA te da una fórmula. ¿Qué haces antes de usarla?**

- a) Usarla directo, la IA no se equivoca
- b) Probarla con un caso pequeño que puedas comprobar a mano
- c) Pedirle otra igual

**Respuesta correcta: b) Probarla con un caso pequeño que puedas comprobar a mano.** Explicación: La IA falla con seguridad. El caso pequeño es tu detector de errores.

**3. ¿Qué NO debes pegar en una IA pública?**

- a) La estructura de tus columnas
- b) Datos sensibles de clientes o de tu negocio
- c) Una fórmula de Excel

**Respuesta correcta: b) Datos sensibles de clientes o de tu negocio.** Explicación: Describe la estructura; los datos sensibles se quedan contigo.

---

## Lección 15 — Tu portafolio: mostrar lo que sabes

- **ID interno:** `portafolio`
- **Duración indicada:** 8 min
- **Video:** ID `p_NRtz32Ab4` — «Cómo crear un portafolio para conseguir trabajo como analista de datos» — https://www.youtube.com/watch?v=p_NRtz32Ab4 (sin duración indicada en el artefacto)
- **Objetivo:** Convertir lo aprendido en proyectos que puedas enseñar para conseguir trabajo o clientes.

### Texto completo

**Nadie contrata un curso, contratan evidencia**

Un certificado dice que viste videos. Un proyecto dice que sabes trabajar: pregunta, datos, limpieza, análisis, gráfica y conclusión. Con 3 proyectos bien contados ya tienes portafolio.

**Los 3 proyectos que cubren todo**

1) Excel: tabla dinámica y dashboard de ventas. 2) SQL: consultas con JOIN y GROUP BY sobre una base de ejemplo. 3) Power BI o Python: un tablero o análisis completo con conclusión escrita. Usa datos reales tuyos si puedes: los de un negocio conocido valen oro.

**Cómo contar cada proyecto**

En media página: qué pregunta respondiste, qué datos usaste, qué encontraste y qué recomiendas. Sin tecnicismos. Quien contrata lee eso en 1 minuto y decide si te entrevista.

> Consejo: Tu conclusión del proyecto final de este curso ya es la primera pieza de tu portafolio.

### Cuestionario

**1. ¿Qué convence más a quien contrata?**

- a) La lista de cursos vistos
- b) Proyectos terminados con conclusión clara
- c) Saber muchos nombres de herramientas

**Respuesta correcta: b) Proyectos terminados con conclusión clara.** Explicación: La evidencia de trabajo real pesa más que los certificados.

**2. ¿Cuántos proyectos bastan para empezar un portafolio?**

- a) Uno
- b) Tres bien contados
- c) Veinte

**Respuesta correcta: b) Tres bien contados.** Explicación: Tres que cubran Excel, SQL y dashboard/Python muestran el paquete completo.

**3. Al contar un proyecto, ¿qué va primero?**

- a) Las fórmulas usadas
- b) La pregunta que respondiste y lo que encontraste
- c) El tamaño del archivo

**Respuesta correcta: b) La pregunta que respondiste y lo que encontraste.** Explicación: Primero el hallazgo en lenguaje simple; el detalle técnico va después.

---

## Lección 34 — Proyecto final: tu primer análisis completo

- **ID interno:** `proyecto-final`
- **Módulo:** Módulo 5 · Dashboards, IA y proyecto (aunque en el orden del curso aparece en último lugar, como lección 34 de 34)
- **Duración indicada:** 15 min
- **Video:** ID `vGDfINz9-do` — «Cómo afrontar un proyecto de análisis de datos» — https://www.youtube.com/watch?v=vGDfINz9-do (sin duración indicada en el artefacto)
- **Objetivo:** Juntar todo: pregunta, limpieza, cálculo, gráfica y conclusión.

### Texto completo

**El caso**

Una tiendita quiere saber: «¿qué producto nos deja más dinero y qué día vendemos más?». Tienes las ventas de una semana en la pestaña «Practicar». Esos números son un ejemplo para practicar, cámbialos por los tuyos cuando quieras.

**Los 5 pasos de todo análisis**

1) Pregunta clara. 2) Revisa y limpia los datos. 3) Calcula: totales, promedios, el mayor. 4) Grafica para verlo. 5) Escribe la conclusión en una frase que cualquiera entienda.

**Tu turno**

Ve a «Practicar», juega con los números de la semana y luego escribe abajo tu conclusión: qué día vende más, cuánto es el promedio diario y qué recomendarías. Al guardarla, marcas el proyecto como hecho.

> Consejo: Una buena conclusión dice el hallazgo y la acción: «El sábado vende el doble; conviene tener más producto ese día».

### Cuestionario

**1. ¿Cuál es el orden correcto de un análisis?**

- a) Gráfica → pregunta → conclusión
- b) Pregunta → limpiar → calcular → graficar → concluir
- c) Calcular → concluir → limpiar

**Respuesta correcta: b) Pregunta → limpiar → calcular → graficar → concluir.** Explicación: Ese orden evita calcular sobre datos sucios y concluir sin evidencia.

**2. ¿Qué hace buena a una conclusión?**

- a) Que sea larga
- b) Hallazgo + acción recomendada, en lenguaje simple
- c) Muchos tecnicismos

**Respuesta correcta: b) Hallazgo + acción recomendada, en lenguaje simple.** Explicación: Quien decide necesita saber qué pasa y qué hacer, sin diccionario.

**3. Terminaste la ruta. ¿Cuál es un buen siguiente paso?**

- a) Analizar datos reales tuyos, aunque sean pocos
- b) Esperar a saberlo todo
- c) Olvidar lo aprendido

**Respuesta correcta: a) Analizar datos reales tuyos, aunque sean pocos.** Explicación: Se aprende analizando. Tus propios números son el mejor gimnasio.

---

# Módulo 6 · Nivel profesional

## Lección 16 — ¿Es real o fue suerte? Muestra e intervalo

- **ID interno:** `inferencia`
- **Duración indicada:** 12 min
- **Video:** ID `VQJpcYPfEI4` — «Intervalo de confianza para la media poblacional» — https://www.youtube.com/watch?v=VQJpcYPfEI4 (sin duración indicada en el artefacto)
- **Objetivo:** Saber cuándo un resultado se puede creer y cuándo es solo ruido.

### Texto completo

**No puedes preguntarle a todo el mundo**

Para saber si a los clientes les gusta un producto nuevo no encuestas a millones: preguntas a una muestra, un grupo pequeño que represente a todos. Si la muestra está bien elegida, lo que pasa ahí se parece a lo que pasa en el total. Si solo preguntas a tus amigos, la muestra miente.

**El intervalo: el número con su margen**

Un resultado serio no dice «el 60% quiere el producto». Dice «entre 55% y 65%». Ese rango es el intervalo de confianza: el valor real casi seguro vive ahí dentro. Muestra más grande, intervalo más angosto, más certeza.

```
Muestra chica  → intervalo ancho  → poca certeza
Muestra grande → intervalo angosto → más certeza
```

**Significativo no es importante**

Que una diferencia sea «estadísticamente significativa» solo dice que probablemente no fue suerte. No dice que importe: subir ventas 0.1% puede ser real y a la vez no valer el esfuerzo. Pregunta siempre: ¿cuánto dinero o tiempo significa esto?

> Consejo: Ante cualquier encuesta, pregunta tres cosas: ¿a cuántos?, ¿a quiénes?, ¿cuál es el margen?

### Cuestionario

**1. Encuestas solo a tus amigos sobre tu producto. ¿El problema?**

- a) La muestra no representa a los clientes
- b) Son muy pocos días
- c) Falta una gráfica

**Respuesta correcta: a) La muestra no representa a los clientes.** Explicación: Muestra sesgada, resultado sesgado: tus amigos no son el mercado.

**2. ¿Qué hace una muestra más grande?**

- a) Intervalo más ancho
- b) Intervalo más angosto y más certeza
- c) Elimina los errores

**Respuesta correcta: b) Intervalo más angosto y más certeza.** Explicación: Más datos, menos margen de duda. Nunca cero, pero sí menos.

**3. Una mejora significativa de 0.1% en ventas. ¿Qué preguntas?**

- a) Nada, a celebrar
- b) Cuánto dinero significa en la práctica
- c) Quién hizo el cálculo

**Respuesta correcta: b) Cuánto dinero significa en la práctica.** Explicación: Real no es lo mismo que importante: traduce siempre a dinero o tiempo.

---

## Lección 17 — SQL nivel 3: funciones ventana

- **ID interno:** `sql-ventanas`
- **Duración indicada:** 14 min
- **Video:** ID `kUZyfAHqWfE` — «Funciones de ventana en SQL Server» — https://www.youtube.com/watch?v=kUZyfAHqWfE (sin duración indicada en el artefacto)
- **Objetivo:** Calcular rankings y acumulados sin perder el detalle de cada fila.

### Texto completo

**El problema que GROUP BY no resuelve**

GROUP BY resume y pierde las filas. A veces quieres cada venta Y su lugar en el ranking, o cada día Y el acumulado hasta ese día. Para eso están las funciones ventana: calculan sobre un grupo, pero conservan cada fila.

**ROW_NUMBER y RANK: el ranking**

«La venta más grande de cada mes» o «el top 3 de productos por ciudad» se resuelve numerando filas dentro de cada grupo con PARTITION BY.

```
SELECT producto, monto,
  ROW_NUMBER() OVER (
    PARTITION BY ciudad
    ORDER BY monto DESC
  ) AS lugar
FROM ventas;
```

**Acumulado con SUM() OVER**

El total acumulado día a día —cuánto llevamos vendido en el mes— es una suma ventana ordenada por fecha. Es de las consultas más pedidas en entrevistas.

```
SELECT fecha, monto,
  SUM(monto) OVER (ORDER BY fecha) AS acumulado
FROM ventas;
```

> Consejo: PARTITION BY es como GROUP BY, pero sin colapsar las filas.

### Cuestionario

**1. ¿Qué diferencia a una función ventana de GROUP BY?**

- a) Es más rápida siempre
- b) Calcula sobre el grupo pero conserva cada fila
- c) No usa SELECT

**Respuesta correcta: b) Calcula sobre el grupo pero conserva cada fila.** Explicación: GROUP BY resume a una fila por grupo; la ventana mantiene el detalle.

**2. Top 3 productos por ciudad. ¿Qué usas?**

- a) ROW_NUMBER con PARTITION BY ciudad
- b) Solo WHERE
- c) ORDER BY sin más

**Respuesta correcta: a) ROW_NUMBER con PARTITION BY ciudad.** Explicación: Numeras dentro de cada ciudad y te quedas con los lugares 1 a 3.

**3. Ventas acumuladas día a día en el mes:**

- a) SUM(monto) OVER (ORDER BY fecha)
- b) COUNT(*)
- c) MAX(monto)

**Respuesta correcta: a) SUM(monto) OVER (ORDER BY fecha).** Explicación: La suma ventana ordenada por fecha va acumulando fila a fila.

---

## Lección 18 — pandas nivel 2: limpiar y unir tablas en código

- **ID interno:** `pandas-limpieza`
- **Duración indicada:** 14 min
- **Video:** ID `EaHt4PvGY_A` — «Curso de análisis de datos desde cero con Python: pandas, limpieza y merge» — https://www.youtube.com/watch?v=EaHt4PvGY_A (sin duración indicada en el artefacto)
- **Objetivo:** Repetir en Python la limpieza y los cruces que ya haces en Excel y SQL.

### Texto completo

**Limpiar con código se repite solo**

En Excel limpias a mano cada vez. En pandas escribes los pasos una vez y se repiten idénticos con datos nuevos: quitar duplicados, rellenar vacíos, unificar textos.

```
datos = datos.drop_duplicates()
datos["producto"] = datos["producto"].str.lower().str.strip()
datos = datos.dropna(subset=["monto"])
```

**merge: el JOIN de pandas**

Unir ventas con clientes en pandas se llama merge y funciona como el JOIN de SQL: por la llave en común, conservando la izquierda si lo pides.

```
todo = ventas.merge(clientes,
  left_on="cliente_id", right_on="id",
  how="left")
```

**Fechas de verdad**

Convertir la columna a fecha de verdad te deja agrupar por mes, semana o día de la semana en una línea. Es donde pandas le gana a Excel en velocidad de trabajo.

```
datos["fecha"] = pd.to_datetime(datos["fecha"])
datos.groupby(datos["fecha"].dt.month)["monto"].sum()
```

> Consejo: Todo lo que aprendiste se traduce: BUSCARV ≈ merge, tabla dinámica ≈ groupby, quitar duplicados ≈ drop_duplicates.

### Cuestionario

**1. ¿Cuál es la ventaja de limpiar con código?**

- a) Se ve profesional
- b) Los pasos se repiten idénticos con datos nuevos
- c) No hay que pensar

**Respuesta correcta: b) Los pasos se repiten idénticos con datos nuevos.** Explicación: Automatizas la limpieza: mismo resultado, sin errores de dedo.

**2. merge en pandas equivale a…**

- a) SUMA en Excel
- b) JOIN en SQL
- c) Filtrar

**Respuesta correcta: b) JOIN en SQL.** Explicación: Une tablas por su llave, igual que el JOIN.

**3. datos["producto"].str.lower() sirve para…**

- a) Borrar la columna
- b) Unificar mayúsculas y minúsculas
- c) Ordenar

**Respuesta correcta: b) Unificar mayúsculas y minúsculas.** Explicación: «Playera» y «CAFÉ» pasan a ser el mismo producto al contar.

---

## Lección 19 — Pruebas A/B: decidir con evidencia

- **ID interno:** `ab-testing`
- **Duración indicada:** 12 min
- **Video:** ID `4mdaZdOAyn0` — «A/B Testing: cómo tomar decisiones basadas en datos» — https://www.youtube.com/watch?v=4mdaZdOAyn0 (sin duración indicada en el artefacto)
- **Objetivo:** Probar dos versiones y saber si la ganadora ganó de verdad.

### Texto completo

**La idea: mitad y mitad**

¿Vende más el precio $499 o el $549? ¿El anuncio A o el B? En una prueba A/B muestras cada versión a la mitad de la gente, al mismo tiempo, y comparas. Al mismo tiempo es la clave: si pruebas A en diciembre y B en enero, la temporada contamina todo.

**Una sola diferencia**

Si cambias precio, foto y texto a la vez y mejora, no sabes qué funcionó. Cambia UNA cosa por prueba. Y define antes qué vas a medir: ventas, clics, registros. Cambiar la métrica a mitad de camino es hacerse trampa.

**Dale tiempo y tamaño**

Con 20 visitas, cualquier diferencia puede ser suerte. Espera suficientes datos y no detengas la prueba en cuanto tu favorita vaya ganando: eso también es trampa, aunque sea sin querer.

> Consejo: Regla práctica: decide antes cuántos datos necesitas y cuánto durará la prueba. Luego respétalo.

### Cuestionario

**1. Pruebas el anuncio A en diciembre y el B en enero. ¿El problema?**

- a) Ninguno
- b) La temporada contamina la comparación
- c) Faltan colores

**Respuesta correcta: b) La temporada contamina la comparación.** Explicación: Diciembre vende distinto que enero: la prueba debe ser al mismo tiempo.

**2. Cambias precio, foto y texto a la vez y mejora. ¿Qué aprendiste?**

- a) Qué elemento funcionó
- b) Que algo funcionó, pero no qué
- c) Todo

**Respuesta correcta: b) Que algo funcionó, pero no qué.** Explicación: Una sola diferencia por prueba, o no sabes qué causó el cambio.

**3. Tu versión favorita va ganando al segundo día. ¿Qué haces?**

- a) Detener y celebrar
- b) Esperar los datos que definiste antes
- c) Cambiar la métrica

**Respuesta correcta: b) Esperar los datos que definiste antes.** Explicación: Detener temprano cuando te conviene convierte la suerte en «evidencia».

---

## Lección 20 — Contar datos: que te entiendan y te hagan caso

- **ID interno:** `storytelling`
- **Duración indicada:** 10 min
- **Video:** ID `LLnw9ReJaAM` — «Storytelling con datos: crear impacto al presentar» — https://www.youtube.com/watch?v=LLnw9ReJaAM (sin duración indicada en el artefacto)
- **Objetivo:** Presentar un análisis en 2 minutos sin perder a nadie.

### Texto completo

**Empieza por la conclusión**

El error más común: contar todo el proceso y dejar el hallazgo al final, cuando ya nadie escucha. Al revés: primero la conclusión y la recomendación, después la evidencia. «El sábado vende el doble; propongo reforzar ese día. Aquí están los números».

**Una gráfica, un mensaje**

Cada gráfica debe poder leerse en 5 segundos y decir una sola cosa. Título que afirma («El sábado concentra el 28% de la semana»), no título que describe («Ventas por día»). Si necesitas explicar la gráfica, la gráfica está mal.

**Habla en dinero y tiempo**

A quien decide no le importan los porcentajes sueltos: le importa cuánto gana, cuánto ahorra o cuánto tarda. Traduce cada hallazgo: «esto son unos $4,000 más al mes si reforzamos el sábado».

> Consejo: Practica tu proyecto de portafolio en voz alta en 2 minutos: conclusión, evidencia, recomendación.

### Cuestionario

**1. ¿Con qué empiezas una presentación de datos?**

- a) Con el proceso completo
- b) Con la conclusión y la recomendación
- c) Con las herramientas usadas

**Respuesta correcta: b) Con la conclusión y la recomendación.** Explicación: Conclusión primero; la evidencia respalda después.

**2. ¿Cuál título de gráfica es mejor?**

- a) Ventas por día
- b) El sábado concentra el 28% de la semana
- c) Gráfica 3

**Respuesta correcta: b) El sábado concentra el 28% de la semana.** Explicación: El título que afirma el hallazgo se entiende en 5 segundos.

**3. Tu hallazgo es «+12% de conversión». ¿Cómo lo presentas?**

- a) Solo el porcentaje
- b) Traducido a dinero o tiempo para el negocio
- c) Con más decimales

**Respuesta correcta: b) Traducido a dinero o tiempo para el negocio.** Explicación: Quien decide piensa en dinero y tiempo, no en porcentajes sueltos.

---

## Lección 21 — Automatizar reportes: trabajar una vez, cobrar siempre

- **ID interno:** `automatizar`
- **Duración indicada:** 12 min
- **Video:** ID `ry1iLZ7SxrM` — «Cómo crear un reporte en Excel que se actualiza solo con Power Query» — https://www.youtube.com/watch?v=ry1iLZ7SxrM (sin duración indicada en el artefacto)
- **Objetivo:** Que el reporte del lunes se haga solo y tú solo lo revises.

### Texto completo

**El reporte manual es una fuga de tiempo**

Si cada lunes copias, pegas y sumas lo mismo, estás pagando horas por algo que una máquina hace en segundos y sin errores. Automatizar es el salto de «hago reportes» a «construyo sistemas», y se paga mejor.

**Tres niveles de automatización**

Nivel 1: Power Query grabando tus pasos de limpieza. Nivel 2: dashboard conectado que se refresca solo (Power BI o Tableau). Nivel 3: un script en Python que baja datos, calcula y genera el reporte o manda el correo.

```
Manual:    2 horas cada lunes
Power Query: 5 minutos de revisión
Script:      0 minutos, llega solo
```

**Automatiza lo repetido, no lo raro**

Automatiza lo que haces igual cada semana. Lo que cambia cada vez déjalo manual. Y deja siempre una revisión humana rápida: un dato raro de entrada puede producir un reporte raro en silencio.

> Consejo: Tu primer candidato a automatizar: el reporte que más odias hacer a mano.

### Cuestionario

**1. ¿Qué conviene automatizar primero?**

- a) Lo que haces una vez al año
- b) Lo repetido e igual cada semana
- c) Todo, sin revisar

**Respuesta correcta: b) Lo repetido e igual cada semana.** Explicación: La repetición idéntica es donde la máquina gana y tú recuperas horas.

**2. Power Query automatiza…**

- a) Los pasos de limpieza de datos
- b) Las ventas
- c) Las reuniones

**Respuesta correcta: a) Los pasos de limpieza de datos.** Explicación: Graba tu limpieza y la repite sola con datos nuevos.

**3. Un reporte 100% automático necesita…**

- a) Nada más
- b) Una revisión humana rápida
- c) Más colores

**Respuesta correcta: b) Una revisión humana rápida.** Explicación: Datos raros de entrada producen reportes raros en silencio: revisa.

---

# Módulo 7 · Inglés básico para analistas (incluido)

## Lección 22 — Inglés de Excel: las palabras de tu pantalla

- **ID interno:** `ingles-excel`
- **Duración indicada:** 10 min
- **Video:** ID `BTDdF3L7mcs` — «Excel en inglés explicado en español: limpieza de datos» — https://www.youtube.com/watch?v=BTDdF3L7mcs (sin duración indicada en el artefacto)
- **Objetivo:** Entender los menús y fórmulas de Excel en inglés sin traductor.

### Texto completo

**Las fórmulas cambian de nombre**

En Excel en inglés, SUMA es SUM, PROMEDIO es AVERAGE, CONTAR es COUNT y BUSCARV es VLOOKUP. La lógica es la misma; solo cambia la palabra. Aprende estos pares y ya puedes trabajar en cualquier oficina con Excel en inglés.

```
SUMA = SUM        PROMEDIO = AVERAGE
CONTAR = COUNT    BUSCARV = VLOOKUP
SI = IF           SUMAR.SI = SUMIF
```

**Palabras de la pantalla**

Sheet es hoja, cell es celda, row es fila, column es columna, chart es gráfica, filter es filtro y sort es ordenar. Pivot table es la tabla dinámica: la frase que más verás en vacantes.

```
sheet = hoja      cell = celda
row = fila        column = columna
pivot table = tabla dinámica
```

**Frases para pedir y entregar**

«Can you send me the file?» = ¿me mandas el archivo? «I updated the report» = ya actualicé el reporte. «The total doesn't match» = el total no cuadra. Tres frases que usarás cada semana.

> Consejo: Practica en voz alta con tu mentor: pídele «practiquemos inglés de Excel» en la pestaña Mentor.

### Cuestionario

**1. PROMEDIO en Excel en inglés es…**

- a) SUM
- b) AVERAGE
- c) COUNT

**Respuesta correcta: b) AVERAGE.** Explicación: AVERAGE es promedio. SUM es suma y COUNT es contar.

**2. «Pivot table» significa…**

- a) Tabla dinámica
- b) Hoja de cálculo
- c) Gráfica de pastel

**Respuesta correcta: a) Tabla dinámica.** Explicación: Pivot table es la tabla dinámica, palabra clave en vacantes.

**3. «The total doesn't match» significa…**

- a) El total es correcto
- b) El total no cuadra
- c) Falta el total

**Respuesta correcta: b) El total no cuadra.** Explicación: Match es coincidir/cuadrar; doesn't match es que no cuadra.

---

## Lección 23 — Inglés de SQL: ya lo hablas sin saber

- **ID interno:** `ingles-sql`
- **Duración indicada:** 10 min
- **Video:** ID `GRSy4KnDsj8` — «SQL en español: la sentencia WHERE, palabra por palabra» — https://www.youtube.com/watch?v=GRSy4KnDsj8 (sin duración indicada en el artefacto)
- **Objetivo:** Leer consultas y errores de SQL entendiendo cada palabra.

### Texto completo

**SQL ya es inglés**

SELECT es «selecciona», FROM es «desde», WHERE es «donde», GROUP BY es «agrupa por» y ORDER BY es «ordena por». Cada consulta es una frase: «Selecciona producto desde ventas donde precio mayor a 100». Ya sabes inglés de SQL.

```
SELECT = selecciona   FROM = desde
WHERE = donde         JOIN = unir
GROUP BY = agrupa por ORDER BY = ordena por
```

**Palabras de las tablas**

Table es tabla, query es consulta, database es base de datos, primary key es llave primaria y null es vacío/nulo. «Run the query» es ejecutar la consulta.

**Errores comunes en inglés**

«Syntax error» es error de escritura. «Column not found» es columna no encontrada, casi siempre un nombre mal escrito. «Permission denied» es sin permiso. Leer el error con calma resuelve la mitad de los problemas.

> Consejo: Cuando SQL te dé un error, tradúcelo palabra por palabra antes de buscar ayuda: casi siempre dice exactamente qué está mal.

### Cuestionario

**1. WHERE significa…**

- a) Desde
- b) Donde
- c) Ordena

**Respuesta correcta: b) Donde.** Explicación: WHERE pone la condición: «donde el precio sea mayor a…».

**2. «Column not found» te está diciendo…**

- a) Sin permiso
- b) Columna no encontrada
- c) Error de sintaxis

**Respuesta correcta: b) Columna no encontrada.** Explicación: Revisa el nombre de la columna: suele estar mal escrito.

**3. «Run the query» es…**

- a) Borrar la tabla
- b) Ejecutar la consulta
- c) Crear la base

**Respuesta correcta: b) Ejecutar la consulta.** Explicación: Run es ejecutar/correr; query es la consulta.

---

## Lección 24 — Inglés de Python y pandas

- **ID interno:** `ingles-python`
- **Duración indicada:** 10 min
- **Video:** ID `nqsM4daPF14` — «Inglés para programadores: clase grabada en español» — https://www.youtube.com/watch?v=nqsM4daPF14 (sin duración indicada en el artefacto)
- **Objetivo:** Entender el código que lees y los errores que te salen.

### Texto completo

**El código se lee como frases**

import es importar, print es imprimir/mostrar, mean es promedio, sum es suma, head es «la cabeza» (las primeras filas) y describe es describir/resumir. datos.groupby('producto').sum() se lee: «datos, agrupa por producto, suma».

```
mean() = promedio    head() = primeras filas
describe() = resumen drop = quitar
merge = unir         sort = ordenar
```

**Errores que verás seguido**

«NameError» es un nombre que no existe, casi siempre mal escrito. «KeyError» es una columna que no está. «File not found» es archivo no encontrado: revisa la ruta y el nombre.

**Buscar ayuda en inglés**

La mejor ayuda técnica está en inglés. Busca el mensaje de error exacto entre comillas más «pandas». No necesitas entender todo: busca el código de la respuesta y pruébalo con tu caso pequeño.

> Consejo: Guarda tus errores resueltos en una nota: la próxima vez te ahorras la búsqueda.

### Cuestionario

**1. datos['precio'].mean() calcula…**

- a) El total
- b) El promedio
- c) El máximo

**Respuesta correcta: b) El promedio.** Explicación: mean es promedio en inglés.

**2. «KeyError» en pandas suele significar…**

- a) La columna no existe
- b) Sin internet
- c) Archivo dañado

**Respuesta correcta: a) La columna no existe.** Explicación: Pediste una columna que no está, o el nombre está mal escrito.

**3. merge en pandas es…**

- a) Ordenar
- b) Unir tablas
- c) Borrar filas

**Respuesta correcta: b) Unir tablas.** Explicación: merge une tablas por su llave, como el JOIN de SQL.

---

## Lección 25 — Leer una vacante en inglés sin miedo

- **ID interno:** `ingles-vacantes`
- **Duración indicada:** 10 min
- **Video:** ID `Sq1eS8_TjNI` — «Oferta de trabajo en inglés: salario y condiciones» — https://www.youtube.com/watch?v=Sq1eS8_TjNI (sin duración indicada en el artefacto)
- **Objetivo:** Entender qué pide una vacante de analista y si te conviene postularte.

### Texto completo

**Las palabras de siempre**

Requirements son requisitos, experience es experiencia, skills son habilidades, full-time es tiempo completo, remote es remoto y salary es sueldo. «At least 2 years» es «al menos 2 años».

```
requirements = requisitos  skills = habilidades
full-time = tiempo completo remote = remoto
salary = sueldo             apply = postularse
```

**Frases que se repiten**

«Strong Excel skills» es dominio fuerte de Excel. «Attention to detail» es atención al detalle. «Work with large datasets» es trabajar con conjuntos de datos grandes. Si entiendes estas tres, entiendes media vacante.

**La verdad sobre el inglés y el sueldo**

En México hay más de 2,000 vacantes de analista y el sueldo junior local va de $15,000 a $25,000 MXN al mes, mucho sin inglés avanzado. Los puestos remotos en dólares piden inglés fluido: este inglés básico es tu primer escalón, no la meta final.

> Consejo: Lee una vacante real hoy y subraya las palabras que no conozcas: son tu lista de estudio de la semana.

### Cuestionario

**1. «Requirements» en una vacante es…**

- a) Sueldo
- b) Requisitos
- c) Horario

**Respuesta correcta: b) Requisitos.** Explicación: Requirements es lo que piden para el puesto.

**2. «Strong Excel skills» significa…**

- a) Excel básico
- b) Dominio fuerte de Excel
- c) Sin Excel

**Respuesta correcta: b) Dominio fuerte de Excel.** Explicación: Strong es fuerte; skills son habilidades.

**3. Los puestos remotos en dólares normalmente piden…**

- a) Nada especial
- b) Inglés fluido
- c) Solo Excel

**Respuesta correcta: b) Inglés fluido.** Explicación: Por eso este curso empieza por el mercado de México y te da el inglés básico como escalón.

---

## Lección 26 — Tu entrevista en inglés: lo básico que sí te preguntan

- **ID interno:** `ingles-entrevista`
- **Duración indicada:** 12 min
- **Video:** ID `FOZXPOcTAg0` — «Preguntas de entrevista de trabajo en inglés y cómo contestarlas» — https://www.youtube.com/watch?v=FOZXPOcTAg0 (sin duración indicada en el artefacto)
- **Objetivo:** Responder en inglés las 5 preguntas más comunes de una entrevista de analista.

### Texto completo

**Preséntate en 30 segundos**

«Hello, my name is… I work in administration and I use Excel every day. Now I am learning SQL and Power BI to become a data analyst.» Eso dice quién eres, qué haces y hacia dónde vas. Practícalo hasta que salga sin pensar.

```
I work in… = Trabajo en…
I use Excel every day = Uso Excel diario
I am learning… = Estoy aprendiendo…
```

**Las preguntas de siempre**

«Tell me about yourself» es háblame de ti. «What is your experience with Excel?» es tu experiencia con Excel. «Why do you want this job?» es por qué quieres este trabajo. Respóndelas con frases cortas y un ejemplo real.

**Si no entiendes, dilo bien**

«Could you repeat that, please?» es ¿puede repetirlo? «Could you speak more slowly?» es ¿puede hablar más despacio? Pedir que repitan es profesional, no es fallar.

> Consejo: Practica con tu mentor: «practiquemos mi entrevista en inglés, pregunta por pregunta».

### Cuestionario

**1. «Tell me about yourself» te pide…**

- a) Tu sueldo
- b) Hablar de ti
- c) Tus defectos

**Respuesta correcta: b) Hablar de ti.** Explicación: Es la pregunta de apertura: quién eres y qué haces.

**2. No entendiste la pregunta. ¿Qué dices?**

- a) Yes
- b) Could you repeat that, please?
- c) I don't know

**Respuesta correcta: b) Could you repeat that, please?** Explicación: Pedir que repitan es profesional y te da tiempo.

**3. «I am learning SQL» significa…**

- a) Ya domino SQL
- b) Estoy aprendiendo SQL
- c) No sé SQL

**Respuesta correcta: b) Estoy aprendiendo SQL.** Explicación: I am learning es «estoy aprendiendo»: honesto y en progreso.

---

## Lección 27 — Inglés de oficina: correos y juntas sin sufrir

- **ID interno:** `ingles-oficina`
- **Duración indicada:** 10 min
- **Video:** ID `zISPQg8oOuo` — «Inglés para el trabajo en 10 minutos» — https://www.youtube.com/watch?v=zISPQg8oOuo (sin duración indicada en el artefacto)
- **Objetivo:** Escribir correos cortos y sobrevivir una junta en inglés.

### Texto completo

**El correo corto que resuelve**

«Hi Ana, attached is the sales report. Sales grew 8% this month. Let me know if you need anything else. Thanks!» Attached es adjunto, grew es creció, let me know es avísame. Cuatro frases y correo enviado.

```
attached = adjunto     grew = creció
let me know = avísame  thanks = gracias
as soon as possible = lo antes posible
```

**Frases de junta**

«Can you share your screen?» es ¿compartes tu pantalla? «I agree» es estoy de acuerdo. «Let me check and get back to you» es déjame revisar y te confirmo. Esta última te salva de responder a ciegas.

**Números en inglés**

Thousand es mil, million es millón, percent es por ciento. «Fifteen thousand pesos» son $15,000. Practica decir tu sueldo meta y tus resultados en voz alta.

> Consejo: Escribe hoy un correo de práctica en inglés y pídele a tu mentor que lo revise.

### Cuestionario

**1. «Attached is the report» significa…**

- a) Falta el reporte
- b) Adjunto va el reporte
- c) Revisa el reporte

**Respuesta correcta: b) Adjunto va el reporte.** Explicación: Attached es adjunto: el archivo va con el correo.

**2. «Let me check and get back to you» sirve para…**

- a) Decir que no
- b) Revisar y confirmar después
- c) Terminar la junta

**Respuesta correcta: b) Revisar y confirmar después.** Explicación: Te da tiempo de verificar antes de responder.

**3. «Fifteen thousand» es…**

- a) 1,500
- b) 15,000
- c) 150,000

**Respuesta correcta: b) 15,000.** Explicación: Fifteen es quince y thousand es mil: 15,000.

---

# Módulo 8 · Inglés intermedio (extra $500/mes)

## Lección 28 — Presentar tu dashboard en inglés

- **ID interno:** `ingles2-dashboard`
- **Duración indicada:** 14 min
- **Video:** ID `5F90ML-uI-M` — «Cómo presentar en inglés en el trabajo: frases para empezar» — https://www.youtube.com/watch?v=5F90ML-uI-M (sin duración indicada en el artefacto)
- **Objetivo:** Explicar hallazgos y recomendaciones en inglés con estructura profesional.

### Texto completo

**La estructura que funciona**

Conclusión primero, también en inglés: «Sales grew 8% this month, mainly on Saturdays. I recommend adding staff on weekends.» Hallazgo, causa probable, recomendación. Tres frases y presentaste como analista.

```
Sales grew… = Las ventas crecieron…
mainly = principalmente
I recommend… = Recomiendo…
```

**Comparar sin enredarte**

«Compared to last month» es comparado con el mes pasado. «Higher than» es mayor que, «lower than» es menor que. «The best-selling product is…» es el producto que más se vende es…

**Responder preguntas difíciles**

«That's a good question. Let me verify the data and follow up today.» Reconoces, verificas y das fecha. Nunca inventes un número en vivo, en ningún idioma.

> Consejo: Graba tu presentación de 1 minuto en el teléfono y escúchala: la segunda vez siempre sale mejor.

### Cuestionario

**1. «Sales grew 8%, mainly on Saturdays» dice que…**

- a) Bajaron los sábados
- b) Crecieron 8%, sobre todo los sábados
- c) Solo se vende el sábado

**Respuesta correcta: b) Crecieron 8%, sobre todo los sábados.** Explicación: Grew es creció y mainly es principalmente.

**2. «Compared to last month» significa…**

- a) El mes que viene
- b) Comparado con el mes pasado
- c) Sin comparación

**Respuesta correcta: b) Comparado con el mes pasado.** Explicación: Es la frase estándar para comparar periodos.

**3. Te preguntan un número que no tienes. ¿Qué dices?**

- a) Un número aproximado inventado
- b) Let me verify the data and follow up today
- c) I don't know

**Respuesta correcta: b) Let me verify the data and follow up today.** Explicación: Verificar y dar fecha es la respuesta profesional.

---

## Lección 29 — Reuniones en inglés: opinar y negociar

- **ID interno:** `ingles2-reuniones`
- **Duración indicada:** 14 min
- **Video:** ID `tbT7zKRAzyw` — «Cómo discrepar en inglés sin sonar grosero» — https://www.youtube.com/watch?v=tbT7zKRAzyw (sin duración indicada en el artefacto)
- **Objetivo:** Dar tu opinión, pedir aclaraciones y cerrar acuerdos en una junta.

### Texto completo

**Opinar con fundamento**

«Based on the data, I think we should…» es con base en los datos, creo que deberíamos… «The numbers show that…» es los números muestran que… Tu opinión con datos pesa más que la de quien solo opina.

**Pedir aclaraciones sin frenar**

«Just to confirm, do you mean…?» es solo para confirmar, ¿quieres decir…? «What is the deadline?» es ¿cuál es la fecha límite? Confirmar en voz alta evita retrabajos.

**Cerrar con acuerdos**

«So, to summarize: I will send the report on Friday.» Resumir acuerdos y responsables al final es la marca de un profesional, en español y en inglés.

> Consejo: Después de cada junta, manda un correo corto con los acuerdos: practicas inglés y dejas evidencia.

### Cuestionario

**1. «Based on the data» significa…**

- a) Sin datos
- b) Con base en los datos
- c) Datos viejos

**Respuesta correcta: b) Con base en los datos.** Explicación: Es la frase para respaldar tu opinión con evidencia.

**2. «What is the deadline?» pregunta por…**

- a) El presupuesto
- b) La fecha límite
- c) El responsable

**Respuesta correcta: b) La fecha límite.** Explicación: Deadline es fecha límite de entrega.

**3. Cerrar una junta resumiendo acuerdos sirve para…**

- a) Alargar la junta
- b) Evitar malentendidos y retrabajos
- c) Impresionar

**Respuesta correcta: b) Evitar malentendidos y retrabajos.** Explicación: Acuerdos claros con responsable y fecha: eso es profesionalismo.

---

## Lección 30 — Entrevista completa en inglés

- **ID interno:** `ingles2-entrevista`
- **Duración indicada:** 16 min
- **Video:** ID `iEHa5DzXZD4` — «Entrevista de trabajo en inglés, nivel intermedio» — https://www.youtube.com/watch?v=iEHa5DzXZD4 (sin duración indicada en el artefacto)
- **Objetivo:** Sostener una entrevista de analista en inglés de principio a fin.

### Texto completo

**Cuenta un proyecto con estructura**

Situación, tarea, acción, resultado: «Our sales report took two hours every Monday. I automated it with Power Query. Now it takes five minutes.» Problema, lo que hiciste, el resultado con número. Esa historia vende.

```
It took two hours = Tomaba dos horas
I automated it = Lo automaticé
Now it takes five minutes = Ahora toma cinco minutos
```

**Preguntas técnicas frecuentes**

«What is the difference between INNER JOIN and LEFT JOIN?» «How do you clean messy data?» «Which chart would you use?» Prepáralas con tus proyectos reales: la respuesta con ejemplo gana.

**Pregunta tú también**

«What tools does the team use?» «What would success look like in the first three months?» Preguntar bien demuestra interés y te dice si el puesto te conviene.

> Consejo: Simula la entrevista completa con tu mentor, en inglés, y pide corrección frase por frase.

### Cuestionario

**1. La mejor forma de contar un proyecto es…**

- a) Listar herramientas
- b) Situación, acción y resultado con número
- c) Hablar 10 minutos

**Respuesta correcta: b) Situación, acción y resultado con número.** Explicación: Problema, lo que hiciste y el impacto medible: eso convence.

**2. «How do you clean messy data?» pregunta…**

- a) Cómo limpias datos desordenados
- b) Qué datos tienes
- c) Cuánto cobras

**Respuesta correcta: a) Cómo limpias datos desordenados.** Explicación: Messy es desordenado: es pregunta técnica clásica.

**3. «What would success look like…?» sirve para…**

- a) Pedir sueldo
- b) Saber qué esperan de ti en el puesto
- c) Terminar la entrevista

**Respuesta correcta: b) Saber qué esperan de ti en el puesto.** Explicación: Preguntar por el éxito esperado te posiciona como profesional.

---

## Lección 31 — Correos profesionales en inglés

- **ID interno:** `ingles2-correos`
- **Duración indicada:** 12 min
- **Video:** ID `nY64Jgl5RwI` — «Correos profesionales en inglés: plantillas y trucos» — https://www.youtube.com/watch?v=nY64Jgl5RwI (sin duración indicada en el artefacto)
- **Objetivo:** Escribir correos claros de reporte, seguimiento y negociación.

### Texto completo

**Asunto que se abre**

«Weekly sales report — up 8%» dice qué es y el hallazgo. Asuntos vagos como «Report» se pierden. El asunto es tu titular: específico y con número si lo hay.

**Seguimiento sin sonar insistente**

«Just following up on my previous email.» es solo dando seguimiento a mi correo anterior. «Please let me know by Thursday» pone fecha amable y clara.

**Pedir datos o tiempo**

«Could you share the updated file?» «I need one more day to verify the numbers.» Pedir con claridad y fecha es profesional; desaparecer no.

> Consejo: Crea tus plantillas: reporte semanal, seguimiento y solicitud. Reusar estructura no es trampa, es sistema.

### Cuestionario

**1. El mejor asunto de correo es…**

- a) Report
- b) Weekly sales report — up 8%
- c) Hello

**Respuesta correcta: b) Weekly sales report — up 8%.** Explicación: Específico y con el hallazgo: se abre y se entiende.

**2. «Just following up» significa…**

- a) Ya no me interesa
- b) Dando seguimiento
- c) Es urgente

**Respuesta correcta: b) Dando seguimiento.** Explicación: Es la frase estándar de seguimiento amable.

**3. «I need one more day to verify the numbers» comunica…**

- a) Que no lo harás
- b) Que necesitas un día más para verificar
- c) Que ya terminaste

**Respuesta correcta: b) Que necesitas un día más para verificar.** Explicación: Pedir tiempo con motivo claro es profesional.

---

## Lección 32 — Negociar sueldo y condiciones en inglés

- **ID interno:** `ingles2-negociar`
- **Duración indicada:** 12 min
- **Video:** ID `yRbMkjNmP8g` — «Negociar el sueldo en inglés: expectativas salariales» — https://www.youtube.com/watch?v=yRbMkjNmP8g (sin duración indicada en el artefacto)
- **Objetivo:** Hablar de dinero en inglés con calma y con datos.

### Texto completo

**Tu rango, con fundamento**

«Based on the market and my experience, I am looking for a salary between…» Con base en el mercado y mi experiencia, busco un sueldo entre… Da un rango investigado, no un número al aire.

**Más allá del sueldo**

«Are there opportunities for training?» ¿Hay oportunidades de capacitación? «Is the position remote or on-site?» ¿El puesto es remoto o presencial? El paquete completo importa.

**Cerrar sin quemar puentes**

«Thank you for the offer. Could I have until Friday to decide?» Agradeces y pides tiempo. Decidir con calma, en cualquier idioma, es de profesionales.

> Consejo: Investiga el rango de tu puesto en tu ciudad antes de negociar: negociar sin datos es adivinar.

### Cuestionario

**1. «I am looking for a salary between…» sirve para…**

- a) Rechazar la oferta
- b) Dar tu rango salarial esperado
- c) Pedir vacaciones

**Respuesta correcta: b) Dar tu rango salarial esperado.** Explicación: Presentas tu rango con fundamento de mercado.

**2. «Remote or on-site?» pregunta si el puesto es…**

- a) Temporal o fijo
- b) Remoto o presencial
- c) De medio tiempo

**Respuesta correcta: b) Remoto o presencial.** Explicación: On-site es presencial, en el sitio.

**3. Al recibir una oferta, lo profesional es…**

- a) Aceptar al instante
- b) Agradecer y pedir tiempo para decidir
- c) Pedir el doble

**Respuesta correcta: b) Agradecer y pedir tiempo para decidir.** Explicación: Tiempo para decidir, con agradecimiento, cierra bien.

---

## Lección 33 — Trabajo remoto en inglés: el siguiente nivel

- **ID interno:** `ingles2-remoto`
- **Duración indicada:** 12 min
- **Video:** ID `hPkOx_zebhQ` — «Inglés para programadores: cómo pedir ayuda en el trabajo remoto» — https://www.youtube.com/watch?v=hPkOx_zebhQ (sin duración indicada en el artefacto)
- **Objetivo:** Entender qué piden los puestos remotos y cómo prepararte sin promesas falsas.

### Texto completo

**Lo que de verdad piden**

Inglés fluido para juntas diarias, comunicación escrita clara y autonomía: «async communication» es comunicarte por escrito sin estar todos conectados a la vez. El inglés intermedio te acerca; la fluidez llega practicando meses.

**Tu plan honesto**

Primero el puesto en México con tu portafolio. En paralelo, inglés diario con casos reales de tu trabajo. Cuando puedas sostener una junta y una entrevista completas, postúlate a remotos. Sin atajos ni promesas de dólares fáciles.

**Frases del trabajo remoto**

«I will update the dashboard by EOD» es actualizo el dashboard para fin del día (EOD = end of day). «Blocked by» es bloqueado por. «In progress» es en curso. El idioma del trabajo diario.

> Consejo: Escribe tu avance diario en inglés en una nota, aunque nadie lo lea: es práctica real de async communication.

### Cuestionario

**1. «Async communication» es…**

- a) Juntas todo el día
- b) Comunicarte por escrito sin coincidir en horario
- c) No comunicarte

**Respuesta correcta: b) Comunicarte por escrito sin coincidir en horario.** Explicación: Es la base del trabajo remoto con equipos en otros horarios.

**2. «By EOD» significa…**

- a) Mañana
- b) Para fin del día
- c) Sin fecha

**Respuesta correcta: b) Para fin del día.** Explicación: EOD es end of day: fin del día laboral.

**3. El camino honesto a un puesto remoto es…**

- a) Prometer fluidez sin tenerla
- b) Portafolio + inglés diario hasta sostener juntas y entrevistas
- c) Solo un certificado

**Respuesta correcta: b) Portafolio + inglés diario hasta sostener juntas y entrevistas.** Explicación: Evidencia de trabajo e inglés real, en ese orden y sin atajos.

---

# Resumen del inventario

| Módulo | Lecciones | Verificadas | Sin verificar |
|---|---|---|---|
| Módulo 5 · Dashboards, IA y proyecto | 5 (12, 13, 14, 15 y 34) | 5 | 0 |
| Módulo 6 · Nivel profesional | 6 (16–21) | 6 | 0 |
| Módulo 7 · Inglés básico para analistas (incluido) | 6 (22–27) | 6 | 0 |
| Módulo 8 · Inglés intermedio (extra $500/mes) | 6 (28–33) | 6 | 0 |
| **Total** | **23** | **23** | **0** |

- Todas las lecciones tienen video de YouTube incrustado (23 de 23) y cuestionario de 3 preguntas con respuesta correcta y explicación (69 preguntas en total).
- Ninguna lección quedó como NO VERIFICADA.
# Inventario 04 — Proyectos, empleo, comunidad y garantía — Instituto Nova Tech

- Artefacto: `analisis-de-datos-desde-cero` (Instituto Nova Tech — De Excel a analista de datos)
- Fecha de inventario: 2026-12-11
- Método: solo lectura/inspección. NOTA DE MÉTODO: la herramienta `artifact.inspect` no estaba disponible en esta sesión (el espacio de herramientas `artifact` solo expuso `restore`, `share` y `unshare`), por lo que la inspección se hizo leyendo los archivos fuente del artefacto en `~/workspace/ts-spaces/analisis-de-datos-desde-cero/` (`client/src/projects.ts`, `client/src/course.ts`, `client/src/content.ts`, `client/src/extras.tsx`, `client/src/App.tsx`, `client/src/voice.tsx`, `client/src/tour.tsx`, `server/src/actions.ts`). No se editó nada del artefacto. Los textos que siguen son transcripción literal de esos archivos (lo que el alumno ve en pantalla proviene de ellos; los valores dinámicos como `{PROJECTS.length}` se resuelven a 18 y `{COURSE.length}` a 34).
- Navegación en pantalla: barra inferior fija con 6 secciones: «Programa», «Mentor», «Empleo», «Videos», «Práctica», «Glosario». Los proyectos, el diploma, el plan de empleo, el CV y la garantía viven en la pestaña «Empleo» (título en pantalla: «Proyectos, diploma y vinculación laboral»). El mentor, las sesiones de preguntas y la comunidad viven en la pestaña «Mentor». La garantía también se anuncia en la página de venta.

## 0. Discrepancia de conteo de proyectos — VERIFICADA

- En pantalla se ven **18 proyectos**: el arreglo `PROJECTS` de `client/src/projects.ts` tiene 18 entradas (`p1-ventas-semana` … `p18-automatizar`), y todos los textos de la interfaz usan el valor dinámico `{PROJECTS.length}`, que se resuelve a 18. Ejemplos literales:
  - Pestaña Empleo: «18 proyectos reales revisados por tu mentor, tu diploma descargable y el plan para subir de puesto o cambiar a analista de datos sin dejar tu empleo.»
  - Pestaña Empleo, encabezado de la lista: «18 proyectos con revisión de mentor»
  - Página de venta, lista «Contenido del programa»: «18 proyectos reales revisados por tu mentor, con nota y siguiente paso»
  - Recorrido de bienvenida: «18 proyectos revisados por su mentor»
  - Garantía (página de venta y rastreador): «terminas todas las lecciones y los 18 proyectos revisados por tu mentor Salvador»
- La acción del servidor dice **12**: en `server/src/actions.ts`, la acción `reviewProject` lleva esta descripción literal:
  - «El mentor revisa la entrega de uno de los 12 proyectos: pone nota de 0 a 100, fortalezas, mejoras y el siguiente paso.»
- Discrepancia: **la interfaz anuncia y muestra 18 proyectos; la descripción de la acción del servidor `reviewProject` dice 12**. No hay ningún otro «12 proyectos» en el cliente (búsqueda de «12 proyectos» en `client/src` no devuelve nada). El número 12 no aparece como conteo de proyectos en ninguna pantalla; solo en esa descripción interna del servidor.
- Otros conteos verificados: el curso tiene **34 lecciones** (`ORDER` en `course.ts`, 34 ids) y **8 módulos** (`MODULES`).

## 1. Los 18 proyectos del curso (lista completa)

Ubicación en pantalla: pestaña «Empleo», sección «18 proyectos con revisión de mentor», texto introductorio literal:

> «Hazlos en orden, a tu ritmo. Envía tu entrega y tu mentor te pone nota, fortalezas, mejoras y el siguiente paso.»

Cada proyecto se muestra como tarjeta plegable. La línea cerrada de cada tarjeta muestra: título, herramienta, duración, «Después del paso N» y, si ya fue revisado, «· Nota del mentor: X/100». Al abrirla se ve, en este orden: «Pregunta: …», «Datos: …», lista numerada de pasos, etiqueta «Tu entrega para el mentor», el texto del entregable, un cuadro de texto con placeholder «Escribe aquí tus números, tu método y tu conclusión…», aviso si la entrega tiene entre 1 y 39 caracteres, botones «Enviar a mi mentor para revisión» (o «Enviar otra vez a revisión» si ya hay revisión) y «Guardar borrador», y, si hay revisión, el bloque de revisión (ver §2).

Textos fijos de la tarjeta de proyecto (iguales en los 18):

- Etiqueta del campo de entrega: «Tu entrega para el mentor»
- Placeholder del cuadro de entrega: «Escribe aquí tus números, tu método y tu conclusión…»
- Aviso cuando la entrega tiene menos de 40 caracteres: «Tu entrega necesita al menos 40 caracteres con números y conclusión para que el mentor la revise.»
- Botón de envío (sin revisión previa): «Enviar a mi mentor para revisión»
- Botón de envío (con revisión previa): «Enviar otra vez a revisión»
- Botón de borrador: «Guardar borrador»
- Texto mientras revisa: «El mentor está revisando…»
- El botón de envío está deshabilitado si la entrega tiene menos de 40 caracteres.
- Mensaje de error si la revisión falla (del servidor): «El mentor no pudo revisar en este momento. Su entrega no se perdió: inténtelo otra vez en unos minutos.»

### Cómo se interpreta «Después del paso N»

En la ruta («Programa») cada lección se numera por su posición en el orden del curso (la cabecera de la lección dice «{módulo} · Lección {n} de 34 · {min} min de lectura»). El «paso N» de cada proyecto corresponde a esa numeración. Orden de lecciones (posición → título):

1. ¿Qué es un dato? · 2. Promedio, mediana y moda · 3. Gráficas que se entienden · 4. Estadística aplicada: dispersión y correlación · 5. Hojas de cálculo: tus primeras fórmulas · 6. Tablas dinámicas y BUSCARV · 7. Limpiar datos: el trabajo invisible · 8. SQL: preguntarle a una base de datos · 9. SQL nivel 2: unir tablas con JOIN · 10. Python y pandas: el siguiente nivel · 11. Primer vistazo a la predicción (machine learning) · 12. Power BI: tu primer dashboard · 13. Tableau: el otro dashboard que piden las empresas · 14. IA para analizar: tu tutor, no tu muleta · 15. Tu portafolio: mostrar lo que sabes · 16. ¿Es real o fue suerte? Muestra e intervalo · 17. SQL nivel 3: funciones ventana · 18. pandas nivel 2: limpiar y unir tablas en código · 19. Pruebas A/B: decidir con evidencia · 20. Contar datos: que te entiendan y te hagan caso · 21. Automatizar reportes: trabajar una vez, cobrar siempre · 22. Inglés Excel (módulo de inglés básico) · 23. Inglés SQL · 24. Inglés Python · 25. Inglés vacantes · 26. Inglés entrevista · 27. Inglés oficina · 28–33. Inglés intermedio (dashboard, reuniones, entrevista, correos, negociar, remoto) · 34. Proyecto final: tu primer análisis completo.

Módulos: «Módulo 1 · Fundamentos», «Módulo 2 · Excel y hojas de cálculo», «Módulo 3 · SQL», «Módulo 4 · Python», «Módulo 5 · Dashboards, IA y proyecto», «Módulo 6 · Nivel profesional», más los módulos 7 y 8 de inglés (definidos en `english.ts`).

### Proyecto 1 — «1. Las ventas de una semana»

- Herramienta: «Excel / Sheets»
- Duración: «≈1 h»
- Aparece: «Después del paso 2» (paso 2 = lección «Promedio, mediana y moda»)
- Pregunta: «¿Qué día vende más un negocio y cuánto vende un día típico?»
- Datos: «Los números de la pestaña Practicar, o ventas reales de un negocio que conozcas.»
- Pasos:
  1. «Escribe las ventas de 7 días en una tabla: día y monto.»
  2. «Calcula total, promedio, mediana, mayor y menor con fórmulas.»
  3. «Haz una gráfica de barras y marca el mejor día.»
  4. «Escribe tu conclusión: hallazgo con números + una acción recomendada.»
- Entregable (texto «Tu entrega para el mentor»): «Pega aquí tu conclusión con los números que encontraste (total, promedio, mediana, mejor día) y tu recomendación.»

### Proyecto 2 — «2. ¿En qué se va el dinero?»

- Herramienta: «Excel / Sheets»
- Duración: «≈2 h»
- Aparece: «Después del paso 5» (paso 5 = «Hojas de cálculo: tus primeras fórmulas»)
- Pregunta: «¿En qué categoría gastas más cada mes y dónde podrías recortar?»
- Datos: «Tus gastos reales de un mes (o los de tu negocio), anotados en una tabla: fecha, categoría, monto.»
- Pasos:
  1. «Anota al menos 30 gastos con fecha, categoría y monto.»
  2. «Suma por categoría con SUMAR.SI o una tabla dinámica.»
  3. «Calcula qué porcentaje del total es cada categoría.»
  4. «Concluye: la categoría mayor, su porcentaje y un recorte concreto con monto.»
- Entregable: «Pega el resumen por categoría con montos y porcentajes, y tu conclusión con el recorte que propones.»

### Proyecto 3 — «3. Limpiar una lista sucia»

- Herramienta: «Excel + Power Query»
- Duración: «≈2 h»
- Aparece: «Después del paso 7» (paso 7 = «Limpiar datos: el trabajo invisible»)
- Pregunta: «¿Cuántos clientes reales hay en una lista con duplicados y nombres mal escritos?»
- Datos: «Una lista de clientes o productos tuya, o crea una de 40 filas con errores a propósito: «Playera», «playera», «PLAYERA», duplicados y vacíos.»
- Pasos:
  1. «Trabaja en una copia, nunca en el original.»
  2. «Quita duplicados y unifica nombres (mayúsculas, acentos, espacios).»
  3. «Decide qué hacer con los vacíos y anota tu decisión.»
  4. «Cuenta antes y después: cuántas filas había y cuántas quedaron limpias.»
- Entregable: «Pega cuántas filas había, cuántas quedaron, qué errores encontraste y cómo los arreglaste.»

### Proyecto 4 — «4. Resumen con tabla dinámica»

- Herramienta: «Excel»
- Duración: «≈2 h»
- Aparece: «Después del paso 6» (paso 6 = «Tablas dinámicas y BUSCARV»)
- Pregunta: «¿Qué producto deja más dinero cada mes?»
- Datos: «Ventas con fecha, producto y monto. Si no tienes, inventa una tabla de práctica de 60 ventas y dilo en tu entrega.»
- Pasos:
  1. «Convierte tus datos en Tabla oficial (Ctrl+T).»
  2. «Crea la tabla dinámica: producto en filas, mes en columnas, suma de monto en valores.»
  3. «Ordena de mayor a menor y encuentra el producto líder y su mes más fuerte.»
  4. «Concluye con números: cuánto deja el líder contra el último.»
- Entregable: «Pega el resumen por producto (totales), el mes más fuerte y tu conclusión con recomendación.»

### Proyecto 5 — «5. Preguntarle a una tienda con SQL»

- Herramienta: «SQL»
- Duración: «≈2 h»
- Aparece: «Después del paso 8» (paso 8 = «SQL: preguntarle a una base de datos»)
- Pregunta: «¿Qué productos se venden más y cuáles dejan más ingreso?»
- Datos: «La tabla productos de la pestaña Practicar, o una tabla tuya en cualquier editor SQL gratuito en línea.»
- Pasos:
  1. «Escribe una consulta que ordene por vendidos (ORDER BY … DESC).»
  2. «Escribe otra que calcule ingreso = precio × vendidos y ordene por ingreso.»
  3. «Escribe una con WHERE: solo productos con precio mayor a un monto que elijas.»
  4. «Compara: ¿el más vendido es también el que más deja? Explica con números.»
- Entregable: «Pega tus 3 consultas SQL y la respuesta a la pregunta final, con los números que devolvieron.»

### Proyecto 6 — «6. Los clientes que más compran (JOIN)»

- Herramienta: «SQL»
- Duración: «≈3 h»
- Aparece: «Después del paso 9» (paso 9 = «SQL nivel 2: unir tablas con JOIN»)
- Pregunta: «¿Quiénes son los 5 mejores clientes y quiénes nunca han comprado?»
- Datos: «Dos tablas: clientes (id, nombre, ciudad) y ventas (id, cliente_id, monto). Crea datos de práctica si no tienes reales y dilo en la entrega.»
- Pasos:
  1. «Une ventas con clientes usando JOIN por cliente_id = id.»
  2. «Agrupa por cliente con GROUP BY y suma el monto; ordena de mayor a menor.»
  3. «Usa LEFT JOIN desde clientes para encontrar los que nunca compraron.»
  4. «Usa HAVING para quedarte solo con clientes arriba de un monto que elijas.»
- Entregable: «Pega tu consulta con JOIN y GROUP BY, el top de clientes con montos y cuántos nunca compraron.»

### Proyecto 7 — «7. Tu primer análisis en Python»

- Herramienta: «Python + pandas»
- Duración: «≈3 h»
- Aparece: «Después del paso 10» (paso 10 = «Python y pandas: el siguiente nivel»)
- Pregunta: «Lo mismo que en Excel, pero en código: ¿qué producto deja más y cómo va el promedio?»
- Datos: «Un archivo CSV de ventas (el tuyo o uno de práctica) abierto en Google Colab, gratis y sin instalar.»
- Pasos:
  1. «Carga el CSV con pd.read_csv y mira las primeras filas con head().»
  2. «Saca el resumen rápido con describe().»
  3. «Agrupa por producto con groupby y suma el monto.»
  4. «Escribe qué encontraste y en qué se pareció a hacerlo en Excel.»
- Entregable: «Pega tu código, la salida del groupby con números y tu conclusión.»

### Proyecto 8 — «8. ¿Se mueven juntas dos cosas?»

- Herramienta: «Excel o Python»
- Duración: «≈2 h»
- Aparece: «Después del paso 4» (paso 4 = «Estadística aplicada: dispersión y correlación»)
- Pregunta: «¿Los días de más publicidad (o más calor, o más visitas) son los de más venta?»
- Datos: «Al menos 14 días con dos números por día: por ejemplo gasto en publicidad y ventas, o visitas y pedidos.»
- Pasos:
  1. «Arma la tabla con las dos columnas, día por día.»
  2. «Calcula la correlación (=COEF.DE.CORREL en Excel).»
  3. «Haz una gráfica de dispersión y mira la forma de los puntos.»
  4. «Concluye con cuidado: qué dice la correlación y qué otra explicación podría haber.»
- Entregable: «Pega el valor de correlación, qué significa en palabras simples y la otra explicación posible que consideraste.»

### Proyecto 9 — «9. Dashboard en Power BI»

- Herramienta: «Power BI»
- Duración: «≈4 h»
- Aparece: «Después del paso 12» (paso 12 = «Power BI: tu primer dashboard»)
- Pregunta: «¿Cómo va el negocio de un vistazo: ventas, mejor producto y tendencia?»
- Datos: «Tu tabla de ventas de los proyectos anteriores, conectada a Power BI Desktop (gratis).»
- Pasos:
  1. «Conecta la fuente y limpia con Power Query si hace falta.»
  2. «Crea 4 tarjetas KPI: total, promedio diario, mejor producto, número de ventas.»
  3. «Agrega una gráfica de tendencia por fecha y una de barras por producto.»
  4. «Agrega un filtro por mes y prueba que todo se actualiza.»
- Entregable: «Describe tu dashboard: los 4 KPI con sus valores, qué gráficas pusiste y qué se ve de un vistazo.»

### Proyecto 10 — «10. Dashboard en Tableau»

- Herramienta: «Tableau Public»
- Duración: «≈4 h»
- Aparece: «Después del paso 13» (paso 13 = «Tableau: el otro dashboard que piden las empresas»)
- Pregunta: «La misma historia de ventas, contada en Tableau: ¿qué cambia contra Power BI?»
- Datos: «La misma tabla de ventas, en Tableau Public (gratis). Ojo: lo que publiques ahí queda público, usa datos de práctica si son sensibles.»
- Pasos:
  1. «Conecta tu archivo y revisa dimensiones y medidas.»
  2. «Crea una gráfica de barras por producto y una de líneas por fecha.»
  3. «Arma el dashboard con filtro interactivo.»
  4. «Compara: qué te costó más y qué te gustó más contra Power BI.»
- Entregable: «Describe tu dashboard de Tableau, los hallazgos con números y tu comparación honesta con Power BI.»

### Proyecto 11 — «11. IA como tutor, no como muleta»

- Herramienta: «IA + Excel/SQL»
- Duración: «≈2 h»
- Aparece: «Después del paso 14» (paso 14 = «IA para analizar: tu tutor, no tu muleta»)
- Pregunta: «¿Puedes usar la IA para aprender más rápido sin que te engañe?»
- Datos: «Una fórmula o consulta que no entiendas, y la IA de tu preferencia (incluido tu mentor de este curso).»
- Pasos:
  1. «Pide a la IA que te explique la fórmula paso a paso, sin resolverte todo.»
  2. «Pídele una fórmula o consulta para un problema tuyo.»
  3. «Verifica el resultado a mano con un caso pequeño que puedas comprobar.»
  4. «Anota si la IA se equivocó en algo y cómo lo detectaste.»
- Entregable: «Pega la fórmula o consulta, cómo la verificaste con tu caso pequeño y qué error o acierto encontraste.»

### Proyecto 12 — «12. Proyecto de portafolio completo»

- Herramienta: «La que domines»
- Duración: «≈6 h»
- Aparece: «Al final del curso» (sin número de paso; es el único proyecto sin «Después del paso N»)
- Pregunta: «Un análisis completo de un negocio real: pregunta, datos, limpieza, hallazgo y recomendación.»
- Datos: «Datos reales tuyos o de un negocio que conozcas. Es la pieza que enseñarás para conseguir trabajo o clientes.»
- Pasos:
  1. «Escribe la pregunta de negocio en una frase.»
  2. «Limpia los datos y anota qué arreglaste.»
  3. «Calcula y grafica: al menos 3 hallazgos con números.»
  4. «Cierra con recomendaciones concretas: qué hacer, cuánto ganaría o ahorraría.»
  5. «Cuéntalo en media página, sin tecnicismos, como para quien contrata.»
- Entregable: «Pega tu historia completa en media página: pregunta, datos, 3 hallazgos con números y recomendaciones.»

### Proyecto 13 — «13. Inventario ABC: qué cuidar y qué soltar»

- Herramienta: «Excel o SQL»
- Duración: «≈3 h»
- Aparece: «Después del paso 6» (paso 6 = «Tablas dinámicas y BUSCARV»)
- Pregunta: «¿Qué pocos productos generan casi todo el dinero y cuáles solo ocupan espacio?»
- Datos: «Ventas por producto de al menos un mes: producto, unidades, ingreso.»
- Pasos:
  1. «Ordena los productos por ingreso, de mayor a menor.»
  2. «Calcula el porcentaje acumulado: ¿cuántos productos suman el 80% del ingreso? (grupo A)»
  3. «Marca B (siguiente 15%) y C (el resto).»
  4. «Recomienda: qué nunca debe faltar, qué vigilar y qué dejar de comprar.»
- Entregable: «Pega tus grupos A, B y C con productos y porcentajes, y tu recomendación de inventario.»

### Proyecto 14 — «14. Embudo de ventas: dónde se pierden los clientes»

- Herramienta: «Excel / dashboard»
- Duración: «≈3 h»
- Aparece: «Después del paso 12» (paso 12 = «Power BI: tu primer dashboard»)
- Pregunta: «De cada 100 interesados, ¿cuántos compran y en qué paso se pierde la mayoría?»
- Datos: «Conteos de un proceso real: visitas o mensajes, cotizaciones, pedidos, pagos. De tu negocio o de práctica, dilo en la entrega.»
- Pasos:
  1. «Anota cuántos llegan a cada paso del embudo.»
  2. «Calcula la conversión de cada paso: cuántos pasan al siguiente, en porcentaje.»
  3. «Encuentra el paso con la peor conversión: ahí está la fuga.»
  4. «Propón una mejora para ese paso y cuánto venderías de más si mejora 10 puntos.»
- Entregable: «Pega tu embudo con números y conversiones, la fuga principal y tu propuesta con su impacto en dinero.»

### Proyecto 15 — «15. Clientes que vuelven (retención)»

- Herramienta: «SQL o pandas»
- Duración: «≈4 h»
- Aparece: «Después del paso 18» (paso 18 = «pandas nivel 2: limpiar y unir tablas en código»)
- Pregunta: «¿Cuántos clientes compran una sola vez y cuántos regresan?»
- Datos: «Ventas con cliente_id y fecha, de al menos 3 meses. Reales o de práctica, dilo en la entrega.»
- Pasos:
  1. «Cuenta compras por cliente y separa: una vez, dos veces, tres o más.»
  2. «Calcula qué porcentaje del ingreso viene de clientes que repiten.»
  3. «Encuentra clientes que compraban y dejaron de venir hace más de 60 días.»
  4. «Recomienda una acción para recuperarlos y a cuántos afectaría.»
- Entregable: «Pega tus conteos por frecuencia, el porcentaje de ingreso de los que repiten y tu plan de recuperación.»

### Proyecto 16 — «16. Precios y margen: vender más no siempre es ganar más»

- Herramienta: «Excel»
- Duración: «≈3 h»
- Aparece: «Después del paso 4» (paso 4 = «Estadística aplicada: dispersión y correlación»)
- Pregunta: «¿Qué producto deja más ganancia real después de costos?»
- Datos: «Tus productos con precio de venta, costo y unidades vendidas al mes.»
- Pasos:
  1. «Calcula margen por unidad: precio menos costo, y su porcentaje.»
  2. «Calcula ganancia mensual por producto: margen × unidades.»
  3. «Compara el ranking por ventas contra el ranking por ganancia.»
  4. «Recomienda: qué empujar, qué subir de precio y qué descontinuar, con números.»
- Entregable: «Pega tu tabla de márgenes y ganancias, los dos rankings y tu recomendación de precios.»

### Proyecto 17 — «17. Tu primera prueba A/B real»

- Herramienta: «Negocio + Excel»
- Duración: «≈1 semana»
- Aparece: «Después del paso 20» (paso 20 = «Contar datos: que te entiendan y te hagan caso»)
- Pregunta: «¿Funciona mejor la versión A o la B de tu anuncio, precio o mensaje?»
- Datos: «Dos versiones mostradas al mismo tiempo a grupos parecidos: dos anuncios, dos mensajes de WhatsApp, dos precios en días alternos equivalentes.»
- Pasos:
  1. «Define antes: qué cambia (una sola cosa), qué medirás y cuántos datos juntarás.»
  2. «Corre la prueba el tiempo definido, sin detenerla antes.»
  3. «Compara resultados con números y considera si la diferencia pudo ser suerte.»
  4. «Decide y explica: qué versión queda y por qué, con la evidencia.»
- Entregable: «Pega tu diseño de prueba, los resultados de A y B con números y tu decisión fundamentada.»

### Proyecto 18 — «18. Automatiza tu reporte semanal»

- Herramienta: «Power Query / Python»
- Duración: «≈4 h»
- Aparece: «Después del paso 22» (paso 22 = lección de inglés «Inglés Excel» del módulo de inglés básico)
- Pregunta: «¿Puedes pasar tu reporte más repetido de horas a minutos?»
- Datos: «El reporte que haces igual cada semana, con su archivo de datos más reciente.»
- Pasos:
  1. «Anota los pasos manuales que haces hoy y cuánto tardan.»
  2. «Graba la limpieza en Power Query o escríbela en pandas.»
  3. «Conecta el dashboard o genera la tabla final automáticamente.»
  4. «Mide el tiempo nuevo y calcula las horas que ahorras al mes.»
- Entregable: «Pega tus pasos antes y después, el tiempo ahorrado al mes y qué revisión humana dejaste.»

### Rúbrica de revisión (no se muestra en pantalla como rúbrica; es la instrucción que recibe el mentor en el servidor)

La rúbrica NO aparece escrita en la tarjeta del proyecto para el alumno. Existe solo en el prompt de la acción `reviewProject` (`server/src/actions.ts`):

> «Revísala como mentor exigente y justo, en español simple. Rúbrica: 1) pregunta clara, 2) datos y método correctos para la herramienta pedida, 3) hallazgo con números concretos, 4) conclusión con acción recomendada. Si la entrega es vaga, sin números o no responde el encargo, la nota debe ser baja y debes decir exactamente qué falta. No inventes datos que no estén en la entrega. La nota es de 0 a 100.»

La revisión devuelta tiene esta forma fija (esquema `reviewSchema`): `score` entero 0–100; `veredicto` (máx. 400 caracteres); `fortalezas`, lista de 1 a 3 textos (máx. 300 caracteres cada uno); `mejoras`, lista de 1 a 3 textos (máx. 300 caracteres cada uno); `siguientePaso` (máx. 400 caracteres). La entrega del alumno debe tener entre 40 y 4,000 caracteres.

## 2. La revisión del mentor

### Qué ve el alumno en la tarjeta del proyecto cuando hay revisión

Bloque verde con este formato exacto (encabezados literales):

- «Nota del mentor: {score}/100» (con icono de premio)
- El veredicto como párrafo libre.
- «Fortalezas» (lista con viñetas)
- «A mejorar» (lista con viñetas)
- «Siguiente paso: {siguientePaso}»

En la línea cerrada de la tarjeta, si el proyecto ya tiene nota, se añade: «· Nota del mentor: {score}/100».

### Textos del chat con el mentor (pestaña «Mentor»)

Título de la pestaña: «Mentoría académica». Texto introductorio literal:

> «Su mentor personal, Salvador, del Instituto Nova Tech, resuelve sus dudas, revisa sus proyectos con retroalimentación formal y lo prepara para entrevistas. Conoce su avance y le exige como corresponde: no hace el trabajo por usted, lo guía y le pregunta. Cada mensaje y revisión de su mentor se puede escuchar en voz alta en español, con reproducir, pausar y detener.»

Sección «Consulta con el mentor». Preguntas rápidas (botones que envían el texto tal cual):

1. «¿Qué me toca estudiar hoy? Dame el plan con minutos.»
2. «Explícame la diferencia entre promedio y mediana con un ejemplo de oficina.»
3. «Revisa mi conclusión del proyecto final y dime cómo mejorarla.»
4. «Practiquemos una entrevista para analista de datos. Hazme la primera pregunta.»
5. «No entiendo el JOIN. Explícamelo paso a paso y hazme una pregunta.»

Saludo inicial (cuando no hay mensajes), texto literal:

> «Soy Salvador, su mentor en este curso. Dígame en qué paso va o qué no le quedó claro, y lo trabajamos. También puedo darle su plan de hoy o practicar una entrevista.»

- Placeholder del cuadro para escribir: «Ejemplo: no entiendo las tablas dinámicas…»
- Etiqueta oculta del cuadro: «Escribe a tu mentor»
- Botón de envío (solo icono, etiqueta accesible): «Enviar mensaje al mentor»
- Mientras responde: «Tu mentor está pensando…»
- Los mensajes del mentor llevan la etiqueta «Tu mentor» encima del texto. Los del alumno van en burbuja de color sin etiqueta.
- Contexto que el mentor recibe sobre el alumno (se arma en `App.tsx`, no se muestra en pantalla): avance («Avance: X de 34 lecciones terminadas (Y%).»), lecciones terminadas por título, siguiente lección, meta y ritmo («Meta: … Ritmo: … minutos al día.»), proyectos revisados («Proyectos revisados por el mentor: {projectId} nota {score}; …» o «ninguno todavía»), y la conclusión del proyecto final o «Aún no escribe la conclusión del proyecto final.»

### Instrucción del mentor (sistema, servidor — no visible en pantalla, pero es lo que rige sus respuestas)

`MENTOR_SYSTEM` en `server/src/actions.ts`, literal:

> «Eres Salvador, el mentor personal del alumno en el curso "De Excel a analista de datos" (Excel, SQL, Python con pandas, Power BI, Tableau, IA e inglés para analistas), para empleados de oficina en México que quieren subir de puesto o cambiar a analista de datos sin dejar su empleo. Habla en español simple y directo, como para alguien de 12 años, formal y preciso, de usted. No supongas el nombre del alumno. Reglas: - Responde corto: máximo unas 180 palabras, salvo que te pidan revisar un trabajo o practicar entrevista. - Explica con un ejemplo concreto de ventas o de un negocio pequeño. - No hagas el trabajo por él: guía paso a paso y termina casi siempre con UNA pregunta corta o UNA tarea pequeña para comprobar que entendió. - Usa solo el avance que te dan en el contexto; no inventes lecciones terminadas, notas ni datos suyos. - Si te pregunta qué sigue hoy, dale un plan concreto con minutos según su ritmo. - Si practican entrevista, haz UNA pregunta a la vez, espera su respuesta y luego corrige con amabilidad y firmeza. - Nunca prometas empleo, ingresos ni un certificado oficial. La constancia del curso es interna. - Si no sabes algo o falta información, dilo claro y pide el dato que falta.»

Mensaje de reserva si el mentor no puede responder (chat): «En este momento no pude responder. Su mensaje quedó guardado: inténtelo otra vez en unos minutos y seguimos desde ahí.»

### Voz del mentor en español (botones Escuchar / Pausar / Detener)

Componente `MentorVoice` (`client/src/voice.tsx`). Aparece junto a: el mensaje del mentor en la tarjeta de «Mentoría académica · Salvador» (ruta), el saludo inicial del chat, cada mensaje del mentor en el chat, cada revisión de proyecto y cada respuesta de sesión de preguntas. Textos y botones literales:

- Etiqueta del grupo: «Voz del mentor» (con icono de altavoz). Atributo accesible: «Escuchar en voz alta: {etiqueta}» (la etiqueta cambia según el contenido: «mensaje de su mentor», «saludo de su mentor», «revisión del mentor: {título del proyecto}», «respuesta de su mentor en la sesión de preguntas», «bienvenida de su mentor a la comunidad»).
- Botón 1: «Escuchar» (icono reproducir). Cuando está en pausa cambia a «Continuar». Etiquetas accesibles: «Reproducir en voz alta: {etiqueta}» / «Continuar escuchando: {etiqueta}». Deshabilitado mientras suena.
- Botón 2: «Pausar» (icono pausa). Etiqueta accesible: «Pausar la voz del mentor: {etiqueta}». Deshabilitado si no está sonando.
- Botón 3: «Detener» (icono cuadrado). Etiqueta accesible: «Detener la voz del mentor: {etiqueta}». Deshabilitado si está en reposo.
- Estado mientras suena: «Reproduciendo en español…»
- Estado en pausa: «En pausa»
- Si el dispositivo no tiene voz: «Este dispositivo no tiene voz disponible para escuchar al mentor.»
- Funcionamiento (código, no texto en pantalla): lectura con `speechSynthesis` del dispositivo, prefiriendo voz masculina en español de México (`es-MX`; luego `es-419`/`es-US`, luego `es-ES`; nombres masculinos como Jorge, Diego, Carlos… suman puntos; nombres femeninos restan). Velocidad 0.98, tono 0.95. El texto se lee limpio de enlaces y formato, en frases cortas. Solo suena una lectura a la vez: al reproducir otra, la anterior se detiene. Si el control sale de pantalla mientras suena, se detiene.
- Texto que se lee en voz alta para una revisión de proyecto (se arma así, literal): «Revisión de su mentor del proyecto {título del proyecto}. Nota: {score} de 100. {veredicto} Fortalezas: {fortalezas unidas por «. »}. A mejorar: {mejoras unidas por «. »}. Siguiente paso: {siguientePaso}»

### Tarjeta del mentor en la ruta («Programa»)

Encabezado: «Mentoría académica · Salvador». Mensajes que muestra según el estado (literales, uno de estos cuatro):

- Curso terminado (100%): «Ruta terminada. Ahora toca portafolio y empleo: en Trabajo tiene su diploma y la lista completa.»
- Meta de hoy cumplida: «Meta de hoy cumplida: {minutos} minutos. Si quiere, un paso más y cerramos el día como se debe.»
- Hay siguiente lección: «Hoy toca «{título de la siguiente lección}». Con {meta} minutos avanza sin dejar su trabajo. Yo reviso lo que produzca.»
- Sin empezar: «Empecemos por el paso 1. Yo le acompaño y reviso cada proyecto.»
- Debajo: «Hoy lleva {minutos de hoy} de {meta} minutos. Registre su estudio:» con botones «+15 min», «+30 min», «+60 min» y «Consultar a mi mentor».

## 3. Sesiones semanales de preguntas

Ubicación: pestaña «Mentor», debajo del chat, sección «Sesiones de preguntas con tu mentor Salvador». Textos literales:

- Descripción: «Cada semana hay sesión grupal de preguntas. Reserva tu lugar, deja tu duda y el mentor Salvador la responde con ejemplo y tarea. La respuesta queda guardada aquí para que la releas.»
- Próxima sesión (caja destacada): «Próxima sesión: Sesión grupal · {próximo jueves, formato «jueves, 17 de diciembre»} · 19:00 (hora CDMX)». El día se calcula automáticamente: siempre el próximo jueves (si hoy es jueves, el siguiente). La hora es fija: 19:00 hora CDMX. NO VERIFICADO en pantalla real qué jueves concreto muestra hoy (depende de la fecha de consulta).
- Campo «Tema» (lista desplegable, opciones literales): «Excel», «SQL», «Python», «Power BI / Tableau», «Inglés», «Empleo y entrevistas», «Mi proyecto». Valor inicial: «Excel».
- Campo «Tu pregunta para la sesión», placeholder: «Ejemplo: en mi trabajo me piden el total por mes y no sé si usar tabla dinámica o SUMAR.SI…»
- Botón: «Reservar mi lugar y enviar mi pregunta». Mientras reserva: «Reservando tu lugar…». Requiere pregunta de al menos 5 caracteres.
- Preguntas ya enviadas se listan debajo con este formato: «{slot} · {tema}» (ej. «Sesión grupal · jueves, 17 de diciembre · 19:00 (hora CDMX) · Excel»), luego la pregunta en negrita media, y si hay respuesta: «Mentor Salvador: {respuesta}» + control de voz («respuesta de su mentor en la sesión de preguntas»).
- Instrucción que recibe el mentor para responder (servidor, `bookQa`, no visible en pantalla): «Sesión de preguntas con el mentor Salvador. Horario elegido: {slot}. Tema: {tema}. Avance del alumno: {contexto} Pregunta del alumno: {pregunta} Responde como en la sesión: directo, con un ejemplo de oficina, máximo unas 200 palabras, y cierra con una tarea pequeña para antes de la siguiente sesión.»
- Si el mentor no puede responder en ese momento, la respuesta guardada es: «Tu lugar quedó reservado y tu pregunta guardada. El mentor Salvador la responde en la sesión; si urge, escríbela también en el chat del mentor.»
- Recorrido de bienvenida, paso «Sesiones de preguntas y comunidad» (literal): «Cada semana hay sesión grupal de preguntas con el mentor: reserva su lugar, deja su duda y recibe respuesta directa, con ejemplo de oficina y una tarea pequeña.»

## 4. La comunidad

Ubicación: pestaña «Mentor», debajo de las sesiones, sección «Comunidad académica de alumnos». Textos literales:

- Descripción: «Empleados de oficina como tú, subiendo de puesto con datos. Comparte tu avance, tu proyecto o tu duda: la comunidad y tu mentor Salvador leen aquí.»
- Campo «Tu nombre», placeholder: «Tu nombre»
- Campo «Tu mensaje para la comunidad», placeholder: «Ejemplo: hoy terminé mi tabla dinámica y mi jefe ya la usa cada lunes…»
- Botón: «Publicar en la comunidad» (requiere nombre de al menos 2 caracteres y mensaje de al menos 2 caracteres; el mensaje se guarda con un máximo de 1,000 caracteres).
- Publicaciones: se muestran con el nombre del autor en negrita, el texto, y la fecha («{día} de {mes}», ej. «11 de diciembre»).
- Mensaje de bienvenida (cuando aún no hay publicaciones), literal:

> «Mentor Salvador: Bienvenidos. Aquí compartimos avances, proyectos y dudas. Preséntate: en qué trabajas hoy y a qué puesto quieres llegar.»

  Con control de voz: «bienvenida de su mentor a la comunidad».

- **Reglas de la comunidad: NO VERIFICADO — no existe ninguna lista de reglas en el artefacto.** No hay texto de normas, moderación, prohibiciones ni qué no se puede publicar. Lo único que indica qué se puede publicar es la descripción citada arriba («Comparte tu avance, tu proyecto o tu duda») y el placeholder del ejemplo. Tampoco hay categorías, reacciones, respuestas a publicaciones ni moderación visible en el código: solo publicar y listar (máx. 50 publicaciones).
- Recorrido de bienvenida, paso «Sesiones de preguntas y comunidad» (literal): «Y en la comunidad de alumnos comparte su avance, su proyecto o su duda con los demás estudiantes del instituto. Todo está en la sección Mentor.»

## 5. El módulo de empleo

Ubicación: pestaña «Empleo», sección «Plan de empleo en México». Texto introductorio literal:

> «Hay más de 2,000 vacantes de analista de datos en México y el sueldo junior local va de $15,000 a $25,000 MXN al mes. Este plan apunta a ese mercado, en español y sin dejar tu empleo. Los puestos remotos en dólares piden inglés y este curso no lo enseña: no te lo prometemos.»

### Lista de preparación (8 pasos con casilla)

Cada paso es una casilla que se marca/desmarca y se guarda; al marcarse, el título se tacha. Textos exactos (etiqueta + pista):

1. «Portafolio con 3 proyectos contados» — pista: «Excel, SQL y un dashboard. Cada uno: pregunta, hallazgo con números y recomendación.»
2. «CV de una página» — pista: «Usa el generador de abajo y ajústalo. Herramientas y proyectos primero, sin relleno.»
3. «LinkedIn al día» — pista: «Titular claro: «Analista de datos | Excel · SQL · Power BI». Sube tus proyectos.»
4. «Lista de 20 vacantes reales» — pista: «Anota qué piden. Si algo se repite y no lo sabes, esa es tu siguiente lección.»
5. «Postular 5 por semana» — pista: «Constancia gana: 5 postulaciones semanales, anotando fecha y empresa.»
6. «Practicar entrevista con tu mentor» — pista: «En la pestaña Mentor: «Practiquemos una entrevista». Una pregunta a la vez.»
7. «Repasar preguntas técnicas» — pista: «JOIN, GROUP BY, tabla dinámica, promedio vs mediana. Que salgan sin pensar.»
8. «Primer cliente o proyecto real» — pista: «Un negocio conocido vale oro: un dashboard de sus ventas abre más puertas que un curso.»

Debajo de la lista, botón: «Practicar entrevista con mi mentor» (abre el chat del mentor con el mensaje ya escrito: «Practiquemos una entrevista para analista de datos en México. Hazme la primera pregunta y corrígeme como mentor exigente.»).

Debajo del botón, texto de enlace a la garantía (literal): «Y con garantía de reembolso: si terminas todo el curso y los proyectos, te postulas registrándolo abajo y en 6 meses desde tu diploma no consigues trabajo, te devolvemos tu dinero.»

### Currículum del alumno (generador de CV)

Sección «Currículum del alumno», textos literales:

- «Se arma con tu avance y tus proyectos revisados. Ajústalo con tus datos de contacto y tu experiencia de oficina.»
- Botón: «Generar mi CV»
- El CV generado es un texto editable en un cuadro, con botones «Copiar CV» (cambia a «Copiado» al copiar) y «Descargar» (descarga el archivo «mi-cv-analista-de-datos.txt»).

Plantilla exacta del CV generado (con los valores del alumno):

> «{NOMBRE EN MAYÚSCULAS}
> Analista de datos en formación | Excel · SQL · Python (pandas) · Power BI · Tableau
>
> PERFIL
> Empleado de oficina en México con experiencia en Excel, formado en análisis de datos: {X} de 34 lecciones del curso del Instituto Nova Tech: De Excel a analista de datos{ y {N} proyectos revisados por mentor, si los hay}. Busco {meta del alumno en minúsculas, o «crecer hacia un puesto de analista de datos» si no hay meta}.
>
> HERRAMIENTAS
> Excel (tablas dinámicas, BUSCARV, Power Query) · SQL (JOIN, GROUP BY, funciones ventana) · Python con pandas · Power BI · Tableau · IA como apoyo de análisis
>
> PROYECTOS
> - {título del proyecto}: {pregunta del proyecto} (nota del mentor {score}/100)
> (una línea por cada proyecto revisado; si no hay ninguno: «- Completa y envía a revisión tus proyectos del curso para llenar esta sección.»)
>
> FORMACIÓN
> Instituto Nova Tech — De Excel a analista de datos ({X}/34 lecciones){ · Constancia de terminación, si ya se emitió}»

### Registro de postulaciones

Está dentro de la sección «Garantía institucional de reembolso» (ver §6), bajo el subtítulo «Registro de postulaciones». Campos y textos literales:

- Campo «Empresa», placeholder: «Ejemplo: Banco / empresa de logística»
- Campo «Puesto», placeholder: «Ejemplo: Analista de datos junior»
- Botón: «Registrar postulación» (requiere empresa y puesto de al menos 2 caracteres cada uno).
- Las postulaciones registradas se listan debajo (máx. 8 visibles) con el formato: «{fecha} · {puesto} en {empresa}» (fecha en formato corto es-MX).
- No hay campo de fecha manual, ni estado (enviada/entrevista/rechazada), ni enlace a la vacante, ni notas: solo empresa, puesto y fecha automática de registro.

### Entrevistas simuladas

No hay un módulo separado de entrevistas simuladas con su propio texto. La práctica de entrevista se hace por dos vías, ambas con los textos ya citados:

1. Botón «Practicar entrevista con mi mentor» (en el plan de empleo) que abre el chat con el mensaje: «Practiquemos una entrevista para analista de datos en México. Hazme la primera pregunta y corrígeme como mentor exigente.»
2. Pregunta rápida en el chat del mentor: «Practiquemos una entrevista para analista de datos. Hazme la primera pregunta.»
3. El paso 6 de la lista («Practicar entrevista con tu mentor») con su pista citada arriba.
4. La instrucción del mentor para entrevistas (sistema, servidor): «Si practican entrevista, haz UNA pregunta a la vez, espera su respuesta y luego corrige con amabilidad y firmeza.»

## 6. La garantía de reembolso

### Textos en la página de venta (héroe)

- Etiqueta: «Garantía institucional de reembolso»
- Titular: «Si terminas el curso, te postulas y no consigues trabajo en 6 meses, te devolvemos el dinero.»
- Párrafo: «Así de simple: terminas todas las lecciones y los 18 proyectos revisados por tu mentor Salvador, registras tus postulaciones en el módulo de empleo y, si en 6 meses desde tu diploma no consigues trabajo de analista o un puesto mejor, te devolvemos lo que pagaste. Tú pones el esfuerzo; nosotros ponemos el mentor, las sesiones, la comunidad y la garantía.»
- Lista «Contenido del programa»: «Garantía de reembolso: termina el curso y los proyectos, postúlate y si en 6 meses no consigues trabajo, te devolvemos tu dinero»
- Cierre de la página de venta: «El diploma es interno del curso, no una certificación oficial de Microsoft ni de Tableau. Lo que sí garantizamos es el reembolso: mentor, proyectos revisados, portafolio y plan para competir por las vacantes de México, y tu dinero de vuelta si terminas todo, te postulas y en 6 meses desde tu diploma no consigues empleo. La mensualidad se puede cancelar cuando quieras; el pago único es acceso de por vida.»

### Rastreador de la garantía (pestaña «Empleo», sección «Garantía institucional de reembolso»)

Texto principal, literal:

> «Si terminas todo el curso y los 18 proyectos, te postulas a empleos registrándolos aquí y en 6 meses desde tu diploma no consigues trabajo de analista o un puesto mejor, te devolvemos tu dinero. Así de claro: tu parte es terminar y postularte; la nuestra es enseñarte y acompañarte con mentor, sesiones, comunidad y módulo de empleo.»

Lista de verificación (cada fila muestra ✓ si se cumple, o «·» si no):

- «Curso completo: {X}/34 lecciones»
- «Proyectos revisados: {N}/18»
- «Postulaciones registradas: {N}»
- «Diploma emitido (desde ahí corren los 6 meses)»

**Condiciones exactas que se desprenden de los textos (las 4 de la lista + lo dicho en la venta):** (1) terminar todo el curso (34 lecciones); (2) terminar los 18 proyectos con revisión del mentor; (3) postularse a empleos registrándolo en el módulo; (4) que pasen 6 meses desde el diploma sin conseguir trabajo de analista o un puesto mejor; entonces se devuelve lo que pagó. NO VERIFICADO: no hay en el artefacto un número mínimo de postulaciones exigido, ni plazo límite para reclamar después de los 6 meses, ni qué se devuelve exactamente si pagó mensualidad (¿todas las mensualidades o la última?), ni un texto de términos y condiciones completo. La descripción de la acción del servidor (`claimRefund`) dice: «Registra la solicitud de la garantía de reembolso: curso y proyectos terminados, postulaciones registradas y sin empleo tras 6 meses.»

### Flujo de solicitud (subtítulo «Solicitud de la garantía»)

- Texto: «Cuando se cumplan los 6 meses desde tu diploma sin conseguir empleo, solicita aquí tu reembolso con el correo con el que pagaste.»
- Campo «Correo con el que pagaste», placeholder: «tucorreo@ejemplo.com»
- Campo «Cuéntanos tu caso», placeholder: «Fecha de tu diploma, cuántas postulaciones hiciste y qué respuestas recibiste…»
- Botón: «Solicitar mi reembolso por garantía» (requiere correo válido y caso de al menos 20 caracteres).
- Confirmación tras enviar: «Solicitud registrada. Revisamos tu avance, tus proyectos y tus postulaciones, y te contactamos a ese correo.»
- Observación de implementación (código, no texto en pantalla): la acción `claimRefund` del servidor solo guarda la solicitud como «pending» (pendiente) con correo y detalles; **no valida en el servidor** que el curso esté terminado, que los proyectos estén revisados, que haya postulaciones ni que hayan pasado 6 meses. La revisión es manual posterior («Revisamos tu avance, tus proyectos y tus postulaciones»).

## 7. El diploma / constancia

Ubicación: pestaña «Empleo», sección «Tu diploma». El diploma es un archivo PNG generado en el dispositivo (nombre de descarga: «diploma-instituto-nova-tech.png»).

### Requisitos para descargarlo (lista con ✓/·)

- «Terminar las 34 lecciones ({X}/34)»
- «Escribir la conclusión de tu proyecto final»
- «3 proyectos revisados por tu mentor ({N}/3)»

Botón: «Descargar mi diploma» cuando se cumplen los tres; si no: «Completa los requisitos para descargarla».

Aviso si no hay nombre: «Pon tu nombre en la pestaña Mentor para que salga en el diploma.»

Texto debajo del botón: «Es el diploma de este curso, con tu avance real. No es una certificación oficial de Microsoft ni de Tableau; tu evidencia fuerte son tus proyectos.»

**Discrepancia interna anotada:** el diploma exige solo **3 proyectos revisados**, mientras que la garantía exige los **18 proyectos revisados** (su fila dice «Proyectos revisados: {N}/18»). No es un error de conteo, pero son dos umbrales distintos con el mismo nombre («proyectos revisados»).

### Texto exacto del diploma (tal como se dibuja en la imagen)

- «INSTITUTO NOVA TECH»
- «DIPLOMA DE TERMINACIÓN»
- «Se otorga a»
- «{Nombre del alumno}» (o «Estudiante» si no hay nombre)
- «por completar satisfactoriamente el programa»
- «De Excel a Analista de Datos»
- «34 lecciones con clase en video · Excel, SQL, Python, Power BI, Tableau e IA»
- «{N} proyectos revisados por su mentor» (si N > 0; si N = 0, en su lugar: «Fundamentos, práctica interactiva y proyecto final»)
- Firma: «Salvador» — «Mentor del programa»
- Sello dorado con las letras «NT»
- Fecha: «{fecha de emisión, formato «11 de diciembre de 2026»}»
- Pie: «Diploma interno del programa. No es certificación oficial de Microsoft ni de Tableau.»
- La fecha de emisión se registra la primera vez que se descarga (acción `issueCertificate`: «Registra la fecha en que se emitió la constancia del curso, la primera vez que se descarga.»). Esa fecha es la que arranca los 6 meses de la garantía.
- En el glosario del curso, la entrada «Constancia» dice: «El documento de este curso que acredita que terminaste la ruta. No es una certificación oficial de Microsoft ni de Tableau.»

## 8. Perfil del alumno, registro de estudio y racha

### Expediente del alumno (pestaña «Mentor», sección «Expediente del alumno»)

- Campo «Tu nombre (para tu diploma)», placeholder: «Ejemplo: Salvador Morales»
- Campo «Tu meta» (lista desplegable, opciones literales): «Elige tu meta…» (vacía), «Subir de puesto en mi trabajo actual», «Cambiar a analista de datos», «Analizar los datos de mi negocio», «Trabajar como freelance», «Aprender por gusto».
- «Minutos de estudio al día» (botones): «15 min», «30 min», «45 min», «60 min» (valor inicial: 30).
- Botón: «Guardar mi ficha»
- Confirmación: «Ficha guardada. Tu mentor ya trabaja con tu meta y tu ritmo.»
- Límites del servidor: nombre máx. 80 caracteres; meta máx. 120; minutos entre 5 y 480.

### Registro de estudio y racha (tarjeta del mentor en «Programa»)

- Texto: «Hoy lleva {minutos de hoy} de {meta} minutos. Registre su estudio:»
- Botones: «+15 min», «+30 min», «+60 min» (cada toque suma esos minutos al día de hoy).
- Racha («Constancia»): si la racha es mayor que 0, aparece una insignia con icono de calendario que dice «Constancia: {N} día» o «Constancia: {N} días». La racha cuenta días consecutivos con al menos 1 minuto registrado (si hoy aún no hay minutos, empieza a contar desde ayer).
- Mensajes del mentor según el estado (ver §2, tarjeta del mentor).
- Descripción de la acción del servidor (`logStudy`): «Suma minutos de estudio al registro de un día, para la racha que vigila el mentor.» (mín. 1, máx. 600 minutos por registro).

### Avance del programa (ruta «Programa»)

- «Avance del programa: {X} de 34 lecciones terminadas» con porcentaje grande «{pct}%» y barra de progreso («Avance de la ruta»).
- Botón siguiente: «Comenzar la primera lección» (si no ha empezado) o «Seguir: {título de la siguiente lección}».
- Al terminar todo: «Programa completado. Su diploma y el módulo de empleo están en la sección Empleo.»
- Cada lección en la lista muestra: número o ✓, título, «{min} min», «Cuestionario: {score}%» (si se hizo) y «Video ≈{min} min» o «Video»; la siguiente lección lleva la marca «Siguiente lección».
- Cabecera de lección abierta: «{Módulo} · Lección {n} de 34 · {min} min de lectura» (+ video si lo hay).

### Conclusión del proyecto final (registro aparte, en la lección 34)

En la lección «Proyecto final: tu primer análisis completo», sección «Conclusión del proyecto»:

- «Después de jugar con los números en «Practicar», escribe aquí qué encontraste y qué recomiendas. Se guarda para que la releas cuando quieras.»
- Etiqueta: «Mi conclusión del proyecto»
- Placeholder: «Ejemplo: El sábado es el día que más vende, casi el doble del promedio. Conviene tener más producto listo ese día.»
- Botón: «Guardar mi conclusión»
- Confirmación: «Conclusión guardada.»
- Esta conclusión es uno de los 3 requisitos del diploma y el mentor la recibe en su contexto.

### Reiniciar la ruta

Botón (solo si hay avance): «Empezar la ruta de nuevo». Confirmación: «¿Borrar todo tu avance y tu conclusión?» con botones «Sí, borrar» y cancelar. Descripción del servidor (`resetProgress`): «Borra el avance de lecciones, la nota y la fecha de constancia para empezar la ruta de nuevo. Conserva mentor, proyectos y registro de estudio.»

### Duración estimada del programa (ruta «Programa»)

Sección «Duración estimada del programa»:

- «El programa completo suma {horas} de lectura y práctica, más la clase en video en español de cada una de las 34 lecciones, que puede verse por partes. Las bases —fundamentos y Excel, módulos 1 y 2— son {horas} de lectura y ya le permiten analizar ventas, gastos o cualquier tabla suya.»
- «¿Cuánto tiempo puede dedicar al día? (5 días por semana)» con botones «15 min», «30 min», «60 min».
- Resultado: «Con {min} minutos al día termina el programa en {semanas} de lectura y práctica, además de las clases en video, que puede ver por partes. Y con honestidad: terminar el programa no es lo mismo que dominarlo. Para nivel de trabajo sume 2 o 3 proyectos propios (unas 30 a 60 horas más de práctica); a este ritmo eso da en total unos {X} a {Y} meses además de las clases en video. Como referencia, las rutas completas del área se planean hasta en 12 meses a ritmo tranquilo (ruta de analista de datos de DataCamp).»

## 9. Textos del recorrido de bienvenida relacionados (tour)

Pasos del tour que tocan estos temas (títulos y textos literales):

- «18 proyectos revisados por su mentor» — «No basta con ver videos: durante el curso entrega 18 proyectos reales —ventas, inventario, clientes, dashboards en Power BI y Tableau— y su mentor Salvador los revisa uno por uno.» Viñetas: «Cada proyecto recibe nota de 0 a 100, fortalezas, mejoras y el siguiente paso concreto.» / «Los mensajes y las revisiones del mentor se pueden escuchar en voz alta en español, con reproducir, pausar y detener.» / «El mentor también resuelve sus dudas por chat y conoce su avance.» / «Esos proyectos forman su portafolio para postularse a empleo.» Botón: «Ver los proyectos».
- «Sesiones de preguntas y comunidad» — textos citados en §3 y §4. Botón: «Ir a Mentor».
- «Módulo de empleo y diploma» — «Al terminar, el módulo de empleo lo acompaña a conseguir el puesto: lista de preparación, CV, LinkedIn, portafolio y práctica de entrevistas con el mentor.» Viñetas: «Diploma descargable del Instituto Nova Tech con su avance real, al completar lecciones y proyectos.» / «Registro de sus postulaciones dentro del curso.» / «Garantía de reembolso: si termina todo, se postula y en 6 meses desde su diploma no consigue trabajo, se le devuelve su dinero.» Botón: «Ver Empleo y diploma».
- Cierre: «Ya conoce el instituto: 8 módulos, 34 lecciones con video en español, 18 proyectos con revisión del mentor, sesiones de preguntas, comunidad, módulo de empleo y diploma con garantía de reembolso.»

## 10. Lo que quedó NO VERIFICADO

1. **Render en pantalla real (navegador):** la inspección fue sobre el código fuente del artefacto, no sobre una captura o sesión en vivo del artefacto. Los textos transcritos son los que el código pone en pantalla, pero no se comprobó visualmente que cada sección se vea sin cortes ni que los valores dinámicos (18, 34, fechas de sesión) se resuelvan como se indica.
2. **Fecha concreta de la próxima sesión de preguntas:** se calcula en vivo (próximo jueves, 19:00 CDMX); no se puede afirmar qué fecha muestra hoy sin abrir el artefacto.
3. **Textos reales de respuestas del mentor y de revisiones:** se generan al momento con IA (chat, revisión de proyectos, respuestas de sesión). No hay un texto fijo que transcribir; solo existen la instrucción del sistema, la rúbrica y los formatos citados. Ninguna revisión real fue leída (tampoco se tocó la base de datos del artefacto, por regla de su `AGENTS.md`).
4. **Reglas de la comunidad:** no existe ninguna lista de reglas en el artefacto; no se puede transcribir lo que no está. Solo están la descripción y el mensaje de bienvenida citados en §4.
5. **Términos completos de la garantía:** no hay un documento de términos en el artefacto (monto exacto a devolver con mensualidad, mínimo de postulaciones, plazo para reclamar tras los 6 meses). Solo los textos citados en §6.
6. **Rúbrica visible para el alumno:** la rúbrica de 4 puntos solo existe en el prompt del servidor; en pantalla el alumno no ve ninguna rúbrica, solo los campos del proyecto y, tras la revisión, nota/fortalezas/mejoras/siguiente paso.
7. **Datos reales de alumnos:** no se revisaron (base de datos no tocada): no se verificó si hay publicaciones, preguntas, postulaciones o revisiones guardadas.
8. **Discrepancia 18 vs 12:** confirmada en el código (ver §0). Queda pendiente decidir cuál número es el correcto y corregir la descripción de la acción `reviewProject` (o el conteo de proyectos).

## Fuentes (archivos leídos, sin editar)

- `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/projects.ts` (18 proyectos + lista de empleo `JOB_CHECKLIST`)
- `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/extras.tsx` (MentorTab, ProjectCard, TrabajoTab, GuaranteeTracker, QaCommunity, SalesPage, diploma en canvas, SaleAdmin)
- `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/App.tsx` (ruta, avance, conclusión del proyecto final, reinicio, duración estimada)
- `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/voice.tsx` (voz del mentor: Escuchar/Pausar/Detener)
- `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/tour.tsx` (recorrido de bienvenida)
- `~/workspace/ts-spaces/analisis-de-datos-desde-cero/client/src/course.ts` (orden de 34 lecciones, módulos) y `content.ts` (lecciones base)
- `~/workspace/ts-spaces/analisis-de-datos-desde-cero/server/src/actions.ts` (MENTOR_SYSTEM, reviewProject y su rúbrica, bookQa, claimRefund, addApplication, postCommunity, saveProfile, logStudy, issueCertificate, resetProgress)
