import { withBasePath } from "@/shared/lib/site-paths";

export function AmbientCircuitBackground() {
  const particles3D = [
    { id: "p1", x: "14%", y: "22%", depth: 0.55, size: 46, delay: "0s", duration: "16s", type: "chip", tone: "blue" },
    { id: "p2", x: "28%", y: "68%", depth: 0.85, size: 38, delay: "-3s", duration: "19s", type: "gear", tone: "red" },
    { id: "p3", x: "42%", y: "18%", depth: 0.4, size: 30, delay: "-6s", duration: "22s", type: "node", tone: "blue" },
    { id: "p4", x: "48%", y: "76%", depth: 0.95, size: 44, delay: "-2s", duration: "15s", type: "actuator", tone: "blue" },
    { id: "p5", x: "58%", y: "34%", depth: 0.65, size: 34, delay: "-8s", duration: "18s", type: "chip", tone: "red" },
    { id: "p6", x: "66%", y: "82%", depth: 0.5, size: 36, delay: "-5s", duration: "21s", type: "gear", tone: "blue" },
    { id: "p7", x: "78%", y: "16%", depth: 0.9, size: 42, delay: "-4s", duration: "17s", type: "actuator", tone: "red" },
    { id: "p8", x: "86%", y: "58%", depth: 0.72, size: 40, delay: "-7s", duration: "20s", type: "chip", tone: "blue" },
    { id: "p9", x: "92%", y: "28%", depth: 0.45, size: 28, delay: "-1s", duration: "23s", type: "node", tone: "red" },
    { id: "p10", x: "22%", y: "46%", depth: 0.78, size: 32, delay: "-9s", duration: "18s", type: "node", tone: "blue" },
  ] as const;

  return (
    <div className="ambient-circuit-background" aria-hidden="true">
      <div
        className="ambient-image-backdrop"
        style={{
          backgroundImage: `url("${withBasePath("/images/image1.jpeg")}")`,
        }}
      />
      {/* Couche gauche : environnement technologique / robotique futuriste à faible opacité avec profondeur */}
      <div className="tech-depth-backdrop">
        <svg className="tech-depth-svg" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id="depth-tunnel-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E6BFF" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#14181F" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#E5262E" stopOpacity="0.22" />
            </linearGradient>
            <radialGradient id="depth-center-glow" cx="46%" cy="50%" r="52%">
              <stop offset="0%" stopColor="#1E6BFF" stopOpacity="0.24" />
              <stop offset="65%" stopColor="#E5262E" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0A0C10" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1200" height="900" fill="url(#depth-center-glow)" />

          {/* Plans de profondeur (perspective vers le centre de la scène gauche) */}
          <g className="depth-planes" stroke="url(#depth-tunnel-grad)" strokeWidth="1.2">
            <rect x="60" y="70" width="940" height="760" rx="28" opacity="0.35" />
            <rect x="175" y="155" width="710" height="590" rx="22" opacity="0.5" />
            <rect x="285" y="235" width="490" height="430" rx="16" opacity="0.68" />
            <rect x="385" y="305" width="290" height="290" rx="12" opacity="0.85" />

            {/* Lignes fuyantes de profondeur */}
            <line x1="60" y1="70" x2="385" y2="305" opacity="0.45" />
            <line x1="1000" y1="70" x2="675" y2="305" opacity="0.45" />
            <line x1="60" y1="830" x2="385" y2="595" opacity="0.45" />
            <line x1="1000" y1="830" x2="675" y2="595" opacity="0.45" />
          </g>

          {/* Structures techniques / bras robotiques en profondeur */}
          <g className="depth-robotics-bay" stroke="#C0C6CE" strokeOpacity="0.35" strokeWidth="1.5">
            <path d="M120 690 L260 560 L370 590 L445 505" />
            <circle cx="260" cy="560" r="14" stroke="#1E6BFF" strokeOpacity="0.75" />
            <circle cx="370" cy="590" r="10" stroke="#E5262E" strokeOpacity="0.75" />
            <circle cx="445" cy="505" r="7" stroke="#1E6BFF" strokeOpacity="0.75" />

            <path d="M760 220 L650 315 L565 295 L495 365" />
            <circle cx="650" cy="315" r="12" stroke="#1E6BFF" strokeOpacity="0.7" />
            <circle cx="565" cy="295" r="9" stroke="#E5262E" strokeOpacity="0.7" />

            {/* Racks / modules serveur & labo au fond */}
            <rect x="115" y="220" width="90" height="220" rx="6" fill="#14181F" fillOpacity="0.35" />
            <line x1="132" y1="255" x2="188" y2="255" stroke="#1E6BFF" strokeOpacity="0.6" />
            <line x1="132" y1="285" x2="176" y2="285" stroke="#1E6BFF" strokeOpacity="0.45" />
            <line x1="132" y1="315" x2="188" y2="315" stroke="#E5262E" strokeOpacity="0.6" />
          </g>
        </svg>
      </div>

      {/* Couche : particules 3D électronique & robotique */}
      <div className="particles-3d-layer">
        {particles3D.map((item) => (
          <div
            key={item.id}
            className={`particle-3d particle-3d--${item.type} particle-3d--${item.tone}`}
            style={{
              left: item.x,
              top: item.y,
              width: `${item.size}px`,
              height: `${item.size}px`,
              ["--p-depth" as string]: item.depth,
              ["--p-delay" as string]: item.delay,
              ["--p-duration" as string]: item.duration,
            }}
          >
            {item.type === "chip" && (
              <svg viewBox="0 0 48 48" fill="none">
                <rect x="11" y="11" width="26" height="26" rx="4" fill="#14181F" fillOpacity="0.85" stroke="currentColor" strokeWidth="1.6" />
                <rect x="18" y="18" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
                <path d="M16 5v6M24 5v6M32 5v6M16 37v6M24 37v6M32 37v6M5 16h6M5 24h6M5 32h6M37 16h6M37 24h6M37 32h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
            {item.type === "gear" && (
              <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="11" fill="#14181F" fillOpacity="0.75" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="24" cy="24" r="4.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M37.4 10.6l-4.2 4.2M14.8 33.2l-4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
            {item.type === "actuator" && (
              <svg viewBox="0 0 48 48" fill="none">
                <circle cx="13" cy="35" r="6" fill="#14181F" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="34" cy="14" r="5" fill="#14181F" stroke="currentColor" strokeWidth="1.6" />
                <path d="M17.5 30.5L30.5 17.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="24" cy="24" r="2.5" fill="currentColor" />
              </svg>
            )}
            {item.type === "node" && (
              <svg viewBox="0 0 48 48" fill="none">
                <polygon points="24,8 38,16 38,32 24,40 10,32 10,16" fill="#14181F" fillOpacity="0.7" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="24" cy="24" r="4" fill="currentColor" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
