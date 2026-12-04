/**
 * Gadamax · Gurumba LIVE — NDA + oferta a Steve Baltodano
 *
 * Única fuente de verdad del texto. La página lo dibuja desde aquí y la función
 * calcula las huellas SHA-256 sobre esto mismo: el NDA firmado y la oferta
 * aceptada quedan atados a la versión exacta que se vio.
 * Cualquier cambio de texto o de números debe subir la VERSION correspondiente.
 *
 * La oferta NO viaja en el HTML: la función la entrega solo después de que el
 * NDA está firmado.
 */

export const GADAMAX = {
  razon: "Gadamax LLC",
  descripcion: "sociedad de responsabilidad limitada constituida bajo las leyes del Estado de Illinois, Estados Unidos de América, propietaria y operadora de la plataforma Gurumba (gurumba.com)",
  direccion: "2735 Hassert Blvd, Ste 135 #874, Naperville, IL 60564, Estados Unidos",
  firmante: "Marco Garzón",
  cargo: "Managing Member",
  correo: "mvg@gadamax.com"
};

/* Se precarga en el bloque de firma; Steve lo confirma o corrige. */
export const CONTRAPARTE = {
  nombre: "Steve Baltodano",
  pais: "Costa Rica"
};

/* ───────────────────────────── NDA ───────────────────────────── */

export const NDA_VERSION = "1.0";
export const NDA_FECHA = "4 de diciembre de 2026";
export const NDA_TITULO = "Acuerdo Mutuo de Confidencialidad y No Elusión";

export const NDA_PREAMBULO = `Este Acuerdo Mutuo de Confidencialidad y No Elusión (el «Acuerdo») se celebra entre ${GADAMAX.razon}, ${GADAMAX.descripcion}, con domicilio en ${GADAMAX.direccion} («Gadamax» o «Gurumba»), y la persona identificada en el bloque de firma de este documento (la «Contraparte»), por sí y por cualquier sociedad que controle. Gadamax y la Contraparte se denominan conjuntamente las «Partes» y cada una, indistintamente, la «Parte Reveladora» cuando entrega información y la «Parte Receptora» cuando la recibe.`;

export const NDA_CLAUSULAS = [
  {
    t: "1. Propósito",
    c: `Las Partes desean intercambiar información para evaluar, negociar y eventualmente ejecutar una asociación para producir eventos presenciales —talleres, conferencias y encuentros de uno o más días— con los gurus de Gurumba en Costa Rica y otros países de América Latina, incluida la eventual constitución de una sociedad para ese fin (el «Propósito»).`
  },
  {
    t: "2. Información Confidencial",
    c: `«Información Confidencial» significa toda información no pública que una Parte revele a la otra, en cualquier formato o verbalmente, con ocasión del Propósito, incluyendo sin limitación: la oferta y sus términos económicos, proyecciones, costos y supuestos financieros; el modelo de negocio, planes y estrategia de Gurumba; la identidad, datos de contacto, condiciones y acuerdos de los gurus de Gurumba; listas de sponsors, proveedores, venues, aliados y clientes; datos de usuarios y audiencias; y cualquier análisis o documento que la Parte Receptora prepare a partir de esa información. No requiere estar marcada como confidencial para quedar protegida.`
  },
  {
    t: "3. Obligaciones de la Parte Receptora",
    c: `La Parte Receptora se obliga a: (a) usar la Información Confidencial exclusivamente para el Propósito; (b) no divulgarla a terceros sin consentimiento previo y escrito de la Parte Reveladora; (c) protegerla con al menos el mismo cuidado con que protege su propia información confidencial, y nunca menos que un cuidado razonable; y (d) limitar el acceso a asesores (abogados, contadores) que necesiten conocerla para el Propósito y estén sujetos a obligaciones de confidencialidad al menos tan protectoras como estas, respondiendo por su cumplimiento.`
  },
  {
    t: "4. No elusión",
    c: `Durante la vigencia de este Acuerdo y por veinticuatro (24) meses desde su terminación, ninguna de las Partes usará la Información Confidencial de la otra para eludirla, directa o indirectamente, por sí o a través de terceros. En particular, la Contraparte no contactará a los gurus de Gurumba que conozca con ocasión del Propósito para proponerles eventos, talleres, cursos, sesiones o formatos equivalentes fuera de la asociación entre las Partes, ni desarrollará por su cuenta o con terceros un negocio de eventos presenciales con esos gurus o con el concepto, la marca o el modelo que Gurumba le revele. Las relaciones que la Contraparte tenga con una persona antes de la firma de este Acuerdo no quedan restringidas por esta cláusula.`
  },
  {
    t: "5. Exclusiones",
    c: `No constituye Información Confidencial aquella que la Parte Receptora demuestre que: (a) era o llegó a ser de dominio público sin incumplimiento de este Acuerdo; (b) ya obraba lícitamente en su poder antes de recibirla; (c) fue recibida lícitamente de un tercero sin obligación de confidencialidad; o (d) fue desarrollada de forma independiente sin uso de la Información Confidencial. Si una autoridad competente exige la divulgación, la Parte Receptora podrá divulgar lo estrictamente requerido, avisando antes a la Parte Reveladora cuando la ley lo permita.`
  },
  {
    t: "6. Propiedad y devolución",
    c: `La Información Confidencial es y seguirá siendo de la Parte Reveladora. Este Acuerdo no transfiere derechos de propiedad intelectual ni concede licencias; en particular, las marcas Gurumba y Gurumba LIVE pertenecen a Gadamax. A solicitud escrita de la Parte Reveladora, la Parte Receptora devolverá o destruirá la Información Confidencial y certificará su destrucción.`
  },
  {
    t: "7. Vigencia",
    c: `Este Acuerdo rige desde su firma y por dos (2) años, o hasta que las Partes lo reemplacen por los contratos definitivos de la asociación. Las obligaciones de confidencialidad sobreviven tres (3) años desde la terminación, y respecto de secretos empresariales, mientras conserven tal carácter.`
  },
  {
    t: "8. Sin otras obligaciones",
    c: `Este Acuerdo no obliga a ninguna de las Partes a celebrar la asociación ni contrato alguno. La oferta que Gadamax presenta después de la firma de este Acuerdo no es vinculante salvo en lo que ella misma indique; los términos definitivos constarán en los contratos que las Partes firmen.`
  },
  {
    t: "9. Incumplimiento",
    c: `La divulgación o el uso no autorizado de la Información Confidencial, o la elusión prevista en la cláusula 4, puede causar un daño irreparable no compensable solo con dinero, por lo que la Parte afectada podrá solicitar medidas cautelares o de cumplimiento específico, además de las demás acciones que le correspondan en derecho.`
  },
  {
    t: "10. Firma electrónica",
    c: `Las Partes celebran este Acuerdo por medios electrónicos y consienten el uso de registros y firmas electrónicas conforme a la Electronic Signatures in Global and National Commerce Act (E-SIGN Act, 15 U.S.C. § 7001 y siguientes), la Uniform Electronic Transactions Act (UETA) y las normas de comercio electrónico aplicables en el domicilio de la Contraparte. Escribir el nombre en el bloque de firma, junto con la aceptación expresa registrada en esta página, constituye una firma electrónica válida y vinculante. El registro electrónico de la firma —con fecha, hora y la huella criptográfica de esta versión— constituye el original del Acuerdo.`
  },
  {
    t: "11. Ley aplicable",
    c: `Este Acuerdo se rige por las leyes del Estado de Illinois, Estados Unidos de América, sin atender a sus normas de conflicto de leyes. Las Partes procurarán resolver de buena fe cualquier controversia antes de acudir a los tribunales competentes.`
  },
  {
    t: "12. Acuerdo completo",
    c: `Este documento es el acuerdo íntegro entre las Partes sobre su objeto. Solo podrá modificarse por escrito firmado por ambas Partes. Si alguna disposición fuera declarada inválida, las demás conservarán plena vigencia.`
  }
];

export function ndaCanonico() {
  return [
    `${NDA_TITULO} · versión ${NDA_VERSION} · ${NDA_FECHA}`,
    NDA_PREAMBULO,
    ...NDA_CLAUSULAS.map((x) => `${x.t}\n${x.c}`)
  ].join("\n\n");
}

/* ──────────────────────────── OFERTA ──────────────────────────── */

export const OFERTA_VERSION = "1.0";
export const OFERTA_FECHA = "4 de diciembre de 2026";
export const OFERTA_VIGENCIA = "31 de enero de 2027";

/* Escenario base del piloto. Son supuestos para validar juntos, no promesas.
   La calculadora de la página arranca con estos valores. */
export const ESCENARIO = {
  asistentes: 250,
  ticket: 500,            // entrada general, USD
  enPareja: 1,            // parte de los asistentes que compra en pareja (la segunda a mitad de precio); 1 = todos, lo más conservador
  sponsors: 30000,        // USD
  costos: [
    { k: "venue", t: "Venue, montaje y audiovisual (2 días)", fijo: 25000 },
    { k: "catering", t: "Alimentación (USD 30 por persona por día)", porPersona: 60 },
    { k: "gurus", t: "Gurus: 6 × (USD 1.000 de honorario + USD 800 de viáticos)", fijo: 10800 },
    { k: "pauta", t: "Pauta digital y producción de piezas", fijo: 15000 },
    { k: "cobro", t: "Ticketera y pasarela de pago (6 % de las entradas)", pctEntradas: 0.06 },
    { k: "staff", t: "Staff, diseño, materiales e imprevistos", fijo: 8000 }
  ]
};

export const OFERTA = {
  titulo: "Gurumba LIVE",
  bajada: "Llevemos al escenario al club de los que ya lo hicieron.",

  tesis: [
    "En América Latina sobran speakers profesionales. Lo que no existe es un escenario donde CEOs, fundadores y directivos que de verdad construyeron empresas cuenten cómo lo hicieron, con sus números, sus errores y sus decisiones.",
    "Eso es Gurumba: el club de los que ya lo hicieron. Hoy lo vivimos en línea, con sesiones 1:1, cursos en vivo y podcast. Gurumba LIVE lo lleva a un salón lleno, en talleres de uno o dos días.",
    "Tú lo viste antes que nadie: en Costa Rica un formato así agotó entradas y se replicó en otros países. Con un roster propio de gurus y una operación que conozca el mercado, ese negocio se puede repetir país por país."
  ],

  activos: [
    { n: "+30", t: "CEOs, fundadores y directivos de América Latina ya firmados como gurus" },
    { n: "4", t: "líneas en marcha: sesiones 1:1, cursos en vivo, podcast y capacitación para empresas" },
    { n: "1", t: "plataforma propia para vender entradas, registrar asistentes y seguir vendiéndoles después" }
  ],

  roles: {
    gurumba: [
      "La marca Gurumba y Gurumba LIVE",
      "El roster de gurus y la relación con cada uno",
      "Contenido, podcast y pauta digital",
      "Plataforma, venta de entradas y base de usuarios",
      "Lo que pasa después del evento: cursos, sesiones y membresías"
    ],
    steve: [
      "La operación en Costa Rica: venue, producción y logística",
      "Los sponsors (BAC y los que sumemos)",
      "Tu red y tu lectura del mercado",
      "Ser el headliner de la edición de Costa Rica",
      "Liderar la expansión a América Latina"
    ]
  },

  etapa1: {
    nombre: "Etapa 1 · Piloto en Costa Rica",
    figura: "Contrato de asociación entre Gadamax LLC y tú, por evento. Todavía no se crea una empresa: primero probamos que funciona.",
    puntos: [
      { t: "Aportes 50/50", c: "La preventa y los sponsors financian el evento. Lo que haga falta adelantar antes (depósito del venue, primera pauta) lo ponemos mitad y mitad." },
      { t: "Utilidad 50/50", c: "Cada evento sigue este orden: entran las entradas y los sponsors; se pagan los costos directos; se devuelven los adelantos a quien los puso; lo que queda se reparte 50/50." },
      { t: "Decisión de seguir o no", c: "La preventa abre 90 días antes del evento. Si a los 45 días no llegamos al 40 % del punto de equilibrio o no hay un sponsor ancla, reprogramamos o cambiamos de formato antes de comprometer más plata. El venue se reserva con depósito reembolsable." },
      { t: "Cobro y transparencia", c: "Gadamax LLC cobra las entradas por la plataforma de Gurumba. Tú ves las ventas y los costos en tiempo real, y la liquidación se hace dentro de los 30 días siguientes al evento." },
      { t: "Gurus", c: "Los gurus cobran su honorario y viáticos como un costo más del evento. Como socio, tú no cobras honorario de speaker en los eventos de la asociación: ganas por la utilidad." },
      { t: "Plazo", c: "Meta: realizar el piloto en el primer semestre de 2027." }
    ]
  },

  metas: {
    titulo: "Metas para pasar a la Etapa 2",
    items: [
      "Evento realizado en Costa Rica con utilidad positiva",
      "Al menos 200 asistentes pagos",
      "Al menos un sponsor ancla",
      "Tu decisión de liderar la expansión regional"
    ]
  },

  etapa2: {
    nombre: "Etapa 2 · Gurumba LIVE LLC",
    figura: "Si el piloto cumple las metas, creamos una empresa nueva dedicada solo a los eventos en vivo de Gurumba en América Latina.",
    socios: [
      { quien: "Gadamax LLC", pct: 51 },
      { quien: "Steve Baltodano", pct: 49 }
    ],
    vesting: {
      titulo: "Cómo se gana tu 49 %",
      tramos: [
        { pct: 19, t: "Al constituir la empresa, por el piloto de Costa Rica ya hecho" },
        { pct: 10, t: "Primer país nuevo con un evento con utilidad positiva" },
        { pct: 10, t: "Segundo país nuevo con un evento con utilidad positiva" },
        { pct: 10, t: "Tercer país nuevo con un evento con utilidad positiva" }
      ],
      nota: "Los tres países nuevos dentro de los 24 meses desde la constitución. Lo que no se gane en ese plazo queda en Gadamax."
    },
    puntos: [
      { t: "Tu rol", c: "Cofundador y Managing Partner LATAM: operación, sponsors y apertura de países." },
      { t: "Rol de Gadamax", c: "Marca, gurus, contenido, plataforma y finanzas." },
      { t: "Marca", c: "Gurumba licencia la marca Gurumba LIVE y el acceso a su roster de gurus a la empresa mientras exista. Si la empresa se disuelve, la marca vuelve a Gurumba." },
      { t: "Operadores locales", c: "Cada país nuevo se abre con un operador local que recibe hasta el 30 % de la utilidad de los eventos de su país, antes del reparto entre los socios." },
      { t: "Utilidades", c: "Se reparten según la participación de cada socio, después de las reservas operativas que acordemos en el presupuesto anual." },
      { t: "Decisiones", c: "La operación del día a día es tuya. Presupuesto anual, nuevos socios y deuda se aprueban entre los dos. Si nos trabamos en algo importante, hay una cláusula de compraventa entre socios para resolverlo." }
    ]
  },

  reglas: [
    { t: "Los gurus son de Gurumba", c: "Su relación contractual sigue siendo con Gurumba. Como en el acuerdo de confidencialidad que firmaste, no se los lleva nadie a otros eventos durante 24 meses." },
    { t: "Los asistentes", c: "Entran como usuarios de Gurumba; la asociación usa esos datos para sus propios eventos." },
    { t: "Tú como guru", c: "Además de socio, eres guru de Gurumba con las mismas reglas que todos: 70 % para ti en sesiones y cursos." },
    { t: "Mientras negociamos", c: "Durante 60 días desde que aceptes esta base, ninguno de los dos arma eventos de este formato con terceros." }
  ],

  naturaleza: "Esta oferta es la base para redactar los contratos y no es vinculante, salvo la confidencialidad ya firmada y la exclusividad de negociación de 60 días. Los términos definitivos quedan en los contratos que firmemos, revisados por nuestros abogados.",

  pasos: [
    "Aceptas esta base aquí mismo (o me dejas tus comentarios).",
    "Una llamada de 30 minutos para validar los números del piloto.",
    "En dos semanas tienes el contrato del piloto para firmar.",
    "Abrimos la preventa de Costa Rica."
  ]
};

export function ofertaCanonica() {
  return JSON.stringify({ v: OFERTA_VERSION, f: OFERTA_FECHA, vig: OFERTA_VIGENCIA, e: ESCENARIO, o: OFERTA });
}
