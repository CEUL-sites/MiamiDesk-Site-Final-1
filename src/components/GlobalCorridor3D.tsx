import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type CorridorNodeId = "madrid" | "costa" | "miami";

interface CorridorNode {
  id: CorridorNodeId;
  lat: number;
  lon: number;
  labelEn: string;
  labelEs: string;
  roleEn: string;
  roleEs: string;
  summaryEn: string;
  summaryEs: string;
  image: string;
  imageAltEn: string;
  imageAltEs: string;
}

const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: "madrid",
    lat: 40.4168,
    lon: -3.7038,
    labelEn: "Madrid · Salamanca & Chamberí",
    labelEs: "Madrid · Salamanca y Chamberí",
    roleEn: "Originating mandate & local agency",
    roleEs: "Mandato de origen y agencia local",
    summaryEn:
      "Prime residential inventory and new developments where the local agency retains full client authority, showings, and notary closing.",
    summaryEs:
      "Inventario residencial prime y obra nueva donde la agencia local conserva toda la autoridad del mandato, visitas y cierre ante notario.",
    image: "/images/global-desk-hero-madrid-v2.webp",
    imageAltEn: "Sunlit Madrid terrace overlooking historic Gran Vía architecture",
    imageAltEs: "Terraza soleada en Madrid con vistas a la arquitectura histórica de Gran Vía",
  },
  {
    id: "costa",
    lat: 36.5101,
    lon: -4.8824,
    labelEn: "Costa del Sol · Marbella",
    labelEs: "Costa del Sol · Marbella",
    roleEn: "Prime coastal estates & new builds",
    roleEs: "Villas costeras prime y promociones",
    summaryEn:
      "Selected Mediterranean villas and branded residences positioned for U.S. and Latin American buyer agents evaluating European holdings.",
    summaryEs:
      "Villas mediterráneas seleccionadas y residencias posicionadas ante agentes compradores de EE. UU. y Latinoamérica.",
    image: "/images/gilmar/be-grand-shared-rooftop-sea.webp",
    imageAltEn: "Sunlit Mediterranean coastal terrace on Spain's Costa del Sol",
    imageAltEs: "Terraza mediterránea soleada en la Costa del Sol",
  },
  {
    id: "miami",
    lat: 25.7617,
    lon: -80.1918,
    labelEn: "Miami · South Florida MLS",
    labelEs: "Miami · MLS del Sur de Florida",
    roleEn: "U.S. activation & broker cooperation",
    roleEs: "Activación en EE. UU. y cooperación broker",
    summaryEn:
      "Carlos Uzcategui (FL SL705771, United Realty Group) activates eligible properties for Greater Miami's 93,000-member association ecosystem.",
    summaryEs:
      "Carlos Uzcategui (FL SL705771, United Realty Group) activa propiedades elegibles ante la asociación de 93,000 miembros de Greater Miami.",
    image: "/images/sellers-architecture.webp",
    imageAltEn: "Sunlit South Florida waterfront residence overlooking Biscayne Bay",
    imageAltEs: "Residencia soleada frente al agua en el sur de Florida con vistas a la bahía",
  },
];

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function createArcPoints(from: THREE.Vector3, to: THREE.Vector3, lift: number, segments = 64) {
  const mid = from.clone().add(to).multiplyScalar(0.5).normalize().multiplyScalar(from.length() + lift);
  const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
  return { curve, points: curve.getPoints(segments) };
}

function TransatlanticGlobe({ activeId }: { activeId: CorridorNodeId }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const pulseRef2 = useRef<THREE.Mesh>(null);

  const radius = 1.65;
  const positions = useMemo(() => {
    const map: Record<CorridorNodeId, THREE.Vector3> = {
      madrid: latLonToVec3(40.4168, -3.7038, radius),
      costa: latLonToVec3(36.5101, -4.8824, radius),
      miami: latLonToVec3(25.7617, -80.1918, radius),
    };
    return map;
  }, []);

  const madridMiamiArc = useMemo(() => createArcPoints(positions.madrid, positions.miami, 0.56), [positions]);
  const costaMiamiArc = useMemo(() => createArcPoints(positions.costa, positions.miami, 0.44), [positions]);

  const madridTubeGeo = useMemo(
    () => new THREE.TubeGeometry(madridMiamiArc.curve, 64, 0.013, 8, false),
    [madridMiamiArc],
  );
  const costaTubeGeo = useMemo(
    () => new THREE.TubeGeometry(costaMiamiArc.curve, 64, 0.009, 8, false),
    [costaMiamiArc],
  );

  // Target Y-rotation to bring the active hub gently forward
  const targetRotY = activeId === "miami" ? 1.12 : activeId === "costa" ? 0.52 : 0.42;
  const targetRotX = activeId === "miami" ? 0.28 : 0.44;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 3.2);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 3.2);
    }
    const t1 = (state.clock.elapsedTime * 0.22) % 1;
    const t2 = (state.clock.elapsedTime * 0.22 + 0.5) % 1;
    if (pulseRef.current) {
      pulseRef.current.position.copy(madridMiamiArc.curve.getPoint(t1));
    }
    if (pulseRef2.current) {
      pulseRef2.current.position.copy(costaMiamiArc.curve.getPoint(t2));
    }
  });

  return (
    <group ref={groupRef} rotation={[0.38, 0.72, 0]}>
      {/* Warm limestone core sphere */}
      <mesh>
        <sphereGeometry args={[radius - 0.015, 48, 48]} />
        <meshStandardMaterial color="#F1EDE4" roughness={0.85} metalness={0.04} />
      </mesh>

      {/* Architectural bronze meridian wireframe */}
      <mesh>
        <sphereGeometry args={[radius, 24, 18]} />
        <meshBasicMaterial color="#CFC6B4" wireframe transparent opacity={0.42} />
      </mesh>

      {/* Equatorial ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius + 0.005, 0.004, 8, 96]} />
        <meshBasicMaterial color="#B5925B" transparent opacity={0.45} />
      </mesh>

      {/* Transatlantic corridor arcs */}
      <mesh geometry={madridTubeGeo}>
        <meshStandardMaterial color="#8C6A36" roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh geometry={costaTubeGeo}>
        <meshStandardMaterial color="#B5925B" roughness={0.4} metalness={0.25} transparent opacity={0.8} />
      </mesh>

      {/* Animated corridor light pulses */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.036, 16, 16]} />
        <meshBasicMaterial color="#121B28" />
      </mesh>
      <mesh ref={pulseRef2}>
        <sphereGeometry args={[0.028, 16, 16]} />
        <meshBasicMaterial color="#8C6A36" />
      </mesh>

      {/* Hub markers */}
      {(["madrid", "costa", "miami"] as CorridorNodeId[]).map((id) => {
        const isActive = id === activeId;
        return (
          <mesh key={id} position={positions[id]}>
            <sphereGeometry args={[isActive ? 0.068 : 0.046, 20, 20]} />
            <meshStandardMaterial
              color={isActive ? "#121B28" : "#8C6A36"}
              roughness={0.3}
              metalness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function StaticCorridorSvg({ activeId }: { activeId: CorridorNodeId }) {
  return (
    <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
      <circle cx="210" cy="135" r="105" fill="#F1EDE4" stroke="#DFD8CA" strokeWidth="1.5" />
      <ellipse cx="210" cy="135" rx="105" ry="42" fill="none" stroke="#DFD8CA" strokeWidth="1" />
      <ellipse cx="210" cy="135" rx="48" ry="105" fill="none" stroke="#DFD8CA" strokeWidth="1" />
      <path d="M 122 152 Q 210 56 296 106" fill="none" stroke="#8C6A36" strokeWidth="2.2" strokeDasharray="5 4" />
      <path d="M 122 152 Q 212 78 286 128" fill="none" stroke="#B5925B" strokeWidth="1.6" />
      <circle cx="122" cy="152" r={activeId === "miami" ? 7 : 5} fill={activeId === "miami" ? "#121B28" : "#8C6A36"} />
      <circle cx="296" cy="106" r={activeId === "madrid" ? 7 : 5} fill={activeId === "madrid" ? "#121B28" : "#8C6A36"} />
      <circle cx="286" cy="128" r={activeId === "costa" ? 7 : 5} fill={activeId === "costa" ? "#121B28" : "#8C6A36"} />
      <text x="86" y="176" fontSize="12" fill="#121B28" fontFamily="Raleway, sans-serif" fontWeight="600">Miami MLS</text>
      <text x="278" y="92" fontSize="12" fill="#121B28" fontFamily="Raleway, sans-serif" fontWeight="600">Madrid</text>
      <text x="262" y="150" fontSize="11" fill="#3D4A5C" fontFamily="Raleway, sans-serif">Costa del Sol</text>
    </svg>
  );
}

export function GlobalCorridor3D({ lang }: { lang: "en" | "es" }) {
  const [activeId, setActiveId] = useState<CorridorNodeId>("madrid");
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (navigator.webdriver) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    setEnable3D(true);
  }, []);

  const current = CORRIDOR_NODES.find((n) => n.id === activeId) ?? CORRIDOR_NODES[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      {/* Left: Interactive 3D Transatlantic Globe Stage */}
      <div className="lg:col-span-6">
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg border border-stone-rule bg-limestone">
          {enable3D ? (
            <Canvas camera={{ position: [0, 0.25, 4.35], fov: 36 }} dpr={[1, 2]}>
              <ambientLight intensity={1.15} />
              <directionalLight position={[5, 6, 5]} intensity={1.1} color="#fff9ef" />
              <directionalLight position={[-4, -2, -4]} intensity={0.4} color="#e6eef8" />
              <TransatlanticGlobe activeId={activeId} />
            </Canvas>
          ) : (
            <StaticCorridorSvg activeId={activeId} />
          )}
        </div>
        <div className="mt-4 flex justify-center">
          <div className="editorial-tab-rail" role="tablist" aria-label={lang === "es" ? "Nodos del corredor bilateral" : "Bilateral corridor hubs"}>
            {CORRIDOR_NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={activeId === node.id}
                onClick={() => setActiveId(node.id)}
                className="editorial-tab"
              >
                {node.id === "madrid" ? "Madrid" : node.id === "costa" ? "Costa del Sol" : "Miami MLS"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Synchronized Editorial Photography & Role Card */}
      <div className="lg:col-span-6">
        <figure className="overflow-hidden rounded-lg border border-stone-rule bg-alabaster shadow-[0_18px_44px_rgba(18,27,40,0.06)]">
          <div className="aspect-[16/10] overflow-hidden bg-travertine">
            <img
              src={current.image}
              alt={lang === "es" ? current.imageAltEs : current.imageAltEn}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-opacity duration-200"
            />
          </div>
          <figcaption className="border-t border-stone-rule p-6">
            <p className="font-sans text-sm font-semibold text-bronze">
              {lang === "es" ? current.roleEs : current.roleEn}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl text-ink">
              {lang === "es" ? current.labelEs : current.labelEn}
            </h3>
            <p className="mt-2.5 editorial-body">
              {lang === "es" ? current.summaryEs : current.summaryEn}
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
