// ──────────────────────────────────────────────────────────────────────────
// Spain market records for the /vender-<market> landing pages.
//
// These are the Spain-side counterpart to the 17 /sell-<city> South Florida
// pages. Until now the entire Spain funnel was one generic /global-desk page,
// so an owner searching "vender villa Marbella comprador americano" had
// nowhere to land.
//
// COMPLIANCE (see CLAUDE.md):
//   · No invented figures. Every number rendered on these pages comes from
//     src/data/figures.json via the shared NETWORK_FIGURES block in the page
//     template — market records carry NO statistics of their own, precisely so
//     a plausible-sounding "average price in Marbella rose X%" can never be
//     introduced here without a source.
//   · No guarantee of sale, price, or timeline.
//   · Carlos is licensed in FLORIDA ONLY. Every record's `structure` field
//     restates that local Spanish representation stays with licensed Spanish
//     agencies. The template renders it on every page — it is not optional
//     garnish, it is the compliance spine of the Spain proposition.
//
//   · Fair housing: describe the property, the place and the agents it is
//     presented to. Never describe buyers by nationality, region of origin,
//     family status or wealth. scripts/verify-fair-housing.mjs checks this file.
//
// Each record's substance is market-specific (which property types, which
// submarkets, and what a Miami-area buyer agent will ask about them). Two markets
// read differently because the facts differ — not because wording was
// shuffled. Keep it that way when adding one.
// ──────────────────────────────────────────────────────────────────────────

export interface SpainMarket {
  /** URL slug — page lives at /vender-<slug> */
  slug: string;
  /** Market name as used in prose and headings */
  name: string;
  /** Name with its article, for running text ("de la Costa Blanca"); defaults to name */
  nameInText?: string;
  /** Wider region, for meta and breadcrumbs */
  region: string;
  /** <title> */
  title: string;
  /** Meta description — under 160 chars */
  description: string;
  keywords: string;
  /** H1 second line (italic gold) */
  heroTitle: string;
  /** Hero supporting paragraph */
  heroSub: string;
  /** What a Miami-area buyer agent needs to know about this market's property */
  whyHeading: string;
  whyBody: string;
  /** Three qualitative cards. No numbers — see compliance note above. */
  cards: { label: string; value: string; sub: string }[];
  /** Named submarkets an owner will recognise */
  submarkets: string[];
  /** What makes the Miami connection concrete for this market specifically */
  miamiLink: string;
  faqs: { q: string; a: string }[];
}

/** Shared across every Spain page — the licensing boundary, stated plainly. */
export const SPAIN_STRUCTURE =
  "Miami Global Listing Desk es un servicio de distribución internacional operado por Carlos Uzcategui, REALTOR® y titular de la licencia de Florida SL705771, a través de United Realty Group. Carlos está colegiado en Florida — no en España. La representación local en España (visitas, negociación y cualificación del comprador) la mantiene su agencia española con licencia. Toda actividad de MLS, portal, corretaje o cooperación está sujeta a requisitos de corretaje, plataforma y cumplimiento. No se garantiza colocación, comprador, precio ni venta.";

export const SPAIN_MARKETS: SpainMarket[] = [
  {
    slug: "vender-marbella",
    name: "Marbella",
    region: "Costa del Sol, Málaga",
    title: "Vender una Propiedad en Marbella | Miami Global Listing Desk",
    description:
      "Prepare su villa o ático de Marbella para agentes compradores del área de Miami. Su agencia española sigue siendo la suya. Carlos Uzcategui, FL SL705771.",
    keywords:
      "vender villa Marbella, vender propiedad Marbella comprador internacional, Marbella Puerto Banús vender, vender ático Marbella, Milla de Oro Marbella venta, Costa del Sol vender propiedad internacional",
    heroTitle: "ante los agentes compradores del área de Miami.",
    heroSub:
      "Carlos prepara la ficha de su villa o ático en español e inglés y la presenta a agentes del sur de Florida que representan a compradores. Su agencia en Marbella conserva el encargo.",
    whyHeading: "En Florida, muchos compradores trabajan con un agente. La ficha de su propiedad debe responder a las preguntas de ese agente.",
    whyBody:
      "Un agente comprador espera una ficha profesional: superficie construida y parcela por separado, régimen de propiedad, gastos de comunidad, IBI, estado de licencias y una descripción que no dependa de adjetivos. Un anuncio de portal traducido literalmente no siempre incluye esos datos. Preparar la propiedad para esa conversación es un trabajo distinto de publicarla.",
    cards: [
      {
        label: "A quién se presenta",
        value: "Agentes compradores",
        sub: "Profesionales del sur de Florida que representan a compradores",
      },
      {
        label: "Producto dominante",
        value: "Villa y ático en urbanización",
        sub: "Parcela privada, seguridad perimetral y servicios comunes",
      },
      {
        label: "Paralelismo con Miami",
        value: "Villa y casa junto al agua o al golf",
        sub: "Tipos de vivienda que un agente de Coral Gables o Fort Lauderdale compara a diario",
      },
    ],
    submarkets: [
      "Milla de Oro",
      "Puerto Banús",
      "Nueva Andalucía",
      "Sierra Blanca",
      "La Zagaleta",
      "Nagüeles",
      "Los Monteros",
      "Marbella Club",
      "Benahavís",
      "Estepona (Nueva Milla de Oro)",
    ],
    miamiLink:
      "Una villa en la Milla de Oro y una casa frente al agua en Coral Gables o Fort Lauderdale plantean preguntas parecidas: privacidad, seguridad, acceso al agua o al golf y gastos de mantenimiento. La ficha las responde en un formato que el agente puede reenviar a su cliente.",
    faqs: [
      {
        q: "¿Pierdo a mi agencia de Marbella si entro en esta mesa?",
        a: "No. Su agencia española mantiene la relación con usted, las visitas, la negociación local y la cualificación del comprador. Carlos es REALTOR® y titular de la licencia de Florida SL705771, no está licenciado en España: su función es preparar la propiedad para agentes compradores del área de Miami y canalizar la cooperación profesional cuando corresponda. La estructura está pensada para sumarse a su representación local, no para sustituirla.",
      },
      {
        q: "¿Qué tipo de propiedad de Marbella encaja?",
        a: "Encaja mejor la propiedad que se puede evaluar a distancia: titularidad clara, licencias en regla, superficies verificables y comunidad con cuentas ordenadas. El formato —villa, ático, obra nueva— importa menos que la calidad de la documentación. Nuestro equipo revisa cada solicitud y responde con una valoración de encaje franca, incluida la respuesta negativa cuando la propiedad no encaja en este canal.",
      },
      {
        q: "¿Se publica mi propiedad en el MLS de Miami?",
        a: "No automáticamente. Cualquier actividad de MLS, portal o corretaje está sujeta a las normas de la plataforma, a los requisitos de elegibilidad de la propiedad y al marco de cumplimiento aplicable — y varía según el caso. Lo que sí es constante es la preparación profesional del material y la vía de cooperación con agentes compradores a través de United Realty Group. No se promete colocación.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "En la vía de exclusiva, la comisión la paga el vendedor al cierre — sin cuota mensual. Los planes de activación de cartera se detallan en propuesta privada, operación por operación. Los términos comerciales se tratan siempre por escrito y en privado antes de cualquier activación.",
      },
    ],
  },
  {
    slug: "vender-madrid",
    name: "Madrid",
    region: "Comunidad de Madrid",
    title: "Vender un Piso o Villa en Madrid | Global Listing Desk",
    description:
      "Salamanca, Chamberí, La Moraleja: prepare su propiedad de Madrid para agentes compradores del área de Miami. Carlos Uzcategui, FL SL705771.",
    keywords:
      "vender piso Madrid comprador internacional, vender propiedad barrio Salamanca, vender chalet La Moraleja, vender ático Madrid, Puerta de Hierro venta, Chamberí vender piso",
    heroTitle: "ante agentes compradores del sur de Florida.",
    heroSub:
      "Carlos prepara la ficha de su propiedad en español e inglés y la presenta a agentes del sur de Florida que representan a compradores. Su agencia en Madrid conserva el encargo.",
    whyHeading: "Una propiedad de Madrid se entiende en Miami cuando la ficha está completa.",
    whyBody:
      "Un agente de Miami necesita datos que el anuncio habitual no siempre incluye: superficies construidas y útiles, régimen de comunidad, gastos, cargas y estado de la reforma. Con esa ficha en español e inglés puede evaluar un piso en Jerónimos o un chalet en Puerta de Hierro y enviarlo a su cliente.",
    cards: [
      {
        label: "A quién se presenta",
        value: "Agentes compradores",
        sub: "Profesionales del sur de Florida que representan a compradores",
      },
      {
        label: "Producto dominante",
        value: "Piso señorial y chalet",
        sub: "Vivienda clásica rehabilitada en el centro y chalet en urbanización al norte",
      },
      {
        label: "Paralelismo con Miami",
        value: "Piso y torre, chalet y casa",
        sub: "Tipos de vivienda que un agente de Brickell o Coral Gables compara a diario",
      },
    ],
    submarkets: [
      "Barrio de Salamanca",
      "Jerónimos",
      "Chamberí",
      "Almagro",
      "Chamartín",
      "El Viso",
      "La Moraleja",
      "Puerta de Hierro",
      "Aravaca",
      "Pozuelo de Alarcón",
    ],
    miamiLink:
      "Quien compra en Recoletos y quien compra en Key Biscayne hacen preguntas parecidas: seguridad jurídica, gastos de comunidad, estado del edificio y facilidad para volver a vender. La ficha las responde antes de la primera llamada.",
    faqs: [
      {
        q: "¿Por qué un comprador de Miami miraría Madrid?",
        a: "Algunos compradores del sur de Florida también buscan vivienda en Europa y consultan primero a su agente habitual. La mesa pone la ficha de su propiedad al alcance de ese agente. No se garantiza comprador, precio ni plazo.",
      },
      {
        q: "¿Mi agencia de Madrid sigue llevando la operación?",
        a: "Sí. Carlos es REALTOR® y titular de la licencia de Florida SL705771, no está licenciado en España. Las visitas, la negociación local y la cualificación del comprador en España las gestiona su agencia con licencia. La mesa aporta la preparación profesional del material y la vía de cooperación con agentes compradores del área de Miami, sin alterar su relación local.",
      },
      {
        q: "¿Sirve para un piso, o hace falta una cartera?",
        a: "Una sola propiedad es válida — no se requiere cartera. La vía de exclusiva está pensada exactamente para eso: una propiedad concreta, acuerdo a seis meses, comisión pagada por el vendedor al cierre y sin cuota mensual. Los planes de cartera existen para promotores y agencias con varias unidades.",
      },
      {
        q: "¿En qué idioma se prepara el material?",
        a: "Bilingüe. La ficha profesional se prepara en español e inglés porque el agente comprador y su cliente final rara vez leen el mismo idioma. Esa duplicidad es parte del trabajo de preparación, no un extra: un material que el agente no puede reenviar tal cual a su cliente no circula.",
      },
    ],
  },
  {
    slug: "vender-costa-blanca",
    name: "Costa Blanca",
    nameInText: "la Costa Blanca",
    region: "Alicante, Comunidad Valenciana",
    title: "Vender una Villa en la Costa Blanca | Global Listing Desk",
    description:
      "Jávea, Moraira, Altea, Dénia: prepare su propiedad de la Costa Blanca para agentes compradores de Miami. Carlos Uzcategui, FL SL705771.",
    keywords:
      "vender villa Jávea, vender casa Moraira, vender propiedad Altea, Costa Blanca vender comprador internacional, vender villa Dénia, Alicante vender propiedad internacional, Benissa vender casa",
    heroTitle: "ante agentes que representan a compradores en Florida.",
    heroSub:
      "Carlos prepara la ficha de su villa en español e inglés y la presenta a agentes del sur de Florida que representan a compradores. Es un canal distinto de los portales, y sus agencias locales siguen a cargo en España.",
    whyHeading: "Una villa de la Costa Blanca se puede evaluar a distancia cuando los datos están completos.",
    whyBody:
      "Un agente de Miami que no conoce Jávea, Moraira o Altea necesita algo más que fotos: parcela y superficie construida, orientación, vistas, distancia al mar y a los servicios, licencias y gastos anuales. Con esos datos en español e inglés puede valorar si la propiedad responde a lo que busca su cliente.",
    cards: [
      {
        label: "A quién se presenta",
        value: "Agentes compradores",
        sub: "Profesionales del sur de Florida que representan a compradores",
      },
      {
        label: "Producto dominante",
        value: "Villa con vistas al mar",
        sub: "Parcela independiente, piscina y orientación — producto de segunda residencia consolidado",
      },
      {
        label: "Paralelismo con Miami",
        value: "Villa y casa con piscina",
        sub: "Tipos de vivienda que un agente de Fort Lauderdale o Pompano Beach compara a diario",
      },
    ],
    submarkets: [
      "Jávea (Xàbia)",
      "Moraira",
      "Altea",
      "Dénia",
      "Benissa Costa",
      "Calpe",
      "Alfaz del Pi",
      "Albir",
      "Finestrat",
      "Santa Pola",
    ],
    miamiLink:
      "Una villa con vistas en Jávea y una casa en un canal navegable de Fort Lauderdale o Pompano Beach plantean preguntas parecidas: mantenimiento, seguros, gastos anuales y uso como segunda residencia. La ficha las responde antes de la primera llamada.",
    faqs: [
      {
        q: "Mi propiedad no es de lujo extremo. ¿Encaja igualmente?",
        a: "Puede encajar. El criterio no es el precio sino la claridad: titularidad sin cargas ocultas, licencias en regla, superficies verificables y comunidad ordenada. Una villa bien documentada es más fácil de evaluar para un agente comprador, sea cual sea su rango de precio. Nuestro equipo responde con una valoración de encaje franca en ambos sentidos.",
      },
      {
        q: "Ya trabajo con varias agencias en la zona. ¿Hay conflicto?",
        a: "En la vía de exclusiva se acuerda una relación concreta sobre una propiedad determinada; en el plan de activación, no. La estructura se define por escrito antes de cualquier actividad, precisamente para que la relación con sus agencias locales quede clara desde el principio. Su representación local en España la mantiene su agencia con licencia — Carlos está colegiado en Florida.",
      },
      {
        q: "¿Qué recibo exactamente?",
        a: "Preparación profesional del material en español e inglés, con los datos que un agente comprador de Florida necesita para evaluar y reenviar, y una vía de cooperación profesional a través de United Realty Group cuando corresponda. La exposición es infraestructura: no se garantiza colocación, comprador ni venta.",
      },
      {
        q: "¿Cuánto tarda el proceso?",
        a: "El proceso empieza con una revisión inicial y, si la propiedad encaja, sigue una propuesta escrita. La preparación del material depende de la documentación disponible de la propiedad. Lo que no puede fijarse por adelantado es el tiempo hasta un comprador: eso depende del mercado, del precio y de factores fuera del control de cualquier profesional, y nadie que le prometa un plazo se lo puede sostener.",
      },
    ],
  },
  {
    slug: "vender-ibiza",
    name: "Ibiza",
    region: "Islas Baleares",
    title: "Vender una Propiedad en Ibiza | Global Listing Desk",
    description:
      "Prepare su villa o finca de Ibiza para agentes compradores del área de Miami. Su agencia balear sigue siendo la suya. Carlos Uzcategui, FL SL705771.",
    keywords:
      "vender villa Ibiza, vender finca Ibiza, vender propiedad Ibiza comprador internacional, Ibiza venta propiedad lujo, Santa Eulalia vender casa, San José Ibiza vender villa, Baleares vender propiedad internacional",
    heroTitle: "ante agentes compradores de Miami, con discreción.",
    heroSub:
      "Carlos prepara la ficha de su villa o finca en español e inglés para agentes del sur de Florida que representan a compradores. Usted decide por escrito qué se comparte y con quién. Su agencia balear conserva el encargo.",
    whyHeading: "Una propiedad de Ibiza puede darse a conocer a agentes sin un anuncio abierto.",
    whyBody:
      "Algunos propietarios de la isla prefieren no publicar. En ese caso, la ficha se comparte de forma privada con agentes compradores del área de Miami e incluye lo que necesitan para evaluarla: superficies, parcela, accesos, licencias y situación urbanística.",
    cards: [
      {
        label: "A quién se presenta",
        value: "Agentes compradores",
        sub: "Profesionales del sur de Florida que representan a compradores",
      },
      {
        label: "Producto dominante",
        value: "Villa y finca payesa",
        sub: "Parcela amplia y privacidad; si existe licencia turística, debe acreditarse con documentación",
      },
      {
        label: "Requisito operativo",
        value: "Confidencialidad",
        sub: "La cooperación entre agentes permite dar a conocer la propiedad sin un anuncio público",
      },
    ],
    submarkets: [
      "Santa Eulalia del Río",
      "San José (Sant Josep)",
      "San Juan (Sant Joan)",
      "Ibiza ciudad · Dalt Vila",
      "Talamanca",
      "Cala Jondal",
      "Es Cubells",
      "San Antonio",
      "Roca Llisa",
      "Formentera",
    ],
    miamiLink:
      "Una finca en San José y una casa en Star Island o Bal Harbour plantean preguntas parecidas: privacidad, accesos, seguridad, mantenimiento y licencias. La ficha las responde sin poner la propiedad en un escaparate público.",
    faqs: [
      {
        q: "No quiero que mi propiedad se publique en abierto. ¿Es posible?",
        a: "Sí. La cooperación profesional entre agentes permite que agentes compradores conozcan una propiedad sin necesidad de anunciarla. El alcance del material y quién puede verlo se define por escrito antes de cualquier actividad.",
      },
      {
        q: "Mi propiedad tiene licencia turística. ¿Cambia algo?",
        a: "Cambia la documentación. Si la licencia está en regla, la ficha puede recoger los ingresos por alquiler que usted acredite. La normativa balear es estricta y un agente comprador preguntará por la licencia en la primera conversación, así que los datos deben ser exactos.",
      },
      {
        q: "¿Carlos está colegiado en España?",
        a: "No. Carlos Uzcategui es REALTOR® y titular de la licencia de Florida SL705771; opera a través de United Realty Group. No presta servicios de intermediación en España: la representación local —visitas, negociación y cualificación del comprador— la mantiene su agencia balear con licencia. La mesa se ocupa exclusivamente de la preparación y la activación del lado de Miami.",
      },
      {
        q: "¿Qué pasa si no encaja?",
        a: "Se lo diremos. Nuestro equipo revisa cada solicitud y responde con una valoración de encaje franca, incluida la negativa. Una propiedad que no encaja en este canal no mejora por entrar en un programa de activación, y decírselo cuesta menos que descubrirlo seis meses después.",
      },
    ],
  },
  {
    slug: "vender-barcelona",
    name: "Barcelona",
    region: "Cataluña",
    title: "Vender un Piso o Casa en Barcelona | Global Listing Desk",
    description:
      "Eixample, Sarrià-Sant Gervasi, Pedralbes: prepare su propiedad de Barcelona para agentes compradores de Miami. Carlos Uzcategui, FL SL705771.",
    keywords:
      "vender piso Barcelona comprador internacional, vender casa Pedralbes, vender ático Eixample, Sarrià Sant Gervasi vender piso, Barcelona vender propiedad internacional, Diagonal Mar vender, vender torre Barcelona",
    heroTitle: "ante agentes compradores del área de Miami.",
    heroSub:
      "Carlos prepara la ficha de su piso o casa en español e inglés y la presenta a agentes del sur de Florida que representan a compradores. Su agencia en Barcelona conserva el encargo.",
    whyHeading: "En Barcelona, el edificio cuenta tanto como el piso.",
    whyBody:
      "Un agente de Miami preguntará por el año de rehabilitación, el ascensor, la eficiencia energética, el régimen de la comunidad, el ruido y el aparcamiento. El anuncio habitual no siempre destaca esos datos, y el agente los necesita antes de enseñar nada a su cliente. Prepararlos es un trabajo de traducción técnica, no solo idiomática.",
    cards: [
      {
        label: "A quién se presenta",
        value: "Agentes compradores",
        sub: "Profesionales del sur de Florida que representan a compradores",
      },
      {
        label: "Producto dominante",
        value: "Piso señorial y torre",
        sub: "Finca regia rehabilitada en el Eixample y casa unifamiliar en la zona alta",
      },
      {
        label: "Dato decisivo",
        value: "Rehabilitación y comunidad",
        sub: "Año de reforma, estado del edificio y cuentas de la comunidad: lo primero que conviene documentar",
      },
    ],
    submarkets: [
      "Eixample Dreta",
      "Sarrià-Sant Gervasi",
      "Pedralbes",
      "Les Corts",
      "Gràcia",
      "Diagonal Mar",
      "El Born · Ciutat Vella",
      "Turó Parc",
      "Bonanova",
      "Sitges",
    ],
    miamiLink:
      "Un ático en el Eixample y un piso alto en Brickell o Downtown Miami plantean preguntas parecidas: estado del edificio, gastos de comunidad, servicios a pie de calle y facilidad para volver a vender. Un agente que trabaja con torres pedirá la ficha del edificio, no solo fotos del salón.",
    faqs: [
      {
        q: "¿Qué documentación necesito reunir?",
        a: "Cuanta más, mejor evaluación recibirá: nota simple, superficies (construida y útil, por separado), año de construcción y de rehabilitación, cédula de habitabilidad, certificado energético, cuota y estado de cuentas de la comunidad, y derramas aprobadas o previstas. La ausencia de alguno no impide la consulta inicial — solo hace la primera respuesta menos precisa.",
      },
      {
        q: "¿Mi agencia de Barcelona sigue llevando la propiedad?",
        a: "Sí. Carlos está colegiado en Florida, no en España. Su agencia catalana con licencia mantiene las visitas, la negociación local y la cualificación del comprador. La mesa aporta la preparación bilingüe del material y la vía de cooperación con agentes compradores del área de Miami.",
      },
      {
        q: "¿Por qué un comprador de Miami miraría Barcelona?",
        a: "Algunos compradores del sur de Florida también buscan vivienda en Europa y pueden consultarlo con su agente. La mesa pone la ficha de su propiedad al alcance de ese agente. No se garantiza comprador, precio ni plazo.",
      },
      {
        q: "¿Puedo presentar varias propiedades?",
        a: "Sí. Una sola propiedad es válida bajo la vía de exclusiva; para varias unidades o una promoción existe el plan de activación de cartera, con estructura de referidos a través de United Realty Group. Los términos se detallan en propuesta privada.",
      },
    ],
  },
  {
    slug: "vender-valencia",
    name: "Valencia",
    region: "Comunidad Valenciana",
    title: "Vender una Propiedad en Valencia | Global Listing Desk",
    description:
      "Ruzafa, El Cabanyal, La Eliana: prepare su propiedad de Valencia para agentes compradores de Miami. Carlos Uzcategui, FL SL705771.",
    keywords:
      "vender piso Valencia comprador internacional, vender casa La Eliana, vender piso Ruzafa, El Cabanyal vender propiedad, Valencia vender propiedad internacional, vender chalet Rocafort",
    heroTitle: "ante agentes compradores de Miami, con el contexto de su barrio.",
    heroSub:
      "Carlos prepara la ficha de su propiedad y una explicación clara de su barrio, en español e inglés, y las presenta a agentes del sur de Florida que representan a compradores. Su agencia en Valencia conserva el encargo.",
    whyHeading: "En Valencia, la ficha también tiene que explicar la ciudad.",
    whyBody:
      "Un agente de Miami que nunca ha trabajado en Valencia necesita contexto además de datos técnicos: conectividad, servicios, tipo de edificación de la zona y gastos habituales. Con ambas cosas puede explicar la propiedad a su cliente. Un anuncio suelto no le basta.",
    cards: [
      {
        label: "A quién se presenta",
        value: "Agentes compradores",
        sub: "Profesionales del sur de Florida que representan a compradores",
      },
      {
        label: "Producto dominante",
        value: "Piso rehabilitado y chalet",
        sub: "Vivienda urbana reformada en el centro y chalet en urbanización del área metropolitana",
      },
      {
        label: "Ventaja del material",
        value: "Contexto del barrio",
        sub: "Explicar la ciudad forma parte de la ficha, no es relleno",
      },
    ],
    submarkets: [
      "Ruzafa",
      "El Carmen · Ciutat Vella",
      "El Cabanyal",
      "Pla del Remei",
      "Gran Vía",
      "Benimaclet",
      "La Eliana",
      "Rocafort",
      "Godella",
      "Alboraya · Patacona",
    ],
    miamiLink:
      "Un piso en Ruzafa o un chalet en La Eliana y una casa en South Miami o Coral Springs plantean preguntas parecidas: transporte, servicios cercanos, gastos mensuales y estado de la vivienda. La ficha las responde para alguien que todavía no conoce la ciudad.",
    faqs: [
      {
        q: "Valencia no es un mercado de lujo. ¿Tiene sentido esta vía?",
        a: "Tiene sentido cuando la propiedad está bien documentada. Un agente comprador necesita datos claros en cualquier rango de precio. Dicho esto, no todo encaja: nuestro equipo revisa cada solicitud y responde con una valoración franca, incluida la respuesta negativa.",
      },
      {
        q: "¿Qué hace que una propiedad de Valencia destaque en este canal?",
        a: "La documentación completa y un contexto bien explicado. Superficies verificables, año de rehabilitación, certificado energético y cuentas de la comunidad resuelven la parte técnica; la parte de contexto —barrio, conectividad, servicios— es la que un agente sin experiencia previa en la ciudad necesita para poder defender la propiedad ante su cliente.",
      },
      {
        q: "¿Mi agencia de Valencia sigue interviniendo?",
        a: "Sí. Carlos Uzcategui es REALTOR® y titular de la licencia de Florida SL705771, no está licenciado en España y no presta servicios de intermediación en territorio español. Las visitas, la negociación y la cualificación del comprador las mantiene su agencia valenciana con licencia.",
      },
      {
        q: "¿Cómo empiezo?",
        a: "Con el formulario de esta página: ubicación, nombre y un teléfono de contacto. Nuestro equipo revisa cada consulta y responde con una valoración de encaje. Si tiene recorrido, la propuesta escrita detalla la vía —exclusiva o plan de activación— con alcance y términos en privado.",
      },
    ],
  },
];

export const getSpainMarket = (slug: string): SpainMarket | undefined =>
  SPAIN_MARKETS.find((m) => m.slug === slug);
