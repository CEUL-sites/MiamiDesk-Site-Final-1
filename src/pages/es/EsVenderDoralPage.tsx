import { CitySellerPage, type CitySellerContent } from "../../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "es/vender-doral",
  lang: "es",
  sourcePage: "es-vender-doral",
  city: "Doral",
  seo: {
    title: "Vender su Casa en Doral, FL",
    description: "Agente listador en Doral, FL: precio por comunidad, MLS y contacto con agentes de compradores. Revisión gratuita. Carlos Uzcategui, FL SL705771.",
    ogTitle: "Vender su Casa en Doral, FL | Carlos Uzcategui",
    ogDescription: "Representación de vendedores en Doral, FL: precio por comunidad, presentación en el MLS y contacto con agentes de compradores. Revisión gratuita.",
    twitterTitle: "Vender su Casa en Doral, FL | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Precio por comunidad, MLS y contacto con agentes de compradores para vendedores en Doral, FL. Revisión gratuita, sin compromiso de listado.",
  },
  alternate: { en: "sell-doral", es: "es/vender-doral" },
  trail: [
    { name: "Vender", path: "/es/vender" },
    { name: "Vender en Doral", path: "/es/vender-doral" },
  ],
  service: { name: "Representación de vendedores y listado MLS - Doral, FL" },
  hero: {
    title: "Venda su casa en Doral.",
    second: "Con un precio que compita con lo nuevo.",
    summary: "Quien visita su casa quizá vio una recién construida esa misma mañana. Carlos compara ambas opciones con usted, define qué conviene mostrar o reparar y fija un precio que se pueda explicar.",
  },
  local: {
    title: "Una casa usada necesita razones claras para su precio.",
    paragraphs: [
      "Doral tiene casas, townhomes y condominios en comunidades planificadas, muchas de construcción reciente. Su propiedad compite con otras de la misma comunidad y también con unidades nuevas que ofrece un constructor.",
      "Una casa ya habitada puede tener ventajas que se deben mostrar: mejoras hechas, un lote definido y una entrega sin esperar la obra. Carlos pone esos puntos junto a las ventas cerradas y a las cuotas de la asociación para que el comprador entienda qué recibe.",
    ],
    factorsTitle: "Qué influye en el precio de una casa en Doral",
    factors: [
      { title: "Obra nueva cercana", body: "El comprador compara acabados, plazos de entrega y condiciones del constructor con los de su casa." },
      { title: "Cuotas mensuales", body: "La cuota de la asociación (HOA) y otros cargos anuales cambian el costo real de la compra." },
      { title: "Estado y mejoras", body: "Cocina, baños, pisos y aire acondicionado muestran cómo se ha cuidado la propiedad." },
      { title: "Ubicación en la comunidad", body: "Importan el lote, la vista, el estacionamiento y la distancia a las vías de mucho tráfico." },
    ],
  },
  faqs: [
    {
      q: "¿Cómo está el mercado de vivienda en Doral, FL actualmente?",
      a: "Doral reúne casas unifamiliares, townhomes y condominios, muchos en comunidades planificadas y de construcción reciente. Los precios varían según la comunidad, el tamaño del lote, el año de construcción y la cercanía a las vías principales. Carlos prepara un análisis de precio de su comunidad en cada revisión.",
    },
    {
      q: "¿Cuánto tiempo toma vender una casa en Doral?",
      a: "Depende del precio, el estado de la casa, la comunidad y las propiedades en competencia. Tener completos los documentos de la asociación (HOA) ayuda a evitar demoras. Carlos le da un estimado para su propiedad, que no es una garantía de resultado.",
    },
    {
      q: "¿Trabajan con vendedores y agentes de compradores en inglés y en español?",
      a: "Sí. Carlos y nuestro equipo trabajan en español y en inglés, con propietarios locales y con quienes viven fuera de Florida. Cada propiedad que Carlos representa en Doral se ofrece a todos los compradores calificados mediante el Miami MLS y los portales que reciben los listados del MLS, conforme a la ley de vivienda justa.",
    },
    {
      q: "¿Qué comparan los compradores entre las comunidades de Doral?",
      a: "Comparan el año de construcción, el control de acceso, las áreas comunes, la cuota mensual y la administración de la asociación (HOA). También revisan sus finanzas y sus reglas. Carlos estudia esos puntos en su comunidad antes de recomendar un precio.",
    },
    {
      q: "¿Qué es la revisión de estrategia para vendedores?",
      a: "Es una conversación gratuita y privada sobre su propiedad. Usted ve ventas comparables, las propiedades con las que competiría, un estimado de sus costos y un plan de venta. No hay compromiso de listar. Use el formulario de esta página o escriba a Carlos por WhatsApp.",
    },
  ],
};

export default function EsVenderDoralPage() {
  return <CitySellerPage content={PAGE} />;
}
