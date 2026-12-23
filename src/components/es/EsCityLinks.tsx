import { Link } from "react-router-dom";
import "../service-pages.css";

const SPANISH_MARKETS = [
  { label: "Weston", to: "/es/vender-weston", note: "Casas y comunidades cerradas" },
  { label: "Coral Gables", to: "/es/vender-coral-gables", note: "Casas de estilo mediterráneo" },
  { label: "Brickell", to: "/es/vender-brickell", note: "Condominios en torre" },
  { label: "Doral", to: "/es/vender-doral", note: "Comunidades planificadas y townhomes" },
] as const;

export function EsCityLinks() {
  return (
    <section id="mercados-espanol" aria-labelledby="mercados-espanol-heading" className="sv-cities">
      <h2 id="mercados-espanol-heading">Vender en su ciudad</h2>
      <ul>
        {SPANISH_MARKETS.map((market) => (
          <li key={market.to}>
            <Link to={market.to}>Vender en {market.label}</Link>
            <span>{market.note}</span>
          </li>
        ))}
      </ul>
      <p>
        <Link to="/es/vender">Representación de vendedores</Link>
        <Link to="/es/comprar">Asesoría para compradores</Link>
        <Link to="/es/agentes">Referidos para agentes</Link>
      </p>
    </section>
  );
}
