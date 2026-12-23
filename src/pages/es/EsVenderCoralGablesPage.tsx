import { CitySellerPage, type CitySellerContent } from "../../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "es/vender-coral-gables",
  lang: "es",
  sourcePage: "es-vender-coral-gables",
  city: "Coral Gables",
  seo: {
    title: "Vender su Casa en Coral Gables, FL",
    description: "Agente listador en Coral Gables, FL. Precio según arquitectura, lote y estado, MLS y revisión de estrategia gratuita. Carlos Uzcategui, FL SL705771.",
    ogTitle: "Vender su Casa en Coral Gables | Carlos Uzcategui",
    ogDescription: "Representación de vendedores en Coral Gables, FL: precio según arquitectura, lote y estado, y presentación en el MLS. Revisión gratuita y confidencial.",
    twitterTitle: "Vender su Casa en Coral Gables | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Precio según arquitectura, lote y estado, y presentación en el MLS para vendedores en Coral Gables, FL. Revisión gratuita, sin compromiso de listado.",
  },
  alternate: { en: "sell-coral-gables", es: "es/vender-coral-gables" },
  trail: [
    { name: "Vender", path: "/es/vender" },
    { name: "Vender en Coral Gables", path: "/es/vender-coral-gables" },
  ],
  service: { name: "Representación de vendedores y listado MLS - Coral Gables, FL" },
  hero: {
    title: "Venda su casa en Coral Gables.",
    second: "Su arquitectura es parte del precio.",
    summary: "Un techo de tejas, un arco original o una ampliación bien hecha pesan en el valor. Carlos documenta esos detalles y busca ventas de casas parecidas en estilo, lote y estado antes de hablar de precio.",
  },
  local: {
    title: "El estilo original vale más cuando se puede documentar.",
    paragraphs: [
      "Coral Gables se planificó en la década de 1920, y su arquitectura de estilo mediterráneo sigue marcando la ciudad. Junto a casas de esa época hay otras posteriores, construcciones nuevas, propiedades frente al agua, townhomes y condominios.",
      "Esa variedad hace difícil usar un promedio. Carlos separa las ventas por tipo de casa, revisa qué se conservó y qué se renovó, y reúne los permisos. La ciudad cuida el aspecto exterior de las propiedades, y el comprador querrá saber qué podrá cambiar.",
    ],
    factorsTitle: "Qué influye en el precio de una casa en Coral Gables",
    factors: [
      { title: "Arquitectura y época", body: "Los detalles originales bien conservados se comparan con casas del mismo estilo y período." },
      { title: "Calidad de la renovación", body: "Una ampliación con permisos y materiales acordes se explica mejor que una sin documentos." },
      { title: "Lote y árboles", body: "Cuentan el tamaño, la sombra, la privacidad y el espacio que queda para construir." },
      { title: "Agua y riesgo de inundación", body: "Un canal, un muelle o la elevación del terreno influyen en el valor y en el seguro." },
    ],
  },
  faqs: [
    {
      q: "¿En qué rango de precios se venden normalmente las casas en Coral Gables?",
      a: "El rango es amplio: hay casas tradicionales, renovaciones completas de estilo mediterráneo y propiedades frente al agua. Los condominios y townhomes forman un grupo aparte. El precio depende de la calle, el lote y el estado. Las cifras oficiales de la ciudad están en esta página, y Carlos prepara sin costo una comparación de su propiedad.",
    },
    {
      q: "¿Cuánto tiempo toma vender en Coral Gables?",
      a: "Varía según el precio, el estado de la casa, el tipo de propiedad y la competencia del momento. Un precio inicial por encima de lo que muestran las ventas comparables puede alargar el proceso y llevar a rebajas. Carlos le da un estimado para su casa, que no es una garantía.",
    },
    {
      q: "¿Cómo se presenta una casa de Coral Gables a los compradores?",
      a: "Con fotografías fieles, un plano claro y una descripción que explique la arquitectura, las mejoras y el lote. La propiedad entra en el Miami MLS y, si cumple los requisitos, en portales de Estados Unidos y otros países. Carlos también la comparte con su red de agentes. Se ofrece a todos los compradores calificados.",
    },
    {
      q: "¿Se puede caminar en Coral Gables y qué tan cerca está de Brickell?",
      a: "Depende de la zona. Alrededor de Miracle Mile, su centro comercial, se llega a pie a tiendas y restaurantes. En las zonas residenciales suele hacer falta el auto. La ciudad colinda con Coconut Grove y está a poca distancia de Brickell. Carlos describe la ubicación exacta de su casa en el listado.",
    },
    {
      q: "¿Qué incluye la revisión gratuita de estrategia para vendedores?",
      a: "Una conversación confidencial con un análisis de precio basado en datos del MLS de Miami and South Florida REALTORS®, las propiedades con las que competiría, un estimado de costos y un plan para presentar su casa. No hay compromiso de listar. Use el formulario de esta página o escriba a Carlos por WhatsApp.",
    },
  ],
};

export default function EsVenderCoralGablesPage() {
  return <CitySellerPage content={PAGE} />;
}
