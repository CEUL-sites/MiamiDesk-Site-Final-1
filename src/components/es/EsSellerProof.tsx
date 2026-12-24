import { JsonLd } from "../SEO/JsonLd";
import { FaqAccordion, type FaqItem } from "../FaqAccordion";
import { REVIEWS } from "../../data/reviews";
import "../city-seller.css";

/** Every client testimonial written in Spanish, word for word from reviews.ts. */
export function EsSellerReviews() {
  const reviews = REVIEWS.filter((review) => review.language === "es");
  return (
    <section className="cr" aria-labelledby="es-reviews-title">
      <h2 id="es-reviews-title" className="sv-title mx-auto max-w-[1536px]">Lo que dicen sus clientes</h2>
      <div className="mx-auto mt-8 grid max-w-[1536px] gap-10 md:grid-cols-3">
        {reviews.map((review) => (
          <figure key={review.name}>
            <blockquote className="es-quote">“{review.text}”</blockquote>
            <figcaption><strong>{review.name}</strong>Testimonio firmado de un cliente.</figcaption>
          </figure>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-[1536px] text-base">
        Cada venta es distinta. <a className="sv-link" href="/reviews">Ver todas las reseñas (en inglés)</a>
      </p>
    </section>
  );
}

/** The visible answers and the FAQPage data share this list. Same questions as SELLER_FAQS on /sell. */
export const ES_SELLER_FAQS: readonly FaqItem[] = [
  {
    q: "¿Cómo elijo un agente para vender mi casa en el sur de Florida?",
    a: "Compare cómo cada agente fija el precio, prepara la casa, coordina con los agentes de los compradores, le informa después de cada visita y negocia el contrato. Carlos Uzcategui representa a vendedores a través de United Realty Group. Puede solicitar una revisión privada para hablar de su propiedad, sus plazos y sus prioridades antes de comprometerse a listar.",
  },
  {
    q: "¿Cómo se promociona mi casa?",
    a: "Carlos revisa las ventas recientes y las casas con las que competirá la suya, acuerda con usted la preparación, las fotos y el video, y presenta la propiedad en el MLS si cumple los requisitos. Después contacta a agentes cuyos compradores tienen búsquedas guardadas que coinciden y le comparte los comentarios de cada visita. El alcance depende de la propiedad, las normas del MLS y los portales participantes. No se garantizan consultas ni una venta.",
  },
  {
    q: "¿Puedo vender mi casa en Florida si vivo en otro país?",
    a: "Sí. Carlos coordina en español la preparación, las visitas, la negociación y los pasos del cierre a través de United Realty Group. Antes de empezar se acuerdan el acceso a la propiedad, los contactos locales, los documentos y el horario para hablar. Su abogado y su asesor fiscal responden las preguntas legales y de impuestos, incluidas las que se aplican a propietarios no residentes.",
  },
  {
    q: "¿Cuánto tarda en venderse una casa?",
    a: "Depende de la zona, el tipo de propiedad, su estado, el precio, la competencia y las condiciones del comprador. Carlos revisa las ventas comparables y la competencia actual para preparar un plan para su casa. Una estimación no garantiza la venta ni la fecha de cierre.",
  },
  {
    q: "¿Puedo coordinar la venta con mi próxima compra o mudanza?",
    a: "Carlos revisa con usted la fecha de cierre que prefiere, sus planes para la próxima casa y lo que podría quedarle de la venta. Cuando conviene, se puede negociar con el comprador que usted permanezca en la casa un tiempo después del cierre. Todo acuerdo requiere la aceptación del comprador y condiciones por escrito.",
  },
  {
    q: "¿Qué sucede después de solicitar la revisión?",
    a: "Carlos revisa la dirección y los datos que usted envía y le contacta para acordar la conversación. En ella verán ventas comparables, precio, preparación y una estimación de lo que podría quedarle. La revisión no tiene costo ni compromiso de listar.",
  },
];

export function EsSellerFaq() {
  return (
    <section id="faq" className="sv-faq" aria-labelledby="es-seller-faq-title">
      <JsonLd
        id="es-seller-faq"
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: ES_SELLER_FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }}
      />
      <div className="sv-cols">
        <h2 id="es-seller-faq-title" className="sv-title">Preguntas de quienes venden</h2>
        <FaqAccordion faqs={ES_SELLER_FAQS} tone="light" />
      </div>
    </section>
  );
}
