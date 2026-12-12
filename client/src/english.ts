// Instituto Nova Tech — lecciones de inglés (módulos 7 y 8).
// Módulo 7 · Inglés básico para analistas (incluido en el curso).
// Módulo 8 · Inglés intermedio (extra opcional $500 MXN/mes).
import type { Lesson } from "./content";

export const ENGLISH_LESSONS: Lesson[] = [
  {
    id: "ingles-excel",
    module: 7,
    title: "Inglés de Excel: las palabras de tu pantalla",
    minutes: 10,
    objective: "Entender los menús y fórmulas de Excel en inglés sin traductor.",
    videoId: "BTDdF3L7mcs",
    videoTitle: "Excel en inglés explicado en español: limpieza de datos",
    sections: [
      {
        h: "Las fórmulas cambian de nombre",
        body: "En Excel en inglés, SUMA es SUM, PROMEDIO es AVERAGE, CONTAR es COUNT y BUSCARV es VLOOKUP. La lógica es la misma; solo cambia la palabra. Aprende estos pares y ya puedes trabajar en cualquier oficina con Excel en inglés.\n\n```\nSUMA = SUM        PROMEDIO = AVERAGE\nCONTAR = COUNT    BUSCARV = VLOOKUP\nSI = IF           SUMAR.SI = SUMIF\n```",
      },
      {
        h: "Palabras de la pantalla",
        body: "Sheet es hoja, cell es celda, row es fila, column es columna, chart es gráfica, filter es filtro y sort es ordenar. Pivot table es la tabla dinámica: la frase que más verás en vacantes.\n\n```\nsheet = hoja      cell = celda\nrow = fila        column = columna\npivot table = tabla dinámica\n```",
      },
      {
        h: "Frases para pedir y entregar",
        body: "«Can you send me the file?» = ¿me mandas el archivo? «I updated the report» = ya actualicé el reporte. «The total doesn't match» = el total no cuadra. Tres frases que usarás cada semana.",
        tip: "Practica en voz alta con tu mentor: pídele «practiquemos inglés de Excel» en la pestaña Mentor.",
      },
    ],
    quiz: [
      { q: "PROMEDIO en Excel en inglés es…", options: ["SUM", "AVERAGE", "COUNT"], answer: 1, why: "AVERAGE es promedio. SUM es suma y COUNT es contar." },
      { q: "«Pivot table» significa…", options: ["Tabla dinámica", "Hoja de cálculo", "Gráfica de pastel"], answer: 0, why: "Pivot table es la tabla dinámica, palabra clave en vacantes." },
      { q: "«The total doesn't match» significa…", options: ["El total es correcto", "El total no cuadra", "Falta el total"], answer: 1, why: "Match es coincidir/cuadrar; doesn't match es que no cuadra." },
    ],
  },
  {
    id: "ingles-sql",
    module: 7,
    title: "Inglés de SQL: ya lo hablas sin saber",
    minutes: 10,
    objective: "Leer consultas y errores de SQL entendiendo cada palabra.",
    videoId: "GRSy4KnDsj8",
    videoTitle: "SQL en español: la sentencia WHERE, palabra por palabra",
    sections: [
      {
        h: "SQL ya es inglés",
        body: "SELECT es «selecciona», FROM es «desde», WHERE es «donde», GROUP BY es «agrupa por» y ORDER BY es «ordena por». Cada consulta es una frase: «Selecciona producto desde ventas donde precio mayor a 100». Ya sabes inglés de SQL.\n\n```\nSELECT = selecciona   FROM = desde\nWHERE = donde         JOIN = unir\nGROUP BY = agrupa por ORDER BY = ordena por\n```",
      },
      {
        h: "Palabras de las tablas",
        body: "Table es tabla, query es consulta, database es base de datos, primary key es llave primaria y null es vacío/nulo. «Run the query» es ejecutar la consulta.",
      },
      {
        h: "Errores comunes en inglés",
        body: "«Syntax error» es error de escritura. «Column not found» es columna no encontrada, casi siempre un nombre mal escrito. «Permission denied» es sin permiso. Leer el error con calma resuelve la mitad de los problemas.",
        tip: "Cuando SQL te dé un error, tradúcelo palabra por palabra antes de buscar ayuda: casi siempre dice exactamente qué está mal.",
      },
    ],
    quiz: [
      { q: "WHERE significa…", options: ["Desde", "Donde", "Ordena"], answer: 1, why: "WHERE pone la condición: «donde el precio sea mayor a…»." },
      { q: "«Column not found» te está diciendo…", options: ["Sin permiso", "Columna no encontrada", "Error de sintaxis"], answer: 1, why: "Revisa el nombre de la columna: suele estar mal escrito." },
      { q: "«Run the query» es…", options: ["Borrar la tabla", "Ejecutar la consulta", "Crear la base"], answer: 1, why: "Run es ejecutar/correr; query es la consulta." },
    ],
  },
  {
    id: "ingles-python",
    module: 7,
    title: "Inglés de Python y pandas",
    minutes: 10,
    objective: "Entender el código que lees y los errores que te salen.",
    videoId: "nqsM4daPF14",
    videoTitle: "Inglés para programadores: clase grabada en español",
    sections: [
      {
        h: "El código se lee como frases",
        body: "import es importar, print es imprimir/mostrar, mean es promedio, sum es suma, head es «la cabeza» (las primeras filas) y describe es describir/resumir. datos.groupby('producto').sum() se lee: «datos, agrupa por producto, suma».\n\n```\nmean() = promedio    head() = primeras filas\ndescribe() = resumen drop = quitar\nmerge = unir         sort = ordenar\n```",
      },
      {
        h: "Errores que verás seguido",
        body: "«NameError» es un nombre que no existe, casi siempre mal escrito. «KeyError» es una columna que no está. «File not found» es archivo no encontrado: revisa la ruta y el nombre.",
      },
      {
        h: "Buscar ayuda en inglés",
        body: "La mejor ayuda técnica está en inglés. Busca el mensaje de error exacto entre comillas más «pandas». No necesitas entender todo: busca el código de la respuesta y pruébalo con tu caso pequeño.",
        tip: "Guarda tus errores resueltos en una nota: la próxima vez te ahorras la búsqueda.",
      },
    ],
    quiz: [
      { q: "datos['precio'].mean() calcula…", options: ["El total", "El promedio", "El máximo"], answer: 1, why: "mean es promedio en inglés." },
      { q: "«KeyError» en pandas suele significar…", options: ["La columna no existe", "Sin internet", "Archivo dañado"], answer: 0, why: "Pediste una columna que no está, o el nombre está mal escrito." },
      { q: "merge en pandas es…", options: ["Ordenar", "Unir tablas", "Borrar filas"], answer: 1, why: "merge une tablas por su llave, como el JOIN de SQL." },
    ],
  },
  {
    id: "ingles-vacantes",
    module: 7,
    title: "Leer una vacante en inglés sin miedo",
    minutes: 10,
    objective: "Entender qué pide una vacante de analista y si te conviene postularte.",
    videoId: "Sq1eS8_TjNI",
    videoTitle: "Oferta de trabajo en inglés: salario y condiciones",
    sections: [
      {
        h: "Las palabras de siempre",
        body: "Requirements son requisitos, experience es experiencia, skills son habilidades, full-time es tiempo completo, remote es remoto y salary es sueldo. «At least 2 years» es «al menos 2 años».\n\n```\nrequirements = requisitos  skills = habilidades\nfull-time = tiempo completo remote = remoto\nsalary = sueldo             apply = postularse\n```",
      },
      {
        h: "Frases que se repiten",
        body: "«Strong Excel skills» es dominio fuerte de Excel. «Attention to detail» es atención al detalle. «Work with large datasets» es trabajar con conjuntos de datos grandes. Si entiendes estas tres, entiendes media vacante.",
      },
      {
        h: "La verdad sobre el inglés y el sueldo",
        body: "En México hay más de 2,000 vacantes de analista y el sueldo junior local va de $15,000 a $25,000 MXN al mes, mucho sin inglés avanzado. Los puestos remotos en dólares piden inglés fluido: este inglés básico es tu primer escalón, no la meta final.",
        tip: "Lee una vacante real hoy y subraya las palabras que no conozcas: son tu lista de estudio de la semana.",
      },
    ],
    quiz: [
      { q: "«Requirements» en una vacante es…", options: ["Sueldo", "Requisitos", "Horario"], answer: 1, why: "Requirements es lo que piden para el puesto." },
      { q: "«Strong Excel skills» significa…", options: ["Excel básico", "Dominio fuerte de Excel", "Sin Excel"], answer: 1, why: "Strong es fuerte; skills son habilidades." },
      { q: "Los puestos remotos en dólares normalmente piden…", options: ["Nada especial", "Inglés fluido", "Solo Excel"], answer: 1, why: "Por eso este curso empieza por el mercado de México y te da el inglés básico como escalón." },
    ],
  },
  {
    id: "ingles-entrevista",
    module: 7,
    title: "Tu entrevista en inglés: lo básico que sí te preguntan",
    minutes: 12,
    objective: "Responder en inglés las 5 preguntas más comunes de una entrevista de analista.",
    videoId: "FOZXPOcTAg0",
    videoTitle: "Preguntas de entrevista de trabajo en inglés y cómo contestarlas",
    sections: [
      {
        h: "Preséntate en 30 segundos",
        body: "«Hello, my name is… I work in administration and I use Excel every day. Now I am learning SQL and Power BI to become a data analyst.» Eso dice quién eres, qué haces y hacia dónde vas. Practícalo hasta que salga sin pensar.\n\n```\nI work in… = Trabajo en…\nI use Excel every day = Uso Excel diario\nI am learning… = Estoy aprendiendo…\n```",
      },
      {
        h: "Las preguntas de siempre",
        body: "«Tell me about yourself» es háblame de ti. «What is your experience with Excel?» es tu experiencia con Excel. «Why do you want this job?» es por qué quieres este trabajo. Respóndelas con frases cortas y un ejemplo real.",
      },
      {
        h: "Si no entiendes, dilo bien",
        body: "«Could you repeat that, please?» es ¿puede repetirlo? «Could you speak more slowly?» es ¿puede hablar más despacio? Pedir que repitan es profesional, no es fallar.",
        tip: "Practica con tu mentor: «practiquemos mi entrevista en inglés, pregunta por pregunta».",
      },
    ],
    quiz: [
      { q: "«Tell me about yourself» te pide…", options: ["Tu sueldo", "Hablar de ti", "Tus defectos"], answer: 1, why: "Es la pregunta de apertura: quién eres y qué haces." },
      { q: "No entendiste la pregunta. ¿Qué dices?", options: ["Yes", "Could you repeat that, please?", "I don't know"], answer: 1, why: "Pedir que repitan es profesional y te da tiempo." },
      { q: "«I am learning SQL» significa…", options: ["Ya domino SQL", "Estoy aprendiendo SQL", "No sé SQL"], answer: 1, why: "I am learning es «estoy aprendiendo»: honesto y en progreso." },
    ],
  },
  {
    id: "ingles-oficina",
    module: 7,
    title: "Inglés de oficina: correos y juntas sin sufrir",
    minutes: 10,
    objective: "Escribir correos cortos y sobrevivir una junta en inglés.",
    videoId: "zISPQg8oOuo",
    videoTitle: "Inglés para el trabajo en 10 minutos",
    sections: [
      {
        h: "El correo corto que resuelve",
        body: "«Hi Ana, attached is the sales report. Sales grew 8% this month. Let me know if you need anything else. Thanks!» Attached es adjunto, grew es creció, let me know es avísame. Cuatro frases y correo enviado.\n\n```\nattached = adjunto     grew = creció\nlet me know = avísame  thanks = gracias\nas soon as possible = lo antes posible\n```",
      },
      {
        h: "Frases de junta",
        body: "«Can you share your screen?» es ¿compartes tu pantalla? «I agree» es estoy de acuerdo. «Let me check and get back to you» es déjame revisar y te confirmo. Esta última te salva de responder a ciegas.",
      },
      {
        h: "Números en inglés",
        body: "Thousand es mil, million es millón, percent es por ciento. «Fifteen thousand pesos» son $15,000. Practica decir tu sueldo meta y tus resultados en voz alta.",
        tip: "Escribe hoy un correo de práctica en inglés y pídele a tu mentor que lo revise.",
      },
    ],
    quiz: [
      { q: "«Attached is the report» significa…", options: ["Falta el reporte", "Adjunto va el reporte", "Revisa el reporte"], answer: 1, why: "Attached es adjunto: el archivo va con el correo." },
      { q: "«Let me check and get back to you» sirve para…", options: ["Decir que no", "Revisar y confirmar después", "Terminar la junta"], answer: 1, why: "Te da tiempo de verificar antes de responder." },
      { q: "«Fifteen thousand» es…", options: ["1,500", "15,000", "150,000"], answer: 1, why: "Fifteen es quince y thousand es mil: 15,000." },
    ],
  },
  {
    id: "ingles2-dashboard",
    module: 8,
    title: "Presentar tu dashboard en inglés",
    minutes: 14,
    objective: "Explicar hallazgos y recomendaciones en inglés con estructura profesional.",
    videoId: "5F90ML-uI-M",
    videoTitle: "Cómo presentar en inglés en el trabajo: frases para empezar",
    sections: [
      {
        h: "La estructura que funciona",
        body: "Conclusión primero, también en inglés: «Sales grew 8% this month, mainly on Saturdays. I recommend adding staff on weekends.» Hallazgo, causa probable, recomendación. Tres frases y presentaste como analista.\n\n```\nSales grew… = Las ventas crecieron…\nmainly = principalmente\nI recommend… = Recomiendo…\n```",
      },
      {
        h: "Comparar sin enredarte",
        body: "«Compared to last month» es comparado con el mes pasado. «Higher than» es mayor que, «lower than» es menor que. «The best-selling product is…» es el producto que más se vende es…",
      },
      {
        h: "Responder preguntas difíciles",
        body: "«That's a good question. Let me verify the data and follow up today.» Reconoces, verificas y das fecha. Nunca inventes un número en vivo, en ningún idioma.",
        tip: "Graba tu presentación de 1 minuto en el teléfono y escúchala: la segunda vez siempre sale mejor.",
      },
    ],
    quiz: [
      { q: "«Sales grew 8%, mainly on Saturdays» dice que…", options: ["Bajaron los sábados", "Crecieron 8%, sobre todo los sábados", "Solo se vende el sábado"], answer: 1, why: "Grew es creció y mainly es principalmente." },
      { q: "«Compared to last month» significa…", options: ["El mes que viene", "Comparado con el mes pasado", "Sin comparación"], answer: 1, why: "Es la frase estándar para comparar periodos." },
      { q: "Te preguntan un número que no tienes. ¿Qué dices?", options: ["Un número aproximado inventado", "Let me verify the data and follow up today", "I don't know"], answer: 1, why: "Verificar y dar fecha es la respuesta profesional." },
    ],
  },
  {
    id: "ingles2-reuniones",
    module: 8,
    title: "Reuniones en inglés: opinar y negociar",
    minutes: 14,
    objective: "Dar tu opinión, pedir aclaraciones y cerrar acuerdos en una junta.",
    videoId: "tbT7zKRAzyw",
    videoTitle: "Cómo discrepar en inglés sin sonar grosero",
    sections: [
      {
        h: "Opinar con fundamento",
        body: "«Based on the data, I think we should…» es con base en los datos, creo que deberíamos… «The numbers show that…» es los números muestran que… Tu opinión con datos pesa más que la de quien solo opina.",
      },
      {
        h: "Pedir aclaraciones sin frenar",
        body: "«Just to confirm, do you mean…?» es solo para confirmar, ¿quieres decir…? «What is the deadline?» es ¿cuál es la fecha límite? Confirmar en voz alta evita retrabajos.",
      },
      {
        h: "Cerrar con acuerdos",
        body: "«So, to summarize: I will send the report on Friday.» Resumir acuerdos y responsables al final es la marca de un profesional, en español y en inglés.",
        tip: "Después de cada junta, manda un correo corto con los acuerdos: practicas inglés y dejas evidencia.",
      },
    ],
    quiz: [
      { q: "«Based on the data» significa…", options: ["Sin datos", "Con base en los datos", "Datos viejos"], answer: 1, why: "Es la frase para respaldar tu opinión con evidencia." },
      { q: "«What is the deadline?» pregunta por…", options: ["El presupuesto", "La fecha límite", "El responsable"], answer: 1, why: "Deadline es fecha límite de entrega." },
      { q: "Cerrar una junta resumiendo acuerdos sirve para…", options: ["Alargar la junta", "Evitar malentendidos y retrabajos", "Impresionar"], answer: 1, why: "Acuerdos claros con responsable y fecha: eso es profesionalismo." },
    ],
  },
  {
    id: "ingles2-entrevista",
    module: 8,
    title: "Entrevista completa en inglés",
    minutes: 16,
    objective: "Sostener una entrevista de analista en inglés de principio a fin.",
    videoId: "iEHa5DzXZD4",
    videoTitle: "Entrevista de trabajo en inglés, nivel intermedio",
    sections: [
      {
        h: "Cuenta un proyecto con estructura",
        body: "Situación, tarea, acción, resultado: «Our sales report took two hours every Monday. I automated it with Power Query. Now it takes five minutes.» Problema, lo que hiciste, el resultado con número. Esa historia vende.\n\n```\nIt took two hours = Tomaba dos horas\nI automated it = Lo automaticé\nNow it takes five minutes = Ahora toma cinco minutos\n```",
      },
      {
        h: "Preguntas técnicas frecuentes",
        body: "«What is the difference between INNER JOIN and LEFT JOIN?» «How do you clean messy data?» «Which chart would you use?» Prepáralas con tus proyectos reales: la respuesta con ejemplo gana.",
      },
      {
        h: "Pregunta tú también",
        body: "«What tools does the team use?» «What would success look like in the first three months?» Preguntar bien demuestra interés y te dice si el puesto te conviene.",
        tip: "Simula la entrevista completa con tu mentor, en inglés, y pide corrección frase por frase.",
      },
    ],
    quiz: [
      { q: "La mejor forma de contar un proyecto es…", options: ["Listar herramientas", "Situación, acción y resultado con número", "Hablar 10 minutos"], answer: 1, why: "Problema, lo que hiciste y el impacto medible: eso convence." },
      { q: "«How do you clean messy data?» pregunta…", options: ["Cómo limpias datos desordenados", "Qué datos tienes", "Cuánto cobras"], answer: 0, why: "Messy es desordenado: es pregunta técnica clásica." },
      { q: "«What would success look like…?» sirve para…", options: ["Pedir sueldo", "Saber qué esperan de ti en el puesto", "Terminar la entrevista"], answer: 1, why: "Preguntar por el éxito esperado te posiciona como profesional." },
    ],
  },
  {
    id: "ingles2-correos",
    module: 8,
    title: "Correos profesionales en inglés",
    minutes: 12,
    objective: "Escribir correos claros de reporte, seguimiento y negociación.",
    videoId: "nY64Jgl5RwI",
    videoTitle: "Correos profesionales en inglés: plantillas y trucos",
    sections: [
      {
        h: "Asunto que se abre",
        body: "«Weekly sales report — up 8%» dice qué es y el hallazgo. Asuntos vagos como «Report» se pierden. El asunto es tu titular: específico y con número si lo hay.",
      },
      {
        h: "Seguimiento sin sonar insistente",
        body: "«Just following up on my previous email.» es solo dando seguimiento a mi correo anterior. «Please let me know by Thursday» pone fecha amable y clara.",
      },
      {
        h: "Pedir datos o tiempo",
        body: "«Could you share the updated file?» «I need one more day to verify the numbers.» Pedir con claridad y fecha es profesional; desaparecer no.",
        tip: "Crea tus plantillas: reporte semanal, seguimiento y solicitud. Reusar estructura no es trampa, es sistema.",
      },
    ],
    quiz: [
      { q: "El mejor asunto de correo es…", options: ["Report", "Weekly sales report — up 8%", "Hello"], answer: 1, why: "Específico y con el hallazgo: se abre y se entiende." },
      { q: "«Just following up» significa…", options: ["Ya no me interesa", "Dando seguimiento", "Es urgente"], answer: 1, why: "Es la frase estándar de seguimiento amable." },
      { q: "«I need one more day to verify the numbers» comunica…", options: ["Que no lo harás", "Que necesitas un día más para verificar", "Que ya terminaste"], answer: 1, why: "Pedir tiempo con motivo claro es profesional." },
    ],
  },
  {
    id: "ingles2-negociar",
    module: 8,
    title: "Negociar sueldo y condiciones en inglés",
    minutes: 12,
    objective: "Hablar de dinero en inglés con calma y con datos.",
    videoId: "yRbMkjNmP8g",
    videoTitle: "Negociar el sueldo en inglés: expectativas salariales",
    sections: [
      {
        h: "Tu rango, con fundamento",
        body: "«Based on the market and my experience, I am looking for a salary between…» Con base en el mercado y mi experiencia, busco un sueldo entre… Da un rango investigado, no un número al aire.",
      },
      {
        h: "Más allá del sueldo",
        body: "«Are there opportunities for training?» ¿Hay oportunidades de capacitación? «Is the position remote or on-site?» ¿El puesto es remoto o presencial? El paquete completo importa.",
      },
      {
        h: "Cerrar sin quemar puentes",
        body: "«Thank you for the offer. Could I have until Friday to decide?» Agradeces y pides tiempo. Decidir con calma, en cualquier idioma, es de profesionales.",
        tip: "Investiga el rango de tu puesto en tu ciudad antes de negociar: negociar sin datos es adivinar.",
      },
    ],
    quiz: [
      { q: "«I am looking for a salary between…» sirve para…", options: ["Rechazar la oferta", "Dar tu rango salarial esperado", "Pedir vacaciones"], answer: 1, why: "Presentas tu rango con fundamento de mercado." },
      { q: "«Remote or on-site?» pregunta si el puesto es…", options: ["Temporal o fijo", "Remoto o presencial", "De medio tiempo"], answer: 1, why: "On-site es presencial, en el sitio." },
      { q: "Al recibir una oferta, lo profesional es…", options: ["Aceptar al instante", "Agradecer y pedir tiempo para decidir", "Pedir el doble"], answer: 1, why: "Tiempo para decidir, con agradecimiento, cierra bien." },
    ],
  },
  {
    id: "ingles2-remoto",
    module: 8,
    title: "Trabajo remoto en inglés: el siguiente nivel",
    minutes: 12,
    objective: "Entender qué piden los puestos remotos y cómo prepararte sin promesas falsas.",
    videoId: "hPkOx_zebhQ",
    videoTitle: "Inglés para programadores: cómo pedir ayuda en el trabajo remoto",
    sections: [
      {
        h: "Lo que de verdad piden",
        body: "Inglés fluido para juntas diarias, comunicación escrita clara y autonomía: «async communication» es comunicarte por escrito sin estar todos conectados a la vez. El inglés intermedio te acerca; la fluidez llega practicando meses.",
      },
      {
        h: "Tu plan honesto",
        body: "Primero el puesto en México con tu portafolio. En paralelo, inglés diario con casos reales de tu trabajo. Cuando puedas sostener una junta y una entrevista completas, postúlate a remotos. Sin atajos ni promesas de dólares fáciles.",
      },
      {
        h: "Frases del trabajo remoto",
        body: "«I will update the dashboard by EOD» es actualizo el dashboard para fin del día (EOD = end of day). «Blocked by» es bloqueado por. «In progress» es en curso. El idioma del trabajo diario.",
        tip: "Escribe tu avance diario en inglés en una nota, aunque nadie lo lea: es práctica real de async communication.",
      },
    ],
    quiz: [
      { q: "«Async communication» es…", options: ["Juntas todo el día", "Comunicarte por escrito sin coincidir en horario", "No comunicarte"], answer: 1, why: "Es la base del trabajo remoto con equipos en otros horarios." },
      { q: "«By EOD» significa…", options: ["Mañana", "Para fin del día", "Sin fecha"], answer: 1, why: "EOD es end of day: fin del día laboral." },
      { q: "El camino honesto a un puesto remoto es…", options: ["Prometer fluidez sin tenerla", "Portafolio + inglés diario hasta sostener juntas y entrevistas", "Solo un certificado"], answer: 1, why: "Evidencia de trabajo e inglés real, en ese orden y sin atajos." },
    ],
  },
];
