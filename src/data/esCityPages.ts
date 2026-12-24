// Content for the Spanish city seller pages (/es/vender-<city>).
//
// Rules for this file (CLAUDE.md compliance section applies in full):
// - Local facts come from the matching English page. Do not add new ones here.
// - Describe the place and the housing, never the people who live there.
// - No typed market figures: the template renders the official numbers.
// - No outcome, price or timeline promises. Legal and tax points go to a licensed professional.

import type { CitySellerContent } from "../components/CitySellerPage";

const VALORACION = "/journal/valoracion-casa-miami-broward-espanol-2026";
const GASTOS = "/journal/gastos-de-cierre-y-firpta-al-vender-casa-miami-broward-2026";
const GUIA = "/journal/vender-casa-miami-sur-florida-guia-2026";

export const ES_CITY_PAGES: readonly CitySellerContent[] = [
  {
    slug: "es/vender-miami",
    lang: "es",
    sourcePage: "es-vender-miami",
    city: "Miami",
    seo: {
      title: "Vender su Casa en Miami, FL | Agente Inmobiliario",
      description: "Conozca el rango de precio de su casa o condominio en Miami según las ventas de su zona, con un estimado de costos y un plan de venta. Revisión gratuita.",
      ogTitle: "Vender su Casa en Miami, FL | Carlos Uzcategui",
      ogDescription: "Precio según su zona y su tipo de propiedad, estimado de costos y plan de venta para propietarios en Miami. Revisión gratuita y confidencial.",
    },
    alternate: { en: "sell-miami", es: "es/vender-miami" },
    trail: [
      { name: "Vender", path: "/es/vender" },
      { name: "Vender en Miami", path: "/es/vender-miami" },
    ],
    service: { name: "Representación de vendedores y listado MLS - Miami, FL" },
    hero: {
      title: "Venda su casa en Miami.",
      second: "El precio se decide en su zona.",
      summary: "Una casa en Coconut Grove y un apartamento en Edgewater no se venden con el mismo plan. Carlos parte de las ventas más cercanas a la suya y prepara lo que pide cada tipo de propiedad.",
    },
    local: {
      title: "Ningún promedio de Miami le dice cuánto vale su casa.",
      paragraphs: [
        "Dentro de la ciudad de Miami están las casas de Coconut Grove, las torres de Edgewater, las viviendas antiguas del Upper East Side y las cuadras de La Pequeña Habana y Wynwood, donde se mezclan casas, edificios pequeños y comercios. Cambian el lote, la edad y el tipo de construcción.",
        "Carlos limita la comparación a su zona y a propiedades como la suya. Si es una casa, estudia el terreno, los permisos y la zona de inundación. Si es un condominio, comienza por el edificio y su asociación.",
      ],
      factorsTitle: "Qué influye en el precio de una propiedad en Miami",
      factors: [
        { title: "La zona", body: "Lo que se vendió a pocas cuadras suele orientar más que una cifra de toda la ciudad." },
        { title: "Casa o condominio", body: "La casa se mide por terreno y estructura; el condominio, por edificio, piso y cuota." },
        { title: "Antigüedad y permisos", body: "El techo, la electricidad, la plomería y las ampliaciones generan preguntas. Conviene tener los registros a mano." },
        { title: "Cercanía al agua", body: "Puede sumar atractivo, pero la elevación y el seguro también entran en las cuentas del comprador." },
      ],
    },
    faqs: [
      {
        q: "¿Cuánto vale mi casa en Miami?",
        a: "Depende de su zona, del tipo de propiedad y de su estado, no de un promedio de la ciudad. Un estimado automático puede pasar por alto sus mejoras y sus permisos. Carlos revisa en el MLS las ventas cerradas y pendientes y las propiedades en venta cerca de la suya, y le explica qué rango de precio respaldan.",
      },
      {
        q: "¿Qué gastos tengo que pagar al vender una casa en Miami?",
        a: "Por lo general, el vendedor cubre el impuesto documental sobre la escritura, los honorarios de cierre, su parte de los impuestos a la propiedad y la compensación inmobiliaria que haya acordado por escrito. También se liquida la hipoteca, si existe. Carlos prepara un estimado para su caso; la compañía de títulos confirma los montos finales.",
      },
      {
        q: "¿Es distinto vender una casa que un condominio en Miami?",
        a: "Sí, cambian los documentos y las preguntas del comprador. En una casa pesan el terreno, la estructura y los permisos. En un condominio, el comprador y su banco examinan además las finanzas de la asociación, el estudio de reservas, las cuotas especiales y las reglas. Carlos organiza la preparación según el caso.",
      },
      {
        q: "¿Puedo vender mi propiedad en Miami si vivo en otro país?",
        a: "Sí, buena parte del proceso se puede coordinar a distancia. Carlos organiza el acceso autorizado, las fotografías y las visitas, y le informa en español. Consulte temprano con un abogado sobre la firma y los poderes, y con un asesor fiscal sobre FIRPTA, la retención federal que puede aplicarse a vendedores extranjeros.",
      },
      {
        q: "¿Qué recibo en la revisión gratuita para vendedores en Miami?",
        a: "Recibe un rango de precio probable, basado en ventas cercanas y en su tipo de propiedad, junto con una conversación confidencial sobre sus opciones. También se habla de los costos y de los pasos para salir al mercado. Solicitarla no le obliga a vender ni a firmar nada. Complete el formulario o escriba por WhatsApp.",
      },
    ],
    guides: [
      { href: GUIA, title: "Cómo vender una casa en Miami y el sur de Florida" },
      { href: VALORACION, title: "Cuánto vale su casa: análisis de mercado o estimado automático" },
      { href: GASTOS, title: "Gastos de cierre y FIRPTA para vendedores" },
    ],
  },
  {
    slug: "es/vender-hialeah",
    lang: "es",
    sourcePage: "es-vender-hialeah",
    city: "Hialeah",
    mlsCity: "Hialeah",
    seo: {
      title: "Vender su Casa en Hialeah, FL | Agente Inmobiliario",
      description: "Antes de vender su casa o dúplex en Hialeah, revise permisos, ampliaciones y precio con Carlos Uzcategui. Reciba un rango de precio y un estimado de costos.",
      ogTitle: "Vender su Casa en Hialeah, FL | Carlos Uzcategui",
      ogDescription: "Permisos, ampliaciones y precio de su casa o dúplex en Hialeah, revisados antes de salir al mercado. Consulta gratuita con Carlos Uzcategui.",
    },
    alternate: { en: "sell-hialeah", es: "es/vender-hialeah" },
    trail: [
      { name: "Vender", path: "/es/vender" },
      { name: "Vender en Hialeah", path: "/es/vender-hialeah" },
    ],
    service: { name: "Representación de vendedores y listado MLS - Hialeah, FL" },
    hero: {
      title: "Venda su casa en Hialeah.",
      second: "Primero los permisos, después el precio.",
      summary: "Muchas casas de Hialeah se han ampliado con los años, y el banco del comprador suele preguntar por esas obras. Carlos consulta el historial de permisos y luego define con usted el precio de la casa o del dúplex.",
    },
    local: {
      title: "Un cuarto sin permiso puede cambiar la oferta.",
      paragraphs: [
        "Una terraza cerrada, un garaje convertido o un cuarto añadido influyen en el préstamo, en el avalúo y en lo que alguien puede pagar. Por eso, en Hialeah, el historial de permisos se revisa antes de hablar de una cifra.",
        "Los dúplex y edificios pequeños siguen otra lógica: además del estado, cuentan la renta y los gastos. Tenga listos los contratos de alquiler y una relación de las rentas actuales antes de la primera visita.",
      ],
      factorsTitle: "Dónde cambia el precio en Hialeah",
      factors: [
        { title: "Hialeah central", body: "Casas y dúplex de mediados del siglo pasado, cerca del Palmetto." },
        { title: "Oeste de Hialeah", body: "Casas y townhomes más nuevos, en dirección al Turnpike." },
        { title: "Zona del Leah Arts District", body: "Cuadras de industria ligera con calles residenciales cercanas." },
        { title: "Edificios de condominios", body: "Los hay antiguos y nuevos; en el precio pesan la cuota y la salud financiera de la asociación." },
      ],
    },
    faqs: [
      {
        q: "¿Cuánto vale mi casa en Hialeah?",
        a: "Su valor sale de las ventas recientes de casas parecidas, ajustadas por el estado, el terreno y el espacio construido con permiso. Dos casas de igual tamaño pueden valer distinto si una tiene ampliaciones sin registrar. Carlos revisa esos datos y le presenta un rango de precio razonado, que no es un avalúo ni una garantía.",
      },
      {
        q: "¿Cómo afecta una ampliación sin permiso a la venta de mi casa en Hialeah?",
        a: "La ampliación puede limitar lo que el comprador logre financiar, porque el banco o el tasador quizá no cuenten ese espacio. Carlos busca el historial desde el principio para que usted decida si resuelve el permiso antes o lo refleja en el precio. En ambos casos, consulte con un abogado qué debe declarar al comprador. Las dudas sobre permisos corresponden a la ciudad o a un profesional con licencia.",
      },
      {
        q: "¿Cómo se calcula el precio de un dúplex en Hialeah?",
        a: "Se calcula con ventas de dúplex comparables y con los ingresos de la propiedad: rentas actuales, condiciones de los contratos y gastos. El estado del edificio también cuenta. Si usted entrega los contratos y la lista de rentas desde el principio, el comprador y su banco pueden comprobar los números.",
      },
      {
        q: "¿Cuánto cuesta vender una casa en Hialeah?",
        a: "El costo depende del precio, de los saldos pendientes y de lo que usted negocie. Suelen aparecer la compensación inmobiliaria, el impuesto documental, los gastos de título y el trámite de cualquier permiso abierto que decida cerrar. Pida a Carlos una hoja con el neto estimado antes de listar. Un contador puede explicarle los impuestos sobre la ganancia.",
      },
      {
        q: "¿La consulta con Carlos cuesta algo o me obliga a vender?",
        a: "No, es gratuita, privada y sin obligación. Carlos conversa con usted en español o inglés sobre la casa o el dúplex, los permisos, las ventas parecidas y sus fechas. Al final usted tiene un precio orientativo y una lista de lo que conviene poner en orden, y decide con calma si vende, espera o deja las cosas como están.",
      },
    ],
    guides: [
      { href: VALORACION, title: "Por qué un estimado en línea no basta para poner precio" },
      { href: GASTOS, title: "Qué gastos paga el vendedor al cierre" },
    ],
    officeId: "hialeah",
  },
  {
    slug: "es/vender-kendall",
    lang: "es",
    sourcePage: "es-vender-kendall",
    city: "Kendall",
    listingsZone: "Kendall",
    seo: {
      title: "Vender su Casa en Kendall, FL | Agente Inmobiliario",
      description: "Reciba un análisis de precio de su casa en Kendall con ventas de su misma subdivisión, los costos probables y un plan para salir al mercado. Sin compromiso.",
      ogTitle: "Vender su Casa en Kendall, FL | Carlos Uzcategui",
      ogDescription: "Precio basado en ventas de su subdivisión, costos probables y plan para vender en Kendall. Análisis gratuito con Carlos Uzcategui.",
    },
    alternate: { en: "sell-kendall", es: "es/vender-kendall" },
    trail: [
      { name: "Vender", path: "/es/vender" },
      { name: "Vender en Kendall", path: "/es/vender-kendall" },
    ],
    service: { name: "Representación de vendedores y listado MLS - Kendall, FL" },
    hero: {
      title: "Venda su casa en Kendall.",
      second: "Empiece por lo vendido a su alrededor.",
      summary: "Kendall es extenso y el precio cambia de una subdivisión a otra. Carlos busca las ventas más parecidas y cercanas, ajusta según el lote y las mejoras, y le explica el resultado en palabras sencillas.",
    },
    local: {
      title: "Dos casas iguales sobre el papel pueden no valer lo mismo.",
      paragraphs: [
        "Kendall ocupa una parte amplia del suroeste de Miami-Dade, con barrios consolidados de casas, comunidades de townhomes y condominios. Unas propiedades tienen asociación y otras no, así que el costo mensual también varía.",
        "El primer paso es encontrar una venta reciente del mismo modelo o de uno similar. Luego Carlos anota lo que ha cambiado desde que se construyó la suya: techo, ventanas, cocina, piscina, cuartos agregados y los permisos de cada obra.",
      ],
      factorsTitle: "Qué influye en el precio de una casa en Kendall",
      factors: [
        { title: "Ventas de su subdivisión", body: "Se consultan antes que las cifras generales de Kendall." },
        { title: "Terreno y piscina", body: "Un patio aprovechable, una esquina, una piscina o agua detrás de la casa modifican la comparación." },
        { title: "Techo, ventanas y sistemas", body: "Compradores y aseguradoras piden edades y permisos, sobre todo en casas con décadas de uso." },
        { title: "Obras agregadas", body: "Un garaje cerrado necesita respaldo. Un permiso abierto se atiende con más calma antes de listar." },
      ],
    },
    faqs: [
      {
        q: "¿Cómo puedo saber el valor de mi casa en Kendall?",
        a: "Comience por las ventas recientes de su propia subdivisión, no por el promedio de toda el área. Carlos busca modelos similares y ajusta según el año, el terreno, la piscina, el techo y el acceso a vías como el Turnpike. El resultado es un rango de precio con sus razones, para que usted pueda preguntar y decidir.",
      },
      {
        q: "¿Qué documentos de la asociación necesito para vender en Kendall?",
        a: "Si su subdivisión tiene asociación (HOA), reúna pronto el presupuesto, las reglas, la cuota vigente y cualquier aviso de cuota especial. Más cerca del cierre se pide el estoppel, la carta que indica cuánto se debe a la asociación. Carlos le ayuda a ordenar las fechas. Si su casa no pertenece a una asociación, puede omitir este paso.",
      },
      {
        q: "¿Debo cerrar los permisos abiertos antes de vender en Kendall?",
        a: "Conviene al menos conocerlos y estudiar el trámite antes de recibir ofertas. Un permiso abierto por un techo, una piscina o un cuarto añadido puede surgir durante la compra y complicar las fechas. Carlos le ayuda a identificar qué falta; la oficina de permisos o un contratista con licencia le indica cómo resolverlo.",
      },
      {
        q: "¿Cuál es el momento adecuado para vender en Kendall?",
        a: "No hay un solo mes adecuado: en Kendall se venden casas durante todo el año. Importan más la cantidad de casas similares en venta, la preparación de la suya y la fecha en que usted necesita mudarse. Carlos revisa la competencia y las ventas pendientes con usted. Elegir una fecha no garantiza un resultado.",
      },
      {
        q: "¿Qué se conversa en la revisión privada de mi casa en Kendall?",
        a: "Se conversa sobre el estado de la casa, las ventas comparables, la asociación si la hay y la forma de llegar a los compradores. También puede preguntar por gastos y fechas. Es gratis, queda entre usted y Carlos, y no le compromete a poner la casa en venta. Para empezar, deje la dirección en esta página.",
      },
    ],
    guides: [
      { href: VALORACION, title: "Cómo se prepara un análisis de precio para su casa" },
      { href: GUIA, title: "Guía para propietarios que piensan vender en 2026" },
    ],
    officeId: "kendall",
  },
  {
    slug: "es/vender-pembroke-pines",
    lang: "es",
    sourcePage: "es-vender-pembroke-pines",
    city: "Pembroke Pines",
    seo: {
      title: "Vender su Casa en Pembroke Pines, FL | Agente Inmobiliario",
      description: "Vea cómo se compara su casa con las ventas de su comunidad en Pembroke Pines. Carlos Uzcategui prepara un rango de precio y un estimado de lo que recibiría.",
      ogTitle: "Vender su Casa en Pembroke Pines, FL | Carlos Uzcategui",
      ogDescription: "Rango de precio según las ventas de su comunidad en Pembroke Pines y un estimado de lo que recibiría. Revisión privada, sin costo.",
    },
    alternate: { en: "sell-pembroke-pines", es: "es/vender-pembroke-pines" },
    trail: [
      { name: "Vender", path: "/es/vender" },
      { name: "Vender en Pembroke Pines", path: "/es/vender-pembroke-pines" },
    ],
    service: { name: "Representación de vendedores y listado MLS - Pembroke Pines, FL" },
    hero: {
      title: "Venda su casa en Pembroke Pines.",
      second: "Su comunidad marca la comparación.",
      summary: "El promedio de la ciudad junta townhomes, casas antiguas y residencias grandes tras una garita. Carlos trabaja con las ventas de su comunidad y le muestra precio y costos probables antes de que usted decida.",
    },
    local: {
      title: "El este y el oeste de la ciudad se valoran por separado.",
      paragraphs: [
        "Pembroke Pines va de barrios más antiguos, al este, a comunidades planificadas del oeste como Silver Lakes, Pembroke Falls y Chapel Trail. De una a otra cambian el tamaño de las casas, la década de construcción, las cuotas y las áreas comunes.",
        "Carlos observa primero qué se ha vendido en su comunidad. Si hay pocas ventas, amplía la búsqueda a casas cercanas de tamaño y edad similares, y le explica por qué usa cada una.",
      ],
      factorsTitle: "Qué influye en el precio de una casa en Pembroke Pines",
      factors: [
        { title: "Su comunidad", body: "Las ventas dentro de ella pesan más que la mediana de Pembroke Pines." },
        { title: "Década de construcción", body: "Da pistas sobre el techo, las tuberías, las ventanas y la instalación eléctrica." },
        { title: "Cuota y servicios", body: "El comprador compara lo que paga cada mes con lo que la asociación mantiene y ofrece." },
        { title: "Cuentas de la asociación", body: "Reservas bajas, reparaciones atrasadas o cobros pendientes pueden afectar una oferta." },
      ],
    },
    faqs: [
      {
        q: "¿Cuánto vale mi casa en Pembroke Pines?",
        a: "La referencia más útil son las ventas recientes de su comunidad, en casas de tamaño y edad parecidos. Una casa en Chapel Trail no se compara sin ajustes con otra del este de la ciudad. Carlos reúne esas ventas, revisa el estado de la suya y le entrega un rango de precio con su explicación.",
      },
      {
        q: "¿Qué información de la asociación (HOA) pide el comprador en Pembroke Pines?",
        a: "Suele pedir las reglas, el presupuesto, la cuota mensual, el estado de las reservas y los cobros especiales pendientes. En comunidades como Silver Lakes o Pembroke Falls, esos datos ayudan a entender qué se mantiene y qué se exige a cada dueño. Carlos los revisa antes de publicar la casa y prepara con usted las respuestas.",
      },
      {
        q: "¿Cuánto tarda en venderse una casa en Pembroke Pines?",
        a: "No hay un plazo fijo: influyen la comunidad, el estado, el precio pedido y las casas que compiten en ese momento. Las cifras oficiales de esta página muestran el comportamiento de la ciudad, no el futuro de su venta. Carlos le dará una estimación individual y le dirá en qué se basa, sin garantizar fechas.",
      },
      {
        q: "¿Cuánto dinero me queda después de vender mi casa en Pembroke Pines?",
        a: "Al precio de venta se le restan la hipoteca, los gastos de cierre, la parte de los impuestos a la propiedad que le corresponda, la compensación acordada y los saldos con la asociación, si los hay. Carlos hace ese cálculo estimado antes de listar y lo actualiza cuando llega una oferta. Para saber si debe impuestos por la ganancia, consulte a un contador.",
      },
      {
        q: "¿Cómo funciona la revisión privada para propietarios de Pembroke Pines?",
        a: "Usted envía la dirección y Carlos prepara la comparación con su comunidad. Luego hablan sobre las casas que compiten con la suya, los costos y su fecha de mudanza. No tiene costo y la información se trata con reserva. Si decide no vender, no queda ningún contrato ni obligación de por medio.",
      },
    ],
    guides: [
      { href: GASTOS, title: "Costos de cierre en Broward y Miami-Dade, explicados" },
      { href: VALORACION, title: "Cómo valorar una casa en Broward" },
      { href: GUIA, title: "Pasos para preparar una venta en el sur de Florida" },
    ],
    officeId: "pembroke-pines",
  },
  {
    slug: "es/vender-aventura",
    lang: "es",
    sourcePage: "es-vender-aventura",
    city: "Aventura",
    condo: true,
    seo: {
      title: "Vender su Condominio en Aventura, FL",
      description: "Compare su condominio en Aventura con las ventas de su edificio, por piso, línea y vista. Carlos Uzcategui le ayuda con el precio y los documentos.",
      ogTitle: "Vender su Condominio en Aventura, FL | Carlos Uzcategui",
      ogDescription: "Precio por edificio, piso y vista, y ayuda con los documentos de la asociación para vender en Aventura. Revisión gratuita y confidencial.",
    },
    alternate: { en: "sell-aventura", es: "es/vender-aventura" },
    trail: [
      { name: "Vender", path: "/es/vender" },
      { name: "Vender en Aventura", path: "/es/vender-aventura" },
    ],
    service: { name: "Representación de vendedores y listado MLS - Aventura, FL" },
    hero: {
      title: "Venda su condominio en Aventura.",
      second: "Edificio, piso y vista forman el precio.",
      summary: "Carlos compara su unidad con lo vendido en el mismo edificio y después con las torres vecinas. También le ayuda a reunir los documentos de la asociación que piden los compradores y sus bancos.",
    },
    local: {
      title: "Su competencia puede usar el mismo ascensor.",
      paragraphs: [
        "Aventura es sobre todo una ciudad de condominios, con torres junto al Intracoastal y otras alrededor del campo de golf y del centro comercial. Si hay varias unidades a la venta en su edificio, un comprador puede recorrerlas todas en una tarde.",
        "Su precio debe tener sentido al lado de esas unidades. Carlos analiza la línea, el piso, la vista y el estado de cada una. Después revisa la cuota mensual y las finanzas del edificio, porque el comprador también tiene en cuenta esos costos.",
      ],
      factorsTitle: "Qué influye en el precio de un condominio en Aventura",
      factors: [
        { title: "Vista y distribución", body: "Agua, golf o ciudad: la vista y el plano distinguen unidades con los mismos pies cuadrados." },
        { title: "Cuota de la asociación", body: "El comprador la agrega a su gasto de vivienda y pregunta qué cubre." },
        { title: "Reservas e inspecciones", body: "Junto con las cuotas especiales, pueden influir en el préstamo y en las ofertas." },
        { title: "Interior de la unidad", body: "Cocina, baños, pisos y ventanas de impacto se comparan con los de otras unidades en venta." },
      ],
    },
    faqs: [
      {
        q: "¿Cuánto vale mi condominio en Aventura?",
        a: "Vale lo que respaldan las ventas de unidades comparables, empezando por las de su propio edificio. El piso, la línea, la vista, la edad de la torre y las áreas comunes explican buena parte de la diferencia. Carlos prepara la comparación sin costo y le muestra también las unidades que hoy competirían con la suya.",
      },
      {
        q: "¿Qué documentos del condominio debo reunir para vender en Aventura?",
        a: "Reúna la declaración y los estatutos del condominio, las reglas, los estados financieros y el presupuesto anual, el estudio de reservas, el resumen de la inspección estructural si corresponde, la hoja de preguntas frecuentes de la asociación y los avisos de cuotas especiales. El banco del comprador suele enviar además un cuestionario sobre el edificio. Pedirlo todo con tiempo permite detectar dudas antes de negociar. Carlos le ayuda a reunirlos; confirme con un abogado la lista que exige la ley.",
      },
      {
        q: "¿Puedo vender si mi edificio en Aventura tiene una cuota especial?",
        a: "Puede salir al mercado, aunque la cuota especial puede influir en las ofertas y en el financiamiento del comprador. Conviene saber desde el principio el monto, el saldo, el motivo y si se negociará quién la paga. Carlos incorpora esos datos al precio y a la presentación. Su abogado le orienta sobre lo que corresponde declarar y firmar.",
      },
      {
        q: "¿Cómo vendo mi apartamento en Aventura si vivo fuera de Estados Unidos?",
        a: "Puede hacerlo con una persona que coordine aquí el acceso, las fotos, las visitas y los pedidos a la administración. Carlos cumple ese papel y le mantiene al tanto por teléfono o WhatsApp. La retención FIRPTA, los poderes y la firma desde el exterior deben revisarse con un asesor fiscal y un abogado antes de listar.",
      },
      {
        q: "¿Qué incluye la revisión sin costo de mi unidad en Aventura?",
        a: "Incluye las ventas recientes del edificio, un rango de precio probable y un repaso de los documentos de la asociación. Es una charla confidencial en la que usted puede plantear sus dudas y sus plazos. Recibir el análisis no significa poner el condominio en venta. Puede solicitarlo aquí o por WhatsApp.",
      },
    ],
    guides: [
      { href: GASTOS, title: "FIRPTA y gastos de cierre al vender un condominio" },
      { href: VALORACION, title: "Estimado en línea y análisis comparativo: en qué se diferencian" },
    ],
    officeId: "aventura",
  },
  {
    slug: "es/vender-fort-lauderdale",
    lang: "es",
    sourcePage: "es-vender-fort-lauderdale",
    city: "Fort Lauderdale",
    seo: {
      title: "Vender su Casa en Fort Lauderdale, FL | Agente Inmobiliario",
      description: "Con o sin frente al agua, su casa en Fort Lauderdale necesita comparables propios. Reciba un rango de precio, costos estimados y un plan de venta.",
      ogTitle: "Vender su Casa en Fort Lauderdale, FL | Carlos Uzcategui",
      ogDescription: "Precio para casas con o sin acceso al agua en Fort Lauderdale, costos estimados y plan de venta. Revisión privada con Carlos Uzcategui.",
    },
    alternate: { en: "sell-fort-lauderdale", es: "es/vender-fort-lauderdale" },
    trail: [
      { name: "Vender", path: "/es/vender" },
      { name: "Vender en Fort Lauderdale", path: "/es/vender-fort-lauderdale" },
    ],
    service: { name: "Representación de vendedores y listado MLS - Fort Lauderdale, FL" },
    hero: {
      title: "Venda su casa en Fort Lauderdale.",
      second: "Junto al agua, cada detalle cuenta.",
      summary: "Muelle, muro de contención, altura de los puentes: quien busca una casa frente al agua pregunta por todo eso. Carlos reúne los datos y compara su propiedad con ventas que tienen el mismo acceso, o con casas sin agua si ese es su caso.",
    },
    local: {
      title: "Un puente fijo puede cambiar el precio de una casa.",
      paragraphs: [
        "Por Fort Lauderdale pasan canales, el New River y el Intracoastal. Un canal con puentes fijos sirve para embarcaciones pequeñas; una ruta abierta al océano admite otras mayores. El precio suele reflejar esa diferencia, aunque las casas se parezcan.",
        "Muchas propiedades de la ciudad no dan al agua y requieren sus propias comparaciones. Carlos separa ambos grupos y después estudia el vecindario, el terreno, la edad de la construcción y la exposición a inundaciones.",
      ],
      factorsTitle: "Qué influye en el precio de una casa en Fort Lauderdale",
      factors: [
        { title: "Acceso al agua", body: "El ancho, la profundidad, los puentes y la salida al océano determinan qué embarcaciones pueden pasar." },
        { title: "Muelle y muro de contención (seawall)", body: "Se revisan edad, estado y permisos, porque repararlos puede ser costoso." },
        { title: "Inundación y viento", body: "La elevación, la zona de inundación, el techo y las ventanas de impacto inciden en el costo del seguro." },
        { title: "Vecindario y edificio", body: "Las Olas, Rio Vista y Victoria Park necesitan cada uno sus propias ventas. Un condominio requiere además los documentos del edificio." },
      ],
    },
    faqs: [
      {
        q: "¿Cuánto vale mi casa en Fort Lauderdale si está frente a un canal?",
        a: "Depende en gran parte de la navegación que permite ese canal: ancho, profundidad, puentes y salida al océano. Después cuentan el muelle, el muro, el terreno y la casa. Carlos busca ventas con un acceso similar, en lugar de mezclar todas las casas frente al agua, y le explica a qué rango de precio apuntan.",
      },
      {
        q: "¿Necesito los permisos del muelle para vender en Fort Lauderdale?",
        a: "Conviene tenerlos localizados, porque el comprador, su inspector o su aseguradora pueden pedirlos. También ayudan los recibos de reparación del muro y cualquier informe reciente. Si falta un permiso, consulte con la ciudad o con un contratista con licencia qué opciones hay. Carlos describe en el listado solo lo que se pueda respaldar.",
      },
      {
        q: "¿Qué costos debo prever al vender una casa en Fort Lauderdale?",
        a: "Prevea los gastos de título y cierre, el impuesto documental, la compensación inmobiliaria pactada y las reparaciones que acepte negociar. En una casa con muelle, una inspección puede abrir una conversación sobre arreglos. Carlos le muestra cuánto recibiría, de forma estimada, con distintos precios de venta. Los asuntos fiscales se consultan con un contador.",
      },
      {
        q: "¿Puedo vender mi casa de Fort Lauderdale sin viajar a Florida?",
        a: "Con frecuencia es posible, siempre que se organicen con tiempo el acceso, la preparación y la firma. Carlos coordina las visitas y a los proveedores que usted autorice, y le envía novedades en español o inglés. Un abogado y la compañía de títulos le confirman cómo firmar desde donde vive y qué documentos hacen falta.",
      },
      {
        q: "¿Qué obtengo al pedir una revisión privada en Fort Lauderdale?",
        a: "Obtiene ventas comparables, un repaso de las casas con las que competiría, los costos estimados y una propuesta de venta para su casa, tenga o no acceso al agua. La conversación es reservada y no se cobra. Usted conserva la decisión de listar, esperar o cambiar de plan. Escriba a Carlos cuando le convenga.",
      },
    ],
    guides: [
      { href: GUIA, title: "Vender en el sur de Florida: precio, documentos y difusión" },
      { href: GASTOS, title: "Gastos de cierre para el vendedor en Broward" },
    ],
    officeId: "fort-lauderdale",
  },
];

export function getEsCityPage(slug: string): CitySellerContent | undefined {
  return ES_CITY_PAGES.find((page) => page.slug === slug);
}
