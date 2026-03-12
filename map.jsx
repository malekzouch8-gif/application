import { useState } from "react";

const ISLANDS = [
  { id: 0, name: "Culture Générale", emoji: "🌍", x: 12, y: 75, color: "#FF6B6B" },
  { id: 1, name: "Sport", emoji: "⚽", x: 28, y: 45, color: "#FFE66D" },
  { id: 2, name: "Histoire", emoji: "📜", x: 48, y: 65, color: "#A8E6CF" },
  { id: 3, name: "Géographie", emoji: "🗺️", x: 65, y: 30, color: "#4ECDC4" },
  { id: 4, name: "Informatique / Tech", emoji: "💻", x: 75, y: 60, color: "#C3A6FF" },
  { id: 5, name: "Cinema / Séries", emoji: "🎬", x: 85, y: 35, color: "#FFB347" },
  { id: 6, name: "Musique", emoji: "🎵", x: 90, y: 70, color: "#FF6B9D" },
];

export default function Map({ onSelectTheme, unlockedUntil }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      width: "100%", height: "100%", position: "relative",
      background: "radial-gradient(ellipse at 30% 40%, #1a6b8a 0%, #0d4a6b 40%, #051f3a 100%)",
      overflow: "hidden", borderRadius: "24px"
    }}>
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes wave { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes pulse { 0%,100%{opacity:0.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.05)} }
        @keyframes lock { 0%,100%{transform:rotate(-5deg)} 50%{transform:rotate(5deg)} }
      `}</style>

      {/* Vagues de fond */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "120px",
        background: "linear-gradient(transparent, rgba(0,100,150,0.3))", zIndex: 0
      }} />

      {/* Chemins entre les îles */}
      <svg style={{position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1}} viewBox="0 0 100 100" preserveAspectRatio="none">
        {ISLANDS.slice(0, -1).map((island, i) => {
          const next = ISLANDS[i + 1];
          const unlocked = i < unlockedUntil;
          return (
            <line key={i}
              x1={island.x} y1={island.y}
              x2={next.x} y2={next.y}
              stroke={unlocked ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.15)"}
              strokeWidth="0.8"
              strokeDasharray={unlocked ? "0" : "2,2"}
            />
          );
        })}
      </svg>

      {/* Îles */}
      {ISLANDS.map((island, i) => {
        const unlocked = i <= unlockedUntil;
        const isHovered = hovered === i;
        const completed = i < unlockedUntil;

        return (
          <div key={island.id}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => unlocked && onSelectTheme(island.name)}
            style={{
              position: "absolute",
              left: `${island.x}%`, top: `${island.y}%`,
              transform: "translate(-50%, -50%)",
              zIndex: 2,
              cursor: unlocked ? "pointer" : "not-allowed",
              animation: unlocked ? `float ${2.5 + i * 0.3}s ease-in-out infinite` : "none"
            }}
          >
            {/* Tooltip */}
            {isHovered && (
              <div style={{
                position: "absolute", bottom: "110%", left: "50%",
                transform: "translateX(-50%)",
                background: "rgba(0,0,0,0.85)",
                backdropFilter: "blur(10px)",
                border: `1px solid ${island.color}55`,
                borderRadius: "10px", padding: "8px 14px",
                color: "white", fontSize: "13px", whiteSpace: "nowrap",
                zIndex: 10
              }}>
                {unlocked ? (completed ? `✅ ${island.name}` : `🎯 ${island.name}`) : `🔒 Termine le niveau précédent !`}
              </div>
            )}

            {/* Île */}
            <div style={{
              width: unlocked ? "72px" : "60px",
              height: unlocked ? "72px" : "60px",
              borderRadius: "50%",
              background: unlocked
                ? `radial-gradient(circle at 35% 35%, ${island.color}, ${island.color}88)`
                : "rgba(100,100,120,0.5)",
              border: completed
                ? "3px solid gold"
                : unlocked
                  ? `3px solid ${island.color}`
                  : "2px solid rgba(255,255,255,0.15)",
              boxShadow: unlocked
                ? `0 8px 25px ${island.color}55, 0 0 0 ${isHovered ? "8px" : "0px"} ${island.color}33`
                : "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: unlocked ? "28px" : "22px",
              transition: "all 0.3s ease",
              filter: unlocked ? "none" : "grayscale(80%) opacity(0.5)"
            }}>
              {unlocked ? island.emoji : "🔒"}
            </div>

            {/* Étoile si complété */}
            {completed && (
              <div style={{
                position: "absolute", top: "-8px", right: "-8px",
                fontSize: "18px", animation: "pulse 2s ease-in-out infinite"
              }}>⭐</div>
            )}

            {/* Nom */}
            <div style={{
              textAlign: "center", marginTop: "6px",
              color: unlocked ? "white" : "rgba(255,255,255,0.3)",
              fontSize: "11px", fontWeight: "bold",
              textShadow: "0 1px 4px rgba(0,0,0,0.8)",
              whiteSpace: "nowrap"
            }}>
              {island.name.split(" ")[0]}
            </div>
          </div>
        );
      })}

      {/* Titre */}
      <div style={{
        position: "absolute", top: "12px", left: "50%",
        transform: "translateX(-50%)",
        color: "rgba(255,255,255,0.8)", fontSize: "14px",
        fontWeight: "bold", letterSpacing: "2px",
        textShadow: "0 2px 8px rgba(0,0,0,0.5)", zIndex: 3
      }}>
        🗺️ CARTE DU QUIZ
      </div>
    </div>
  );
}