// Instituto Nova Tech — lecciones de los módulos 1 a 6 (contenido exacto
// del inventario INSPECTION-INVENTORY.md, partes 02 y 03).
// Cada lección: objetivo, texto completo por secciones, video de YouTube
// (se reproduce dentro de la plataforma, sin salir a YouTube) y
// cuestionario de 3 preguntas con corrección inmediata.
export type QuizQ = { q: string; options: string[]; answer: number; why: string };
export type Section = { h: string; body: string; tip?: string };
export type Lesson = {
  id: string;
  module: number;
  title: string;
  minutes: number;
  objective: string;
  videoId: string;
  videoTitle: string;
  videoMinutes?: number;
  sections: Section[];
  quiz: QuizQ[];
};

export const GLOSSARY: { term: string; def: string }[] = [
  { term: "Dato", def: "Un pedacito de información: un número, un nombre, una fecha." },
  { term: "Tabla", def: "Datos ordenados en filas (cada cosa) y columnas (cada característica)." },
  { term: "Fila", def: "Un registro completo: una venta, una persona, un día." },
  { term: "Columna", def: "Una característica de todos los registros: precio, fecha, ciudad." },
  { term: "Promedio", def: "La suma dividida entre la cantidad. El «reparto parejo»." },
  { term: "Mediana", def: "El valor de en medio al ordenar. Resiste valores extremos." },
  { term: "Moda", def: "El valor que más se repite." },
  { term: "Rango", def: "La diferencia entre el valor mayor y el menor." },
  { term: "Filtrar", def: "Mostrar solo las filas que cumplen una condición, sin borrar nada." },
  { term: "Duplicado", def: "El mismo registro repetido. Infla cualquier conteo." },
  { term: "Base de datos", def: "Donde viven millones de datos ordenados, listos para consultar." },
  { term: "SQL", def: "El idioma para pedir datos a una base de datos: SELECT, WHERE, GROUP BY." },
  { term: "Consulta (query)", def: "Una pregunta escrita en SQL que la base de datos responde con una tabla." },
  { term: "Python", def: "Lenguaje de programación muy usado para analizar datos grandes." },
  { term: "pandas", def: "Librería de Python para trabajar con tablas (DataFrames)." },
  { term: "CSV", def: "Archivo de tabla en texto simple, separado por comas. Lo abre todo." },
  { term: "Tendencia", def: "La dirección general de los datos en el tiempo: sube, baja o se mantiene." },
  { term: "Valor extremo", def: "Un número muy alejado de los demás que puede engañar al promedio." },
  { term: "Desviación estándar", def: "Qué tan alejados están los números del promedio. Chica = parejos, grande = muy variables." },
  { term: "Correlación", def: "Si dos cosas se mueven juntas. De -1 a 1. No prueba que una cause la otra." },
  { term: "Tabla dinámica", def: "Resumen automático de una tabla: agrupa y suma arrastrando campos, sin fórmulas." },
  { term: "BUSCARV", def: "Función que busca un valor en otra tabla y trae el dato que está a su lado." },
  { term: "JOIN", def: "En SQL, unir dos tablas por una columna en común, como cliente_id con id." },
  { term: "Power Query", def: "Limpiador de datos de Excel y Power BI: graba los pasos y los repite solo." },
  { term: "Power BI", def: "Herramienta de Microsoft para dashboards que se actualizan solos." },
  { term: "Dashboard", def: "Una pantalla con los números clave y gráficas de un negocio, de un vistazo." },
  { term: "KPI", def: "Indicador clave: el número que resume cómo va algo importante." },
  { term: "DAX", def: "El idioma de fórmulas de Power BI para crear medidas como totales y promedios." },
  { term: "Machine learning", def: "Modelos que aprenden patrones de datos pasados para estimar datos nuevos." },
  { term: "Portafolio", def: "Tus proyectos terminados y bien contados: la evidencia de lo que sabes hacer." },
  { term: "Tableau", def: "Herramienta de dashboards, rival de Power BI. Tableau Public es gratis, pero lo publicado queda visible para todos." },
  { term: "Dimensión y medida", def: "En Tableau: dimensión es texto o fecha (producto, ciudad); medida es el número que se suma o promedia (monto)." },
  { term: "Prompt", def: "La instrucción que le escribes a una IA. Un buen prompt dice qué quieres, con qué datos y cómo lo quieres explicado." },
  { term: "Constancia", def: "El documento de este curso que acredita que terminaste la ruta. No es una certificación oficial de Microsoft ni de Tableau." },
  { term: "Muestra", def: "Un grupo pequeño que representa a todos. Si está mal elegido, el resultado miente." },
  { term: "Intervalo de confianza", def: "El rango donde casi seguro vive el valor real: «entre 55% y 65%», no un número exacto." },
  { term: "Función ventana", def: "En SQL, cálculo sobre un grupo que conserva cada fila: rankings y acumulados." },
  { term: "Prueba A/B", def: "Mostrar dos versiones al mismo tiempo, mitad y mitad, y comparar con evidencia." },
  { term: "merge", def: "En pandas, unir dos tablas por su llave. Equivale al JOIN de SQL." },
];

export const LESSONS: Lesson[] = [
  {
    id: "que-es-un-dato",
    module: 1,
    title: "¿Qué es un dato?",
    minutes: 6,
    objective: "Entender qué es un dato y cómo se ordena en una tabla.",
    videoId: "IjbKZiugUPM",
    videoTitle: "Estadística descriptiva desde cero: conceptos básicos, variables y análisis de datos",
    sections: [
      {
        h: "Un dato es un pedacito de información",
        body: "Tu edad es un dato. El precio de una playera es un dato. El nombre de un cliente también. Analizar datos es juntar muchos pedacitos para responder una pregunta, por ejemplo: «¿qué día vendo más?».",
      },
      {
        h: "Los datos viven en tablas",
        body: "Una tabla es como una lista ordenada. Cada fila es una cosa (una venta, una persona). Cada columna es una característica (fecha, producto, precio).\n\n```\nfecha       | producto | precio\n2026-12-01  | playera  | 549\n2026-12-01  | pan      | 45\n2026-12-02  | playera  | 549\n```",
      },
      {
        h: "Tres tipos de datos que verás siempre",
        body: "Números (549, 3.5), texto (playera, Ana) y fechas (2026-12-01). Saber el tipo importa: con números puedes sumar; con texto, contar y agrupar.",
        tip: "Antes de analizar, haz siempre una pregunta clara. Sin pregunta, los números no dicen nada.",
      },
    ],
    quiz: [
      { q: "En la tabla de arriba, ¿qué es cada fila?", options: ["Una característica", "Una venta", "Un precio"], answer: 1, why: "Cada fila es una cosa completa: en este caso, una venta." },
      { q: "¿Cuál de estos es un dato de tipo texto?", options: ["549", "2026-12-01", "playera"], answer: 2, why: "«playera» es texto. 549 es número y 2026-12-01 es fecha." },
      { q: "¿Qué va primero al analizar datos?", options: ["Hacer una gráfica bonita", "Tener una pregunta clara", "Comprar un programa"], answer: 1, why: "La pregunta manda: ella decide qué datos buscar y qué calcular." },
    ],
  },
  {
    id: "promedio-y-compania",
    module: 1,
    title: "Promedio, mediana y moda",
    minutes: 8,
    objective: "Resumir muchos números en uno solo, sin engañarte.",
    videoId: "dfxCsCZ1c3A",
    videoTitle: "Medidas de tendencia central: media, mediana y moda",
    sections: [
      {
        h: "El promedio: repartir en partes iguales",
        body: "Sumas todo y divides entre cuántos son. Ventas de 3 días: 100, 200 y 300. Suma = 600. Promedio = 600 ÷ 3 = 200 por día.\n\n```\npromedio = suma ÷ cantidad\n```",
      },
      {
        h: "La mediana: el número de en medio",
        body: "Ordenas los números y tomas el del centro. Con 100, 200, 300 la mediana es 200. Si un día vendes 10,000 por un pedido enorme, el promedio se dispara, pero la mediana casi no se mueve. Por eso la mediana muestra mejor un día «normal».",
      },
      {
        h: "La moda y el rango",
        body: "La moda es el valor que más se repite (el producto que más se vende). El rango es la diferencia entre el mayor y el menor: te dice qué tan dispersos están los números.",
        tip: "Regla práctica: si hay valores extremos, mira la mediana. Si no, el promedio basta.",
      },
    ],
    quiz: [
      { q: "Ventas: 10, 20, 30. ¿Cuál es el promedio?", options: ["15", "20", "60"], answer: 1, why: "(10 + 20 + 30) ÷ 3 = 60 ÷ 3 = 20." },
      { q: "Ventas: 100, 110, 120, 130, 5000. ¿Qué resume mejor un día normal?", options: ["El promedio", "La mediana", "El mayor"], answer: 1, why: "El 5000 es un caso raro que infla el promedio. La mediana (120) refleja el día normal." },
      { q: "En 5, 5, 8, 9, 5 — ¿cuál es la moda?", options: ["8", "9", "5"], answer: 2, why: "El 5 se repite tres veces: es el valor más frecuente." },
    ],
  },
  {
    id: "graficas",
    module: 1,
    title: "Gráficas que se entienden",
    minutes: 7,
    objective: "Elegir la gráfica correcta para cada pregunta.",
    videoId: "6yKC-j2Qh4s",
    videoTitle: "Gráficos en Excel: cómo crearlos desde cero fácilmente",
    sections: [
      {
        h: "Barras: comparar cantidades",
        body: "¿Qué producto vende más? Barras. Cada barra es una categoría y su altura es la cantidad. La más alta gana, se ve de un vistazo.",
      },
      {
        h: "Líneas: ver cambios en el tiempo",
        body: "¿Las ventas suben o bajan mes a mes? Línea. Los puntos se unen y la pendiente cuenta la historia: sube, baja o se queda igual.",
      },
      {
        h: "Pastel: partes de un todo (con cuidado)",
        body: "El pastel sirve solo con pocas partes (2 a 4) que suman 100%. Con muchas rebanadas nadie distingue cuál es mayor. Ante la duda, usa barras.",
        tip: "Toda gráfica necesita título y etiquetas. Una gráfica sin título es un dibujo, no una respuesta.",
      },
    ],
    quiz: [
      { q: "Quieres ver si las ventas suben mes a mes. ¿Qué gráfica?", options: ["Pastel", "Líneas", "Barras"], answer: 1, why: "Cambios en el tiempo = líneas. La pendiente muestra la tendencia." },
      { q: "Quieres comparar ventas de 6 productos. ¿Qué gráfica?", options: ["Barras", "Pastel", "Ninguna"], answer: 0, why: "Comparar categorías = barras. Con 6 rebanadas el pastel se vuelve ilegible." },
      { q: "¿Qué no puede faltar en una gráfica?", options: ["Colores brillantes", "Título y etiquetas", "Efecto 3D"], answer: 1, why: "Sin título ni etiquetas, nadie sabe qué está mirando." },
    ],
  },
  {
    id: "estadistica-aplicada",
    module: 1,
    title: "Estadística aplicada: dispersión y correlación",
    minutes: 10,
    objective: "Saber qué tan parejos son tus números y si dos cosas se mueven juntas.",
    videoId: "VWX6cuV7hsQ",
    videoTitle: "Análisis estadístico completo en Excel: media, mediana, moda y dispersión",
    videoMinutes: 15,
    sections: [
      {
        h: "La desviación estándar: qué tan dispersos están",
        body: "Dos tienditas venden en promedio $1,000 al día. Una vende casi siempre entre $950 y $1,050. La otra salta entre $200 y $1,800. El promedio es igual, pero el riesgo no. La desviación estándar mide ese salto: chica = números parejos, grande = números locos.",
      },
      {
        h: "Correlación: ¿se mueven juntas dos cosas?",
        body: "Si los días de más calor también son los de más venta de refresco, hay correlación positiva. Se mide de -1 a 1: cerca de 1 se mueven juntas, cerca de -1 una sube y la otra baja, cerca de 0 no hay relación.\n\n```\ncorrelación cerca de  1 → suben juntas\ncorrelación cerca de  0 → sin relación\ncorrelación cerca de -1 → una sube, otra baja\n```",
      },
      {
        h: "Correlación no es causa",
        body: "Que dos cosas se muevan juntas no prueba que una cause la otra. En verano suben el calor y las ventas de helado, pero también hay vacaciones. Antes de concluir, busca la tercera explicación.",
        tip: "En Excel: =DESVEST(...) para la dispersión y =COEF.DE.CORREL(...) para la correlación.",
      },
    ],
    quiz: [
      { q: "Dos negocios tienen el mismo promedio, pero uno tiene desviación estándar mucho mayor. ¿Qué significa?", options: ["Vende más", "Sus ventas diarias varían mucho más", "Es más nuevo"], answer: 1, why: "La desviación mide la dispersión: mayor = números más alejados del promedio." },
      { q: "Correlación de -0.9 entre precio y ventas. ¿Qué pasa si sube el precio?", options: ["Las ventas tienden a bajar", "Las ventas tienden a subir", "Nada, no hay relación"], answer: 0, why: "Cerca de -1 es relación fuerte e inversa: una sube, la otra baja." },
      { q: "Hay correlación entre dos cosas. ¿Puedes afirmar que una causa la otra?", options: ["Sí, siempre", "No, puede haber otra explicación", "Solo si es positiva"], answer: 1, why: "Correlación muestra que se mueven juntas, no por qué. Busca la tercera causa." },
    ],
  },
];

LESSONS.push(
  {
    id: "hojas-de-calculo",
    module: 2,
    title: "Hojas de cálculo: tus primeras fórmulas",
    minutes: 10,
    objective: "Usar Excel o Google Sheets para sumar, promediar y contar sin hacerlo a mano.",
    videoId: "stRd64hplfQ",
    videoTitle: "Cómo usar Excel para principiantes: curso básico completo",
    videoMinutes: 11,
    sections: [
      {
        h: "La celda y la fórmula",
        body: "Una hoja es una cuadrícula de celdas: columnas con letras (A, B, C) y filas con números (1, 2, 3). Una fórmula empieza con «=» y le ordena a la hoja calcular.\n\n```\n=A1+B1        suma dos celdas\n=SUMA(A1:A10)  suma un rango completo\n```",
      },
      {
        h: "Las 5 fórmulas que usarás el 90% del tiempo",
        body: "SUMA suma todo. PROMEDIO saca el promedio. MAX y MIN dan el mayor y el menor. CONTAR cuenta cuántos números hay. En Excel en inglés se llaman SUM, AVERAGE, MAX, MIN y COUNT.\n\n```\n=PROMEDIO(B2:B8)\n=MAX(B2:B8)\n=CONTAR(B2:B8)\n```",
      },
      {
        h: "Filtrar y ordenar",
        body: "Ordenar pone los datos de mayor a menor (o por fecha). Filtrar muestra solo lo que cumple una condición, por ejemplo solo las ventas de playera. No borra nada: solo esconde lo demás.",
        tip: "Practica en la pestaña «Practicar»: cambia los números y mira cómo se recalcula todo, igual que en una hoja.",
      },
    ],
    quiz: [
      { q: "¿Con qué signo empieza toda fórmula?", options: ["+", "=", "#"], answer: 1, why: "El «=» le dice a la hoja: «esto se calcula»." },
      { q: "Quieres el promedio de B2 a B8. ¿Cuál es correcta?", options: ["=SUMA(B2:B8)", "=PROMEDIO(B2:B8)", "=MAX(B2:B8)"], answer: 1, why: "PROMEDIO suma y divide entre la cantidad, automáticamente." },
      { q: "Al filtrar una tabla, ¿qué pasa con los datos que no cumplen?", options: ["Se borran", "Se esconden, no se borran", "Se duplican"], answer: 1, why: "Filtrar solo esconde. Al quitar el filtro, todo vuelve." },
    ],
  },
  {
    id: "tablas-dinamicas",
    module: 2,
    title: "Tablas dinámicas y BUSCARV",
    minutes: 12,
    objective: "Resumir miles de filas en segundos y cruzar datos de dos tablas.",
    videoId: "Qslu3EuH-oQ",
    videoTitle: "Curso de tablas dinámicas de cero a experto",
    videoMinutes: 154,
    sections: [
      {
        h: "La tabla dinámica resume sola",
        body: "Tienes 5,000 ventas y quieres el total por producto y por mes. A mano sería eterno. La tabla dinámica lo hace arrastrando campos: producto en filas, mes en columnas, monto en valores. Cambias el arreglo y el resumen cambia al instante, sin tocar tus datos.\n\n```\nFilas:    producto\nColumnas: mes\nValores:  suma de monto\n```",
      },
      {
        h: "BUSCARV: traer datos de otra tabla",
        body: "Tu tabla de ventas tiene el código del producto, pero el precio vive en otra tabla. BUSCARV busca el código allá y trae el precio acá. Es el cruce de datos más usado en oficinas.\n\n```\n=BUSCARV(A2, precios!A:B, 2, FALSO)\n```",
      },
      {
        h: "SUMAR.SI y CONTAR.SI: sumar con condición",
        body: "«Suma solo las ventas de playera» es =SUMAR.SI(rango, \"playera\", montos). CONTAR.SI cuenta cuántas cumplen. Son el puente entre las fórmulas básicas y las tablas dinámicas.",
        tip: "Antes de crear la tabla dinámica, convierte tus datos en Tabla oficial (Ctrl+T): así crece sola cuando agregas filas.",
      },
    ],
    quiz: [
      { q: "¿Para qué sirve una tabla dinámica?", options: ["Para decorar la hoja", "Para resumir y agrupar datos sin fórmulas", "Para borrar duplicados"], answer: 1, why: "Agrupa y resume miles de filas arrastrando campos, sin escribir fórmulas." },
      { q: "El precio está en otra tabla y lo quieres traer por código. ¿Qué usas?", options: ["SUMA", "BUSCARV", "PROMEDIO"], answer: 1, why: "BUSCARV busca un valor en otra tabla y trae el dato de al lado." },
      { q: "Quieres sumar solo las ventas mayores a $500. ¿Cuál sirve?", options: ["CONTAR", "SUMAR.SI", "MAX"], answer: 1, why: "SUMAR.SI suma únicamente las filas que cumplen la condición." },
    ],
  },
  {
    id: "limpiar-datos",
    module: 2,
    title: "Limpiar datos: el trabajo invisible",
    minutes: 8,
    objective: "Detectar y arreglar los errores típicos antes de calcular nada.",
    videoId: "e6BVhHpyfi8",
    videoTitle: "¿Excel desordenado? Aprende a limpiarlo como un experto con Power Query",
    sections: [
      {
        h: "Basura entra, basura sale",
        body: "Si los datos tienen errores, cualquier cálculo sale mal aunque la fórmula esté bien. Los analistas pasan gran parte del tiempo limpiando. Es normal, no es falla tuya.",
      },
      {
        h: "Los 4 problemas más comunes",
        body: "Duplicados: la misma venta registrada dos veces. Vacíos: celdas sin dato. Formatos mezclados: «Playera», «playera» y «PLAYERA» cuentan como tres productos distintos. Números como texto: «549» guardado como texto no se puede sumar.\n\n```\nPlayera   ← parece igual…\nplayera   ← …pero la computadora\nPLAYERA   ← los cuenta como 3\n```",
      },
      {
        h: "El orden correcto",
        body: "1) Quita duplicados. 2) Unifica nombres y formatos. 3) Decide qué hacer con los vacíos: llenarlos o dejarlos fuera, pero anótalo. 4) Recién entonces calcula.",
        tip: "Nunca limpies sobre el archivo original. Trabaja en una copia y guarda el original intacto.",
      },
    ],
    quiz: [
      { q: "«Playera», «playera» y «PLAYERA» en una columna. ¿Qué pasa al contar por producto?", options: ["Se cuentan como uno", "Se cuentan como tres", "Da error"], answer: 1, why: "La computadora distingue mayúsculas y acentos: hay que unificar antes de contar." },
      { q: "¿Cuál es el primer paso antes de calcular?", options: ["Hacer la gráfica", "Limpiar los datos", "Presentar resultados"], answer: 1, why: "Con datos sucios, todo cálculo posterior sale mal." },
      { q: "¿Dónde se limpia un archivo?", options: ["En el original", "En una copia", "No importa"], answer: 1, why: "El original se guarda intacto; si algo sale mal, vuelves a empezar." },
    ],
  },
  {
    id: "sql",
    module: 3,
    title: "SQL: preguntarle a una base de datos",
    minutes: 10,
    objective: "Escribir tu primera consulta: pedir, filtrar y ordenar datos con palabras.",
    videoId: "bKtKHA-HbY4",
    videoTitle: "Curso de SQL desde cero en español, paso a paso",
    videoMinutes: 150,
    sections: [
      {
        h: "SQL es pedir datos con frases",
        body: "Cuando los datos son millones, ya no caben en una hoja: viven en una base de datos. SQL es el idioma para pedirlos. Se lee casi como inglés simple.\n\n```\nSELECT producto, precio\nFROM ventas;\n```",
      },
      {
        h: "Filtrar con WHERE y ordenar con ORDER BY",
        body: "WHERE pone la condición («solo playera»). ORDER BY ordena el resultado («de mayor a menor precio»).\n\n```\nSELECT *\nFROM ventas\nWHERE producto = 'playera'\nORDER BY precio DESC;\n```",
      },
      {
        h: "Agrupar con GROUP BY: el resumen poderoso",
        body: "GROUP BY junta las filas por categoría y calcula sobre cada grupo: total vendido por producto, conteo por ciudad. Es la pregunta más útil en cualquier negocio.\n\n```\nSELECT producto, SUM(precio) AS total\nFROM ventas\nGROUP BY producto;\n```",
        tip: "Pruébalo en la pestaña «Practicar»: elige una consulta y mira qué filas devuelve.",
      },
    ],
    quiz: [
      { q: "¿Qué hace SELECT?", options: ["Borra datos", "Pide columnas", "Crea una tabla"], answer: 1, why: "SELECT dice qué columnas quieres ver." },
      { q: "Quieres solo las ventas de playera. ¿Qué palabra usas?", options: ["ORDER BY", "WHERE", "GROUP BY"], answer: 1, why: "WHERE filtra: solo pasan las filas que cumplen la condición." },
      { q: "Total vendido por cada producto. ¿Qué necesitas?", options: ["GROUP BY con SUM", "Solo SELECT", "ORDER BY"], answer: 0, why: "GROUP BY agrupa por producto y SUM suma dentro de cada grupo." },
    ],
  },
  {
    id: "sql-joins",
    module: 3,
    title: "SQL nivel 2: unir tablas con JOIN",
    minutes: 12,
    objective: "Cruzar ventas con clientes y productos, como se hace en el trabajo real.",
    videoId: "Lr7iqHLw3Uw",
    videoTitle: "SQL desde cero: incluye INNER JOIN y LEFT JOIN paso a paso",
    videoMinutes: 125,
    sections: [
      {
        h: "Los datos reales viven repartidos",
        body: "En una empresa no hay una sola tabla gigante. Hay una de ventas (fecha, cliente_id, producto_id, monto), una de clientes (id, nombre, ciudad) y una de productos (id, nombre, precio). El id es la llave que conecta todo.\n\n```\nventas:    id | cliente_id | producto_id | monto\nclientes:  id | nombre     | ciudad\nproductos: id | nombre     | precio\n```",
      },
      {
        h: "JOIN: pegar tablas por la llave",
        body: "INNER JOIN trae solo las filas que coinciden en ambas tablas. LEFT JOIN trae todas las de la izquierda, aunque no tengan pareja (ahí verás nulos, y eso también es información).\n\n```\nSELECT c.nombre, SUM(v.monto) AS total\nFROM ventas v\nJOIN clientes c ON v.cliente_id = c.id\nGROUP BY c.nombre\nORDER BY total DESC;\n```",
      },
      {
        h: "HAVING: filtrar después de agrupar",
        body: "WHERE filtra filas antes de agrupar. HAVING filtra grupos ya resumidos: «solo clientes que compraron más de $10,000 en total».\n\n```\nGROUP BY c.nombre\nHAVING SUM(v.monto) > 10000\n```",
        tip: "Regla de oro: WHERE = antes del resumen, HAVING = después del resumen.",
      },
    ],
    quiz: [
      { q: "¿Qué hace un JOIN?", options: ["Borra tablas", "Une tablas usando una columna en común", "Ordena el resultado"], answer: 1, why: "JOIN pega tablas por su llave, por ejemplo cliente_id con id." },
      { q: "Quieres todos los clientes, incluso los que nunca compraron. ¿Cuál usas?", options: ["INNER JOIN", "LEFT JOIN desde clientes", "GROUP BY"], answer: 1, why: "LEFT JOIN conserva todas las filas de la izquierda; sin compra, saldrá nulo." },
      { q: "Filtrar clientes cuyo total supera $10,000. ¿Dónde va la condición?", options: ["WHERE", "HAVING", "ORDER BY"], answer: 1, why: "El total existe después de agrupar: eso se filtra con HAVING." },
    ],
  },
);

LESSONS.push(
  {
    id: "python-pandas",
    module: 4,
    title: "Python y pandas: el siguiente nivel",
    minutes: 10,
    objective: "Saber qué es Python, qué hace pandas y leer tus primeras líneas sin miedo.",
    videoId: "9P2oNqRbdyI",
    videoTitle: "Análisis de datos con pandas en Python y Google Colab",
    videoMinutes: 50,
    sections: [
      {
        h: "¿Para qué programar si existe Excel?",
        body: "Excel sirve para miles de filas. Python sirve para millones, y repite el mismo análisis cada semana con un solo clic, sin errores de dedo. Es la herramienta principal del analista profesional.",
      },
      {
        h: "pandas: la tabla dentro de Python",
        body: "pandas es una librería (una caja de herramientas) que carga tablas y las analiza. Una tabla en pandas se llama DataFrame.\n\n```\nimport pandas as pd\n\ndatos = pd.read_csv(\"ventas.csv\")\ndatos.head()        # primeras filas\ndatos.describe()    # resumen rápido\n```",
      },
      {
        h: "Las mismas preguntas, en código",
        body: "Todo lo que aprendiste se traduce: promedio, agrupar, filtrar. No es otro mundo, es lo mismo con otra ropa.\n\n```\ndatos[\"precio\"].mean()                 # promedio\ndatos.groupby(\"producto\")[\"precio\"].sum()  # total por producto\n```",
        tip: "No necesitas instalar nada hoy. Primero domina las ideas; el código viene después y se aprende practicando.",
      },
    ],
    quiz: [
      { q: "¿Qué es pandas?", options: ["Un animal", "Una librería de Python para tablas", "Un tipo de gráfica"], answer: 1, why: "pandas carga, limpia y analiza tablas dentro de Python." },
      { q: "¿Qué ventaja tiene Python sobre Excel?", options: ["Es más bonito", "Repite análisis grandes sin errores manuales", "No necesita computadora"], answer: 1, why: "Automatiza: el mismo análisis, cada semana, con un clic." },
      { q: "datos[\"precio\"].mean() — ¿qué calcula?", options: ["El total", "El promedio del precio", "El máximo"], answer: 1, why: "mean() es «promedio» en inglés, igual que PROMEDIO en Excel." },
    ],
  },
  {
    id: "prediccion-intro",
    module: 4,
    title: "Primer vistazo a la predicción (machine learning)",
    minutes: 10,
    objective: "Entender qué es un modelo predictivo sin humo: datos pasados para estimar el futuro.",
    videoId: "qZq8BIA5_Ec",
    videoTitle: "Tu primer modelo predictivo en Python en 10 minutos",
    videoMinutes: 10,
    sections: [
      {
        h: "Predecir es buscar el patrón",
        body: "Si cada diciembre vendes el doble, puedes estimar el próximo diciembre. Un modelo hace eso con matemáticas: aprende el patrón de los datos pasados y lo aplica a datos nuevos. No adivina: extrapola.",
      },
      {
        h: "Entrenar y probar: no te engañes",
        body: "El modelo se entrena con una parte de los datos y se prueba con otra que nunca vio. Si solo lo pruebas con lo que ya estudió, parece perfecto y falla en la vida real, igual que un alumno que memorizó el examen.\n\n```\ndatos → 80% entrenar el modelo\n      → 20% probar si de verdad funciona\n```",
      },
      {
        h: "Cuándo NO necesitas machine learning",
        body: "Si la pregunta se responde con un promedio, una tabla dinámica o un SQL, eso es la respuesta. El modelo predictivo vale cuando hay un patrón complejo y muchos datos. Primero domina lo simple: es el 90% del trabajo.",
        tip: "El video de esta lección arma un modelo completo en 10 minutos. Míralo para perderle el miedo, no para memorizarlo.",
      },
    ],
    quiz: [
      { q: "¿Qué hace un modelo predictivo?", options: ["Adivina el futuro", "Aprende patrones pasados y los aplica a datos nuevos", "Borra datos viejos"], answer: 1, why: "Extrapola patrones: si el patrón cambia, la predicción falla." },
      { q: "¿Por qué se separan datos de entrenamiento y de prueba?", options: ["Para ahorrar espacio", "Para comprobar que funciona con datos que nunca vio", "Porque sí"], answer: 1, why: "Probar con lo ya estudiado engaña: hay que medirlo con datos nuevos." },
      { q: "Tu jefe pide el total vendido por mes. ¿Qué necesitas?", options: ["Machine learning", "Un GROUP BY o una tabla dinámica", "Una red neuronal"], answer: 1, why: "Lo simple primero: la mayoría de preguntas de negocio se responden sin modelos." },
    ],
  },
  {
    id: "power-bi",
    module: 5,
    title: "Power BI: tu primer dashboard",
    minutes: 12,
    objective: "Convertir tablas en un tablero visual que se actualiza solo.",
    videoId: "YaiS6eWCFQQ",
    videoTitle: "Dashboard profesional en Power BI en 2 horas: curso completo",
    videoMinutes: 130,
    sections: [
      {
        h: "Qué es un dashboard",
        body: "Un dashboard es una sola pantalla con los números clave (KPI) y gráficas que responden de un vistazo: cuánto vendí, qué producto manda, cómo va el mes contra el anterior. Power BI es la herramienta de Microsoft para construirlos y es gratis en su versión de escritorio.",
      },
      {
        h: "El flujo completo",
        body: "1) Conectas la fuente (Excel, SQL). 2) Limpias con Power Query, igual que en el módulo 2. 3) Relacionas las tablas. 4) Creas medidas con DAX, el idioma de fórmulas de Power BI. 5) Armas las gráficas y filtros.\n\n```\nTotal ventas = SUM(ventas[monto])\nTicket promedio = AVERAGE(ventas[monto])\n```",
      },
      {
        h: "La ventaja: se actualiza solo",
        body: "Cuando llegan datos nuevos, el dashboard se refresca con un clic. Nada de rehacer el reporte cada lunes a mano. Por eso las empresas lo piden tanto en las vacantes.",
        tip: "Empieza con 4 tarjetas KPI y 2 gráficas. Un dashboard saturado no se lee; uno simple se usa diario.",
      },
    ],
    quiz: [
      { q: "¿Qué es un KPI?", options: ["Un tipo de gráfica", "Un número clave que resume cómo va el negocio", "Un archivo de Excel"], answer: 1, why: "KPI = indicador clave: ventas del mes, ticket promedio, clientes nuevos." },
      { q: "¿Para qué sirve Power Query dentro de Power BI?", options: ["Para limpiar y transformar los datos antes de graficar", "Para enviar correos", "Para programar en Python"], answer: 0, why: "Es el mismo limpiador del módulo 2: deja los datos listos y repite los pasos solo." },
      { q: "¿Cuál es la gran ventaja de un dashboard bien hecho?", options: ["Se ve bonito", "Se actualiza con datos nuevos sin rehacerlo a mano", "Usa muchos colores"], answer: 1, why: "Conectado a la fuente, se refresca solo: el reporte del lunes deja de ser manual." },
    ],
  },
  {
    id: "tableau",
    module: 5,
    title: "Tableau: el otro dashboard que piden las empresas",
    minutes: 12,
    objective: "Saber qué es Tableau, en qué se diferencia de Power BI y armar tu primera vista.",
    videoId: "Whn07Z2Udhk",
    videoTitle: "Curso de Tableau completo en español, desde cero",
    videoMinutes: 200,
    sections: [
      {
        h: "Qué es Tableau",
        body: "Tableau es, junto con Power BI, la herramienta de dashboards más pedida en vacantes. Su fuerte es explorar datos arrastrando campos: pones producto en columnas, monto en filas, y la gráfica aparece. Tableau Public es gratis para practicar y publicar, con un aviso importante: todo lo que subas ahí queda público, así que nunca subas datos sensibles de un negocio.",
      },
      {
        h: "Dimensiones y medidas: la idea central",
        body: "Tableau separa tus columnas en dimensiones (texto y fechas: producto, ciudad, mes) y medidas (números que se suman o promedian: monto, cantidad). Casi todo en Tableau es combinar una dimensión con una medida.\n\n```\nDimensiones: producto, ciudad, fecha\nMedidas:     monto, cantidad, precio\n```",
      },
      {
        h: "Tableau o Power BI: ¿cuál aprender?",
        body: "Los dos hacen dashboards. Power BI se lleva mejor con Excel y Microsoft, y su versión de escritorio es gratis sin publicar nada. Tableau es muy fuerte explorando y en mapas. Para trabajar, dominar uno y conocer el otro te cubre casi todas las vacantes.",
        tip: "El video es un curso completo de unas 3 horas: míralo por partes, practicando cada capítulo en Tableau Public.",
      },
    ],
    quiz: [
      { q: "¿Qué cuidado debes tener con Tableau Public?", options: ["Es de pago", "Lo que publicas queda visible para todo el mundo", "No acepta archivos de Excel"], answer: 1, why: "Public es gratis, pero público: practica con datos que no sean sensibles." },
      { q: "En Tableau, «producto» y «ciudad» son…", options: ["Medidas", "Dimensiones", "Filtros"], answer: 1, why: "Texto y fechas son dimensiones; los números que se suman son medidas." },
      { q: "¿Qué estrategia cubre más vacantes?", options: ["Solo Tableau", "Dominar un dashboard y conocer el otro", "Ninguno, solo Excel"], answer: 1, why: "Power BI y Tableau se reparten el mercado: uno fuerte y el otro conocido te cubre." },
    ],
  },
  {
    id: "ia-para-analizar",
    module: 5,
    title: "IA para analizar: tu tutor, no tu muleta",
    minutes: 10,
    objective: "Usar la IA para aprender y trabajar más rápido, verificando siempre lo que te da.",
    videoId: "s8tUYRsJgQ8",
    videoTitle: "ChatGPT como tutor de fórmulas y análisis",
    videoMinutes: 18,
    sections: [
      {
        h: "Pídele que te enseñe, no que te resuelva",
        body: "La IA puede darte la fórmula hecha en 5 segundos, y no aprendes nada. Mejor: «Explícame paso a paso qué hace esta fórmula, como si nunca hubiera usado Excel, y hazme una pregunta para comprobar que entendí». Así la IA se vuelve tu tutor, igual que tu mentor en este curso.\n\n```\nPrompt tutor:\n«Explícame esta fórmula paso a paso y\nhazme una pregunta para comprobar que entendí: =SUMAR.SI(...)»\n```",
      },
      {
        h: "Verifica siempre con un caso pequeño",
        body: "La IA se equivoca con mucha seguridad. Antes de usar una fórmula o consulta suya, pruébala con 3 o 4 datos que puedas sumar a mano. Si el caso pequeño cuadra, confía. Si no, pídele que revise. Este hábito vale más que cualquier herramienta.",
      },
      {
        h: "Cuida los datos que le das",
        body: "No pegues en una IA pública datos sensibles: nombres de clientes, teléfonos, precios de costo, información de tu negocio que no quieres que salga. Describe la estructura («columnas: fecha, producto, monto») en vez de pegar la tabla completa.",
        tip: "En la pestaña Mentor tienes tu tutor dentro del curso: pregúntale dudas, pídele el plan de hoy o practica una entrevista.",
      },
    ],
    quiz: [
      { q: "¿Cuál es el mejor uso de la IA al aprender?", options: ["Que resuelva todo por ti", "Que te explique paso a paso y te haga preguntas", "Que escriba tu conclusión sin leerla"], answer: 1, why: "Como tutor acelera tu aprendizaje; como muleta, te deja sin saber." },
      { q: "La IA te da una fórmula. ¿Qué haces antes de usarla?", options: ["Usarla directo, la IA no se equivoca", "Probarla con un caso pequeño que puedas comprobar a mano", "Pedirle otra igual"], answer: 1, why: "La IA falla con seguridad. El caso pequeño es tu detector de errores." },
      { q: "¿Qué NO debes pegar en una IA pública?", options: ["La estructura de tus columnas", "Datos sensibles de clientes o de tu negocio", "Una fórmula de Excel"], answer: 1, why: "Describe la estructura; los datos sensibles se quedan contigo." },
    ],
  },
  {
    id: "portafolio",
    module: 5,
    title: "Tu portafolio: mostrar lo que sabes",
    minutes: 8,
    objective: "Convertir lo aprendido en proyectos que puedas enseñar para conseguir trabajo o clientes.",
    videoId: "p_NRtz32Ab4",
    videoTitle: "Cómo crear un portafolio para conseguir trabajo como analista de datos",
    sections: [
      {
        h: "Nadie contrata un curso, contratan evidencia",
        body: "Un certificado dice que viste videos. Un proyecto dice que sabes trabajar: pregunta, datos, limpieza, análisis, gráfica y conclusión. Con 3 proyectos bien contados ya tienes portafolio.",
      },
      {
        h: "Los 3 proyectos que cubren todo",
        body: "1) Excel: tabla dinámica y dashboard de ventas. 2) SQL: consultas con JOIN y GROUP BY sobre una base de ejemplo. 3) Power BI o Python: un tablero o análisis completo con conclusión escrita. Usa datos reales tuyos si puedes: los de un negocio conocido valen oro.",
      },
      {
        h: "Cómo contar cada proyecto",
        body: "En media página: qué pregunta respondiste, qué datos usaste, qué encontraste y qué recomiendas. Sin tecnicismos. Quien contrata lee eso en 1 minuto y decide si te entrevista.",
        tip: "Tu conclusión del proyecto final de este curso ya es la primera pieza de tu portafolio.",
      },
    ],
    quiz: [
      { q: "¿Qué convence más a quien contrata?", options: ["La lista de cursos vistos", "Proyectos terminados con conclusión clara", "Saber muchos nombres de herramientas"], answer: 1, why: "La evidencia de trabajo real pesa más que los certificados." },
      { q: "¿Cuántos proyectos bastan para empezar un portafolio?", options: ["Uno", "Tres bien contados", "Veinte"], answer: 1, why: "Tres que cubran Excel, SQL y dashboard/Python muestran el paquete completo." },
      { q: "Al contar un proyecto, ¿qué va primero?", options: ["Las fórmulas usadas", "La pregunta que respondiste y lo que encontraste", "El tamaño del archivo"], answer: 1, why: "Primero el hallazgo en lenguaje simple; el detalle técnico va después." },
    ],
  },
  {
    id: "proyecto-final",
    module: 5,
    title: "Proyecto final: tu primer análisis completo",
    minutes: 15,
    objective: "Juntar todo: pregunta, limpieza, cálculo, gráfica y conclusión.",
    videoId: "vGDfINz9-do",
    videoTitle: "Cómo afrontar un proyecto de análisis de datos",
    sections: [
      {
        h: "El caso",
        body: "Una tiendita quiere saber: «¿qué producto nos deja más dinero y qué día vendemos más?». Tienes las ventas de una semana en la pestaña «Practicar». Esos números son un ejemplo para practicar, cámbialos por los tuyos cuando quieras.",
      },
      {
        h: "Los 5 pasos de todo análisis",
        body: "1) Pregunta clara. 2) Revisa y limpia los datos. 3) Calcula: totales, promedios, el mayor. 4) Grafica para verlo. 5) Escribe la conclusión en una frase que cualquiera entienda.",
      },
      {
        h: "Tu turno",
        body: "Ve a «Practicar», juega con los números de la semana y luego escribe abajo tu conclusión: qué día vende más, cuánto es el promedio diario y qué recomendarías. Al guardarla, marcas el proyecto como hecho.",
        tip: "Una buena conclusión dice el hallazgo y la acción: «El sábado vende el doble; conviene tener más producto ese día».",
      },
    ],
    quiz: [
      { q: "¿Cuál es el orden correcto de un análisis?", options: ["Gráfica → pregunta → conclusión", "Pregunta → limpiar → calcular → graficar → concluir", "Calcular → concluir → limpiar"], answer: 1, why: "Ese orden evita calcular sobre datos sucios y concluir sin evidencia." },
      { q: "¿Qué hace buena a una conclusión?", options: ["Que sea larga", "Hallazgo + acción recomendada, en lenguaje simple", "Muchos tecnicismos"], answer: 1, why: "Quien decide necesita saber qué pasa y qué hacer, sin diccionario." },
      { q: "Terminaste la ruta. ¿Cuál es un buen siguiente paso?", options: ["Analizar datos reales tuyos, aunque sean pocos", "Esperar a saberlo todo", "Olvidar lo aprendido"], answer: 0, why: "Se aprende analizando. Tus propios números son el mejor gimnasio." },
    ],
  },
);

LESSONS.push(
  {
    id: "inferencia",
    module: 6,
    title: "¿Es real o fue suerte? Muestra e intervalo",
    minutes: 12,
    objective: "Saber cuándo un resultado se puede creer y cuándo es solo ruido.",
    videoId: "VQJpcYPfEI4",
    videoTitle: "Intervalo de confianza para la media poblacional",
    sections: [
      {
        h: "No puedes preguntarle a todo el mundo",
        body: "Para saber si a los clientes les gusta un producto nuevo no encuestas a millones: preguntas a una muestra, un grupo pequeño que represente a todos. Si la muestra está bien elegida, lo que pasa ahí se parece a lo que pasa en el total. Si solo preguntas a tus amigos, la muestra miente.",
      },
      {
        h: "El intervalo: el número con su margen",
        body: "Un resultado serio no dice «el 60% quiere el producto». Dice «entre 55% y 65%». Ese rango es el intervalo de confianza: el valor real casi seguro vive ahí dentro. Muestra más grande, intervalo más angosto, más certeza.\n\n```\nMuestra chica  → intervalo ancho  → poca certeza\nMuestra grande → intervalo angosto → más certeza\n```",
      },
      {
        h: "Significativo no es importante",
        body: "Que una diferencia sea «estadísticamente significativa» solo dice que probablemente no fue suerte. No dice que importe: subir ventas 0.1% puede ser real y a la vez no valer el esfuerzo. Pregunta siempre: ¿cuánto dinero o tiempo significa esto?",
        tip: "Ante cualquier encuesta, pregunta tres cosas: ¿a cuántos?, ¿a quiénes?, ¿cuál es el margen?",
      },
    ],
    quiz: [
      { q: "Encuestas solo a tus amigos sobre tu producto. ¿El problema?", options: ["La muestra no representa a los clientes", "Son muy pocos días", "Falta una gráfica"], answer: 0, why: "Muestra sesgada, resultado sesgado: tus amigos no son el mercado." },
      { q: "¿Qué hace una muestra más grande?", options: ["Intervalo más ancho", "Intervalo más angosto y más certeza", "Elimina los errores"], answer: 1, why: "Más datos, menos margen de duda. Nunca cero, pero sí menos." },
      { q: "Una mejora significativa de 0.1% en ventas. ¿Qué preguntas?", options: ["Nada, a celebrar", "Cuánto dinero significa en la práctica", "Quién hizo el cálculo"], answer: 1, why: "Real no es lo mismo que importante: traduce siempre a dinero o tiempo." },
    ],
  },
  {
    id: "sql-ventanas",
    module: 6,
    title: "SQL nivel 3: funciones ventana",
    minutes: 14,
    objective: "Calcular rankings y acumulados sin perder el detalle de cada fila.",
    videoId: "kUZyfAHqWfE",
    videoTitle: "Funciones de ventana en SQL Server",
    sections: [
      {
        h: "El problema que GROUP BY no resuelve",
        body: "GROUP BY resume y pierde las filas. A veces quieres cada venta Y su lugar en el ranking, o cada día Y el acumulado hasta ese día. Para eso están las funciones ventana: calculan sobre un grupo, pero conservan cada fila.",
      },
      {
        h: "ROW_NUMBER y RANK: el ranking",
        body: "«La venta más grande de cada mes» o «el top 3 de productos por ciudad» se resuelve numerando filas dentro de cada grupo con PARTITION BY.\n\n```\nSELECT producto, monto,\n  ROW_NUMBER() OVER (\n    PARTITION BY ciudad\n    ORDER BY monto DESC\n  ) AS lugar\nFROM ventas;\n```",
      },
      {
        h: "Acumulado con SUM() OVER",
        body: "El total acumulado día a día —cuánto llevamos vendido en el mes— es una suma ventana ordenada por fecha. Es de las consultas más pedidas en entrevistas.\n\n```\nSELECT fecha, monto,\n  SUM(monto) OVER (ORDER BY fecha) AS acumulado\nFROM ventas;\n```",
        tip: "PARTITION BY es como GROUP BY, pero sin colapsar las filas.",
      },
    ],
    quiz: [
      { q: "¿Qué diferencia a una función ventana de GROUP BY?", options: ["Es más rápida siempre", "Calcula sobre el grupo pero conserva cada fila", "No usa SELECT"], answer: 1, why: "GROUP BY resume a una fila por grupo; la ventana mantiene el detalle." },
      { q: "Top 3 productos por ciudad. ¿Qué usas?", options: ["ROW_NUMBER con PARTITION BY ciudad", "Solo WHERE", "ORDER BY sin más"], answer: 0, why: "Numeras dentro de cada ciudad y te quedas con los lugares 1 a 3." },
      { q: "Ventas acumuladas día a día en el mes:", options: ["SUM(monto) OVER (ORDER BY fecha)", "COUNT(*)", "MAX(monto)"], answer: 0, why: "La suma ventana ordenada por fecha va acumulando fila a fila." },
    ],
  },
  {
    id: "pandas-limpieza",
    module: 6,
    title: "pandas nivel 2: limpiar y unir tablas en código",
    minutes: 14,
    objective: "Repetir en Python la limpieza y los cruces que ya haces en Excel y SQL.",
    videoId: "EaHt4PvGY_A",
    videoTitle: "Curso de análisis de datos desde cero con Python: pandas, limpieza y merge",
    sections: [
      {
        h: "Limpiar con código se repite solo",
        body: "En Excel limpias a mano cada vez. En pandas escribes los pasos una vez y se repiten idénticos con datos nuevos: quitar duplicados, rellenar vacíos, unificar textos.\n\n```\ndatos = datos.drop_duplicates()\ndatos[\"producto\"] = datos[\"producto\"].str.lower().str.strip()\ndatos = datos.dropna(subset=[\"monto\"])\n```",
      },
      {
        h: "merge: el JOIN de pandas",
        body: "Unir ventas con clientes en pandas se llama merge y funciona como el JOIN de SQL: por la llave en común, conservando la izquierda si lo pides.\n\n```\ntodo = ventas.merge(clientes,\n  left_on=\"cliente_id\", right_on=\"id\",\n  how=\"left\")\n```",
      },
      {
        h: "Fechas de verdad",
        body: "Convertir la columna a fecha de verdad te deja agrupar por mes, semana o día de la semana en una línea. Es donde pandas le gana a Excel en velocidad de trabajo.\n\n```\ndatos[\"fecha\"] = pd.to_datetime(datos[\"fecha\"])\ndatos.groupby(datos[\"fecha\"].dt.month)[\"monto\"].sum()\n```",
        tip: "Todo lo que aprendiste se traduce: BUSCARV ≈ merge, tabla dinámica ≈ groupby, quitar duplicados ≈ drop_duplicates.",
      },
    ],
    quiz: [
      { q: "¿Cuál es la ventaja de limpiar con código?", options: ["Se ve profesional", "Los pasos se repiten idénticos con datos nuevos", "No hay que pensar"], answer: 1, why: "Automatizas la limpieza: mismo resultado, sin errores de dedo." },
      { q: "merge en pandas equivale a…", options: ["SUMA en Excel", "JOIN en SQL", "Filtrar"], answer: 1, why: "Une tablas por su llave, igual que el JOIN." },
      { q: "datos[\"producto\"].str.lower() sirve para…", options: ["Borrar la columna", "Unificar mayúsculas y minúsculas", "Ordenar"], answer: 1, why: "«Playera» y «CAFÉ» pasan a ser el mismo producto al contar." },
    ],
  },
  {
    id: "ab-testing",
    module: 6,
    title: "Pruebas A/B: decidir con evidencia",
    minutes: 12,
    objective: "Probar dos versiones y saber si la ganadora ganó de verdad.",
    videoId: "4mdaZdOAyn0",
    videoTitle: "A/B Testing: cómo tomar decisiones basadas en datos",
    sections: [
      {
        h: "La idea: mitad y mitad",
        body: "¿Vende más el precio $499 o el $549? ¿El anuncio A o el B? En una prueba A/B muestras cada versión a la mitad de la gente, al mismo tiempo, y comparas. Al mismo tiempo es la clave: si pruebas A en diciembre y B en enero, la temporada contamina todo.",
      },
      {
        h: "Una sola diferencia",
        body: "Si cambias precio, foto y texto a la vez y mejora, no sabes qué funcionó. Cambia UNA cosa por prueba. Y define antes qué vas a medir: ventas, clics, registros. Cambiar la métrica a mitad de camino es hacerse trampa.",
      },
      {
        h: "Dale tiempo y tamaño",
        body: "Con 20 visitas, cualquier diferencia puede ser suerte. Espera suficientes datos y no detengas la prueba en cuanto tu favorita vaya ganando: eso también es trampa, aunque sea sin querer.",
        tip: "Regla práctica: decide antes cuántos datos necesitas y cuánto durará la prueba. Luego respétalo.",
      },
    ],
    quiz: [
      { q: "Pruebas el anuncio A en diciembre y el B en enero. ¿El problema?", options: ["Ninguno", "La temporada contamina la comparación", "Faltan colores"], answer: 1, why: "Diciembre vende distinto que enero: la prueba debe ser al mismo tiempo." },
      { q: "Cambias precio, foto y texto a la vez y mejora. ¿Qué aprendiste?", options: ["Qué elemento funcionó", "Que algo funcionó, pero no qué", "Todo"], answer: 1, why: "Una sola diferencia por prueba, o no sabes qué causó el cambio." },
      { q: "Tu versión favorita va ganando al segundo día. ¿Qué haces?", options: ["Detener y celebrar", "Esperar los datos que definiste antes", "Cambiar la métrica"], answer: 1, why: "Detener temprano cuando te conviene convierte la suerte en «evidencia»." },
    ],
  },
  {
    id: "storytelling",
    module: 6,
    title: "Contar datos: que te entiendan y te hagan caso",
    minutes: 10,
    objective: "Presentar un análisis en 2 minutos sin perder a nadie.",
    videoId: "LLnw9ReJaAM",
    videoTitle: "Storytelling con datos: crear impacto al presentar",
    sections: [
      {
        h: "Empieza por la conclusión",
        body: "El error más común: contar todo el proceso y dejar el hallazgo al final, cuando ya nadie escucha. Al revés: primero la conclusión y la recomendación, después la evidencia. «El sábado vende el doble; propongo reforzar ese día. Aquí están los números».",
      },
      {
        h: "Una gráfica, un mensaje",
        body: "Cada gráfica debe poder leerse en 5 segundos y decir una sola cosa. Título que afirma («El sábado concentra el 28% de la semana»), no título que describe («Ventas por día»). Si necesitas explicar la gráfica, la gráfica está mal.",
      },
      {
        h: "Habla en dinero y tiempo",
        body: "A quien decide no le importan los porcentajes sueltos: le importa cuánto gana, cuánto ahorra o cuánto tarda. Traduce cada hallazgo: «esto son unos $4,000 más al mes si reforzamos el sábado».",
        tip: "Practica tu proyecto de portafolio en voz alta en 2 minutos: conclusión, evidencia, recomendación.",
      },
    ],
    quiz: [
      { q: "¿Con qué empiezas una presentación de datos?", options: ["Con el proceso completo", "Con la conclusión y la recomendación", "Con las herramientas usadas"], answer: 1, why: "Conclusión primero; la evidencia respalda después." },
      { q: "¿Cuál título de gráfica es mejor?", options: ["Ventas por día", "El sábado concentra el 28% de la semana", "Gráfica 3"], answer: 1, why: "El título que afirma el hallazgo se entiende en 5 segundos." },
      { q: "Tu hallazgo es «+12% de conversión». ¿Cómo lo presentas?", options: ["Solo el porcentaje", "Traducido a dinero o tiempo para el negocio", "Con más decimales"], answer: 1, why: "Quien decide piensa en dinero y tiempo, no en porcentajes sueltos." },
    ],
  },
  {
    id: "automatizar",
    module: 6,
    title: "Automatizar reportes: trabajar una vez, cobrar siempre",
    minutes: 12,
    objective: "Que el reporte del lunes se haga solo y tú solo lo revises.",
    videoId: "ry1iLZ7SxrM",
    videoTitle: "Cómo crear un reporte en Excel que se actualiza solo con Power Query",
    sections: [
      {
        h: "El reporte manual es una fuga de tiempo",
        body: "Si cada lunes copias, pegas y sumas lo mismo, estás pagando horas por algo que una máquina hace en segundos y sin errores. Automatizar es el salto de «hago reportes» a «construyo sistemas», y se paga mejor.",
      },
      {
        h: "Tres niveles de automatización",
        body: "Nivel 1: Power Query grabando tus pasos de limpieza. Nivel 2: dashboard conectado que se refresca solo (Power BI o Tableau). Nivel 3: un script en Python que baja datos, calcula y genera el reporte o manda el correo.\n\n```\nManual:    2 horas cada lunes\nPower Query: 5 minutos de revisión\nScript:      0 minutos, llega solo\n```",
      },
      {
        h: "Automatiza lo repetido, no lo raro",
        body: "Automatiza lo que haces igual cada semana. Lo que cambia cada vez déjalo manual. Y deja siempre una revisión humana rápida: un dato raro de entrada puede producir un reporte raro en silencio.",
        tip: "Tu primer candidato a automatizar: el reporte que más odias hacer a mano.",
      },
    ],
    quiz: [
      { q: "¿Qué conviene automatizar primero?", options: ["Lo que haces una vez al año", "Lo repetido e igual cada semana", "Todo, sin revisar"], answer: 1, why: "La repetición idéntica es donde la máquina gana y tú recuperas horas." },
      { q: "Power Query automatiza…", options: ["Los pasos de limpieza de datos", "Las ventas", "Las reuniones"], answer: 0, why: "Graba tu limpieza y la repite sola con datos nuevos." },
      { q: "Un reporte 100% automático necesita…", options: ["Nada más", "Una revisión humana rápida", "Más colores"], answer: 1, why: "Datos raros de entrada producen reportes raros en silencio: revisa." },
    ],
  },
);
