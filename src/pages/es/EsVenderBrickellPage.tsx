import { CitySellerPage, type CitySellerContent } from "../../components/CitySellerPage";

const PAGE: CitySellerContent = {
  slug: "es/vender-brickell",
  lang: "es",
  sourcePage: "es-vender-brickell",
  city: "Brickell",
  condo: true,
  listingsZone: "Brickell",
  seo: {
    title: "Vender su Condominio en Brickell | Posicionamiento MLS Miami",
    description: "Agente listador de condominios en Brickell, Miami. Precio por edificio y unidad, MLS y revisión gratuita. Carlos Uzcategui, FL SL705771.",
    ogTitle: "Vender su Condominio en Brickell | Carlos Uzcategui",
    ogDescription: "Representación de vendedores en Brickell, Miami: precio por edificio y unidad, MLS y contacto con agentes de compradores. Revisión gratuita.",
    twitterTitle: "Vender su Condominio en Brickell | Carlos Uzcategui, FL SL705771",
    twitterDescription: "Precio por edificio y unidad, MLS y contacto con agentes de compradores para vender su condominio en Brickell. Revisión gratuita, sin compromiso de listado.",
  },
  alternate: { en: "sell-brickell", es: "es/vender-brickell" },
  trail: [
    { name: "Vender", path: "/es/vender" },
    { name: "Vender en Brickell", path: "/es/vender-brickell" },
  ],
  service: { name: "Representación de vendedores y listado MLS - Brickell, FL" },
  hero: {
    title: "Venda su condominio en Brickell.",
    second: "Destaque en una torre llena de opciones.",
    summary: "Su mayor competencia puede estar dos pisos más arriba. Carlos revisa las unidades en venta en su edificio, reúne los documentos que pedirá el comprador y le ayuda a presentar lo que distingue a la suya.",
  },
  mlsCity: "Miami",
  closedSalesLabel: "la ciudad de Miami, incluido Brickell",
  local: {
    title: "En una torre, el comprador compara puerta por puerta.",
    paragraphs: [
      "Brickell es una zona de torres de condominios, desde edificios recientes hasta otros con décadas de uso. En un mismo edificio puede haber varias unidades en venta con un plano casi igual, y el comprador las ve una tras otra.",
      "Carlos compara piso, línea, vista y estado con las ventas del edificio. También revisa las finanzas de la asociación, las reglas de alquiler y cualquier cuota especial, porque esas respuestas pueden decidir si una oferta llega al cierre.",
    ],
    factorsTitle: "Qué influye en el precio de un condominio en Brickell",
    factors: [
      { title: "Piso, línea y vista", body: "Dos unidades del mismo tamaño pueden valer distinto por la altura, la orientación y lo que se ve." },
      {
        title: "Finanzas del edificio",
        body: "Reservas, seguro, reparaciones previstas y cuotas especiales afectan el precio y el préstamo del comprador.",
      },
      { title: "Reglas de alquiler", body: "El plazo mínimo y el número de alquileres permitidos cambian de un edificio a otro." },
      { title: "Estado de la unidad", body: "Pisos, cocina, baños, luz y orden ayudan a diferenciarla de otras con el mismo plano." },
    ],
  },
  faqs: [
    {
      q: "¿Cómo está el mercado actual de condominios en Brickell, Miami?",
      a: "Brickell tiene torres en el distrito financiero y edificios de precio intermedio. Los precios varían mucho según el edificio, el piso, la vista y las áreas comunes. Las cifras oficiales de esta página cubren toda la ciudad de Miami. Carlos prepara sin costo una comparación de su edificio y su unidad.",
    },
    {
      q: "¿Puede venderse un condominio de Brickell a un inversionista o a alguien que vive fuera de Miami?",
      a: "Sí. La propiedad se ofrece a todos los compradores calificados, vivan donde vivan. Quien compra para alquilar suele preguntar por las reglas del edificio, la cuota mensual y los contratos vigentes. Carlos reúne esos datos y no hace proyecciones de rendimiento: para eso, el comprador consulta a su propio asesor.",
    },
    {
      q: "¿Qué debo saber sobre las restricciones de alquiler a corto plazo en Brickell?",
      a: "Cambian según el edificio. Algunos permiten alquileres cortos, como los de Airbnb o VRBO, y otros los limitan o los prohíben. También pueden aplicar normas de la ciudad. Nuestro equipo revisa los documentos de su edificio para describir la unidad con exactitud. Un abogado puede aclarar cualquier duda legal.",
    },
    {
      q: "¿Qué consideraciones de FIRPTA aplican para vendedores extranjeros en Brickell?",
      a: "FIRPTA es una ley federal de impuestos. Cuando el vendedor es extranjero, por lo general el comprador debe retener un porcentaje del precio de venta y enviarlo al IRS. Hay excepciones y trámites que conviene revisar antes de listar. Carlos no es asesor fiscal ni legal: su abogado o asesor fiscal le indica qué aplica en su caso.",
    },
    {
      q: "¿Qué es la revisión de estrategia para vendedores?",
      a: "Es una conversación gratuita y privada sobre su propiedad. Usted ve ventas comparables, las propiedades con las que competiría, un estimado de sus costos y un plan de venta. No hay compromiso de listar. Use el formulario de esta página o escriba a Carlos por WhatsApp.",
    },
  ],
};

export default function EsVenderBrickellPage() {
  return <CitySellerPage content={PAGE} />;
}
