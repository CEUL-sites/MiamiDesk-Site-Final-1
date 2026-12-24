import { Link } from "react-router-dom";
import "../service-pages.css";

const SPANISH_MARKETS = [
  { label: "Weston", to: "/es/vender-weston", note: "Casas y comunidades cerradas" },
  { label: "Coral Gables", to: "/es/vender-coral-gables", note: "Casas de estilo mediterráneo" },
  { label: "Brickell", to: "/es/vender-brickell", note: "Condominios en torre" },
  { label: "Doral", to: "/es/vender-doral", note: "Comunidades planificadas y townhomes" },
  { label: "Miami", to: "/es/vender-miami", note: "Casas y condominios, barrio por barrio" },
  { label: "Hialeah", to: "/es/vender-hialeah", note: "Casas y dúplex, con revisión de permisos" },
  { label: "Kendall", to: "/es/vender-kendall", note: "Casas y townhomes por subdivisión" },
  { label: "Pembroke Pines", to: "/es/vender-pembroke-pines", note: "Comunidades al este y al oeste" },
  { label: "Aventura", to: "/es/vender-aventura", note: "Condominios en torre" },
  { label: "Fort Lauderdale", to: "/es/vender-fort-lauderdale", note: "Casas con y sin acceso al agua" },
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
