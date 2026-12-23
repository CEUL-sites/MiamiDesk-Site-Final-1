import { CitySellerPage, type CitySellerContent } from "../../components/CitySellerPage";
import { getCityMarketStats, segmentPeriod } from "../../data/cityMarketStats";

const weston = getCityMarketStats("Weston")!;
const westonSingleFamily = weston.stats.singleFamily!;
const TRIMESTRES: Record<string, string> = { Q1: "primer", Q2: "segundo", Q3: "tercer", Q4: "cuarto" };
// "Q3 2026" reads as "tercer trimestre de 2026".
const westonPeriod = segmentPeriod(weston.stats.county, "singleFamily").replace(/^(Q[1-4]) /, (_, quarter: string) => `${TRIMESTRES[quarter]} trimestre de `);
const westonMedian = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(westonSingleFamily.medianSalePrice);

const PAGE: CitySellerContent = {
  slug: "es/vender-weston",
  lang: "es",
  sourcePage: "es-vender-weston",
  city: "Weston",
  seo: {
    title: "Vender su Casa en Weston, FL | Carlos Uzcategui",
    description: "Representación de vendedores en Weston, FL con Carlos Uzcategui en United Realty Group. Estrategia MLS, precios por comunidad y revisión gratuita.",
    ogTitle: "Vender su Casa en Weston, FL | Carlos Uzcategui",
    ogDescription: "Representación de vendedores en Weston, FL con Carlos Uzcategui en United Realty Group. Estrategia MLS, ocupación posterior al cierre y revisión gratuita.",
    twitterDescription: "Estrategia profesional en el MLS, valoración por comunidad en Weston y transición estructurada para vendedores con Carlos Uzcategui, FL SL705771.",
    image: "/images/reports/weston-2026-11-og.jpg",
    imageSize: { width: 1200, height: 630 },
  },
  alternate: { en: "sell-weston", es: "es/vender-weston" },
  trail: [
    { name: "Vender", path: "/es/vender" },
    { name: "Vender en Weston", path: "/es/vender-weston" },
  ],
  service: { name: "Representación de vendedores y listado MLS - Weston, FL" },
  hero: {
    title: "Venda su casa en Weston.",
    second: "El precio empieza en su comunidad.",
    summary: "Carlos atiende desde la oficina de United Realty Group en Weston. Estudia las ventas de su comunidad, acuerda el precio con usted y organiza la venta según la fecha en que necesita mudarse.",
  },
  local: {
    title: "En Weston, cada comunidad tiene su propio precio.",
    paragraphs: [
      "Weston se planificó como un conjunto de comunidades, muchas con garita, cada una con su asociación, sus cuotas y sus reglas. Weston Hills, The Ridges, Savanna, Windmill Ranch Estates y Bonaventure no se comparan entre sí con un solo promedio.",
      "Por eso Carlos empieza por las ventas recientes de su comunidad. Después revisa el lote, el estado de la casa y lo que hoy está en venta cerca. Con esa información, usted decide el precio y el momento de salir al mercado.",
    ],
    factorsTitle: "Qué influye en el precio de una casa en Weston",
    factors: [
      { title: "Su comunidad", body: "Una venta reciente en su misma comunidad dice más que el promedio de la ciudad." },
      { title: "El lote", body: "Cuentan la vista al agua, la privacidad y el espacio disponible para una piscina." },
      { title: "Techo y ventanas", body: "El comprador y su aseguradora preguntan por la edad, los permisos y la protección contra huracanes." },
      {
        title: "Documentos de la asociación",
        body: "Cuotas, reglas, cargos pendientes y proceso de aprobación deben estar listos antes de la primera oferta.",
      },
    ],
  },
  faqs: [
    {
      q: "¿Cómo elegir un agente listador en Weston, FL?",
      a: "Pida un análisis de precio de su propia comunidad, un plan de preparación y fotografía, contacto con agentes de compradores y apoyo en la negociación hasta el cierre. Carlos Uzcategui, agente asociado con licencia de Florida, representa a vendedores en Weston desde la oficina de United Realty Group en SW 41st St. Puede empezar con una revisión privada, sin compromiso de listar.",
    },
    {
      q: "¿Cuál es el precio mediano actual de venta en Weston, FL?",
      a: `El precio mediano de cierre de las casas unifamiliares en Weston fue de ${westonMedian} en el ${westonPeriod}, según el informe de MIAMI REALTORS® con datos del MLS recopilados por Florida Realtors®. Esa cifra de la ciudad no es una valoración de su casa. Para eso revisamos ventas comparables, propiedades en competencia, el lote y las mejoras.`,
    },
    {
      q: "¿Cómo puedo vender en Weston y quedarme temporalmente tras el cierre?",
      a: "Se puede negociar con el comprador un acuerdo escrito para que usted permanezca en la casa por un plazo definido después del cierre. El comprador y, si hay préstamo, su banco deben aceptarlo. Su abogado revisa el acuerdo, y su asesor fiscal le indica si puede trasladar el beneficio Save Our Homes a su próxima vivienda.",
    },
    {
      q: "¿Puedo vender mi casa en Weston si resido fuera de Florida?",
      a: "Sí. Carlos coordina la preparación, el acceso autorizado a la propiedad, la comunicación en español o inglés y el seguimiento de los documentos hasta el cierre. Su abogado y su asesor fiscal atienden los requisitos legales y fiscales de su situación.",
    },
    {
      q: "¿Qué incluye la revisión privada de estrategia en Weston?",
      a: "Usted recibe un análisis de ventas en su comunidad, una comparación con las casas que hoy están en venta, un estimado de gastos y de lo que recibiría al cierre, y un plan para presentar la propiedad en el MLS. La consulta es confidencial y gratuita, sin obligación de firmar un contrato.",
    },
  ],
};

export default function EsVenderWestonPage() {
  return <CitySellerPage content={PAGE} />;
}
