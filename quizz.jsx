import { useState, useEffect } from "react";
import questions from "./question";
import Map from "./map";

const THEMES = Object.keys(questions);
const COLORS = ["#FF6B6B", "#4ECDC4", "#FFE66D", "#A8E6CF", "#C3A6FF"];

export default function Quiz() {
  const [screen, setScreen] = useState("map");
  const [theme, setTheme] = useState(null);
  const [unlockedUntil, setUnlockedUntil] = useState(0);
  const [namesSet, setNamesSet] = useState(false);
  const [joueur, setJoueur] = useState(1);
  const [scores, setScores] = useState({ 1: 0, 2: 0 });
  const [totalScores, setTotalScores] = useState({ 1: 0, 2: 0 });
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timer, setTimer] = useState(15);
  const [shake, setShake] = useState(false);
  const [particles, setParticles] = useState([]);
  const [names, setNames] = useState({ 1: "Joueur 1", 2: "Joueur 2" });

  const qs = theme ? questions[theme] : [];

  useEffect(() => {
    if (screen !== "game" || selected !== null) return;
    if (timer === 0) { handleAnswer(null); return; }
    const t = setTimeout(() => setTimer(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, screen, selected]); // eslint-disable-line

  function startGame(t) {
    setTheme(t);
    setIndex(0);
    setScores({ 1: 0, 2: 0 });
    setJoueur(1);
    setSelected(null);
    setTimer(15);
    setScreen("game");
  }

  function handleAnswer(option) {
    if (selected !== null) return;
    setSelected(option);
    const correct = option === qs[index]?.answer;
    if (correct) {
      setScores(s => ({ ...s, [joueur]: s[joueur] + 1 }));
      spawnParticles();
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
    setTimeout(() => {
      setSelected(null);
      setTimer(15);
      const nextIndex = index + 1;
      if (nextIndex < qs.length) {
        setIndex(nextIndex);
        setJoueur(j => j === 1 ? 2 : 1);
      } else {
        const themeIndex = THEMES.indexOf(theme);
        setUnlockedUntil(u => Math.max(u, themeIndex + 1));
        setTotalScores(prev => ({
          1: prev[1] + scores[1] + (correct && joueur === 1 ? 1 : 0),
          2: prev[2] + scores[2] + (correct && joueur === 2 ? 1 : 0)
        }));
        setScreen("result");
      }
    }, 1000);
  }

  function spawnParticles() {
    const p = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    }));
    setParticles(p);
    setTimeout(() => setParticles([]), 1000);
  }

  const appStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'Segoe UI', sans-serif", position: "relative", overflow: "hidden"
  };

  const cardStyle = {
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "24px", padding: "40px",
    width: "90%", maxWidth: "580px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
    animation: "fadeIn 0.4s ease"
  };

  // ===== CARTE =====
  if (screen === "map") return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'Segoe UI', sans-serif", padding: "20px"
    }}>
      <style>{css}</style>
      <h1 style={{color: "white", marginBottom: "8px", fontSize: "28px"}}>🏝️ Quiz Battle</h1>
      {namesSet && (
        <p style={{color: "rgba(255,255,255,0.5)", marginBottom: "8px", fontSize: "13px"}}>
          🔴 {names[1]}: {totalScores[1]}pts &nbsp;|&nbsp; 🔵 {names[2]}: {totalScores[2]}pts
        </p>
      )}
      <p style={{color: "rgba(255,255,255,0.4)", marginBottom: "24px", fontSize: "14px"}}>
        Choisis une île pour jouer !
      </p>
      <div style={{width: "100%", maxWidth: "700px", height: "420px"}}>
        <Map
          onSelectTheme={(t) => {
            setTheme(t);
            setScreen(namesSet ? "game_prep" : "home");
          }}
          unlockedUntil={unlockedUntil}
        />
      </div>
    </div>
  );

  // ===== HOME - pseudos une seule fois =====
  if (screen === "home") return (
    <div style={appStyle}>
      <style>{css}</style>
      <div style={{...cardStyle, textAlign: "center"}}>
        <div style={{fontSize: "56px", marginBottom: "8px"}}>🧠</div>
        <h1 style={{color: "white", fontSize: "28px", marginBottom: "4px"}}>Quiz Battle</h1>
        <p style={{color: "rgba(255,255,255,0.5)", marginBottom: "28px"}}>Entrez vos pseudos !</p>

        <div style={{display: "flex", gap: "12px", marginBottom: "28px"}}>
          {[1, 2].map(j => (
            <input key={j}
              value={names[j]}
              onChange={e => setNames(n => ({...n, [j]: e.target.value}))}
              style={{
                flex: 1, padding: "12px 16px",
                background: "rgba(255,255,255,0.08)",
                border: `1px solid ${j === 1 ? "#FF6B6B" : "#4ECDC4"}`,
                borderRadius: "12px", color: "white",
                fontSize: "15px", outline: "none"
              }}
              placeholder={`Joueur ${j}`}
            />
          ))}
        </div>

        <button onClick={() => { setNamesSet(true); startGame(theme); }} style={btnPrimary}>
          C'est parti ! 🚀
        </button>
      </div>
    </div>
  );

  // ===== PREP JEU =====
  if (screen === "game_prep") return (
    <div style={appStyle}>
      <style>{css}</style>
      <div style={{...cardStyle, textAlign: "center"}}>
        <div style={{fontSize: "48px", marginBottom: "12px"}}>{themeEmoji[theme]}</div>
        <h2 style={{color: "white", fontSize: "26px", marginBottom: "8px"}}>{theme}</h2>
        <p style={{color: "rgba(255,255,255,0.5)", marginBottom: "28px"}}>5 questions • Chacun son tour</p>

        <div style={{display: "flex", gap: "16px", justifyContent: "center", marginBottom: "28px"}}>
          {[1, 2].map(j => (
            <div key={j} style={{
              padding: "14px 20px", borderRadius: "14px",
              background: j === 1 ? "rgba(255,107,107,0.15)" : "rgba(78,205,196,0.15)",
              border: `1px solid ${j === 1 ? "#FF6B6B55" : "#4ECDC455"}`
            }}>
              <div style={{color: j === 1 ? "#FF6B6B" : "#4ECDC4", fontSize: "13px"}}>
                {j === 1 ? "🔴" : "🔵"} {names[j]}
              </div>
              <div style={{color: "white", fontSize: "22px", fontWeight: "bold"}}>{totalScores[j]}pts</div>
              <div style={{color: "rgba(255,255,255,0.4)", fontSize: "11px"}}>total</div>
            </div>
          ))}
        </div>

        <div style={{display: "flex", gap: "12px", justifyContent: "center"}}>
          <button onClick={() => startGame(theme)} style={btnPrimary}>Jouer ! 🎮</button>
          <button onClick={() => setScreen("map")} style={btnSecondary}>← Carte</button>
        </div>
      </div>
    </div>
  );

  // ===== JEU =====
  if (screen === "game") {
    const q = qs[index];
    if (!q) return null;

    const pct = (timer / 15) * 100;
    const timerColor = timer > 10 ? "#4ECDC4" : timer > 5 ? "#FFE66D" : "#FF6B6B";
    const joueurColor = joueur === 1 ? "#FF6B6B" : "#4ECDC4";

    return (
      <div style={appStyle}>
        <style>{css}</style>
        {particles.map(p => (
          <div key={p.id} style={{
            position: "absolute", top: "50%", left: `${p.x}%`,
            width: "10px", height: "10px", borderRadius: "50%",
            background: p.color, animation: "burst 1s ease forwards",
            pointerEvents: "none"
          }} />
        ))}
        <div style={{
          ...cardStyle,
          animation: shake ? "shake 0.5s ease" : "fadeIn 0.4s ease"
        }}>
          {/* Scores header */}
          <div style={{display: "flex", justifyContent: "space-between", marginBottom: "20px"}}>
            <div style={{
              padding: "8px 16px", borderRadius: "99px",
              background: joueur === 1 ? "rgba(255,107,107,0.2)" : "rgba(255,255,255,0.05)",
              border: joueur === 1 ? "1px solid #FF6B6B" : "1px solid transparent",
              color: "white", fontSize: "14px", transition: "all 0.3s"
            }}>🔴 {names[1]} — {scores[1]}pts</div>

            <div style={{color: "rgba(255,255,255,0.4)", fontSize: "13px", alignSelf: "center"}}>
              {index + 1}/{qs.length}
            </div>

            <div style={{
              padding: "8px 16px", borderRadius: "99px",
              background: joueur === 2 ? "rgba(78,205,196,0.2)" : "rgba(255,255,255,0.05)",
              border: joueur === 2 ? "1px solid #4ECDC4" : "1px solid transparent",
              color: "white", fontSize: "14px", transition: "all 0.3s"
            }}>🔵 {names[2]} — {scores[2]}pts</div>
          </div>

          {/* Tour */}
          <div style={{
            textAlign: "center", marginBottom: "16px",
            color: joueurColor, fontWeight: "bold", fontSize: "15px"
          }}>
            ✨ Tour de {names[joueur]}
          </div>

          {/* Timer bar */}
          <div style={{
            height: "6px", background: "rgba(255,255,255,0.1)",
            borderRadius: "99px", marginBottom: "24px", overflow: "hidden"
          }}>
            <div style={{
              height: "100%", width: `${pct}%`,
              background: timerColor, borderRadius: "99px",
              transition: "width 1s linear",
              boxShadow: `0 0 8px ${timerColor}`
            }} />
          </div>

          <p style={{color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "8px"}}>
            ⏱ {timer}s • {theme}
          </p>
          <h3 style={{color: "white", fontSize: "21px", marginBottom: "28px", lineHeight: "1.4"}}>
            {q.question}
          </h3>

          <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px"}}>
            {q.options.map(option => {
              let bg = "rgba(255,255,255,0.07)";
              let border = "1px solid rgba(255,255,255,0.1)";
              if (selected === option) {
                bg = option === q.answer ? "rgba(78,205,196,0.3)" : "rgba(255,107,107,0.3)";
                border = option === q.answer ? "1px solid #4ECDC4" : "1px solid #FF6B6B";
              }
              return (
                <button key={option}
                  onClick={() => !selected && handleAnswer(option)}
                  style={{
                    background: bg, border, borderRadius: "14px",
                    padding: "16px 12px", color: "white", fontSize: "14px",
                    cursor: selected ? "default" : "pointer",
                    transition: "all 0.2s ease", textAlign: "left"
                  }}>
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ===== VICTOIRE FINALE =====
  if (screen === "victory") {
    const t1 = totalScores[1];
    const t2 = totalScores[2];
    return (
      <div style={appStyle}>
        <style>{css}</style>
        <div style={{...cardStyle, textAlign: "center"}}>
          <div style={{fontSize: "72px", marginBottom: "16px"}}>🏆</div>
          <h1 style={{color: "gold", fontSize: "32px", marginBottom: "8px"}}>Aventure terminée !</h1>
          <p style={{color: "rgba(255,255,255,0.5)", marginBottom: "32px"}}>
            Toutes les îles ont été conquises !
          </p>

          <div style={{display: "flex", gap: "16px", justifyContent: "center", marginBottom: "32px"}}>
            {[1, 2].map(j => {
              const myScore = j === 1 ? t1 : t2;
              const otherScore = j === 1 ? t2 : t1;
              return (
                <div key={j} style={{
                  padding: "24px 32px", borderRadius: "16px",
                  background: myScore >= otherScore ? "rgba(255,215,0,0.2)" : "rgba(255,255,255,0.05)",
                  border: myScore >= otherScore ? "2px solid gold" : "1px solid rgba(255,255,255,0.1)"
                }}>
                  <div style={{fontSize: "32px", marginBottom: "8px"}}>
                    {myScore > otherScore ? "👑" : myScore === otherScore ? "🤝" : "🥈"}
                  </div>
                  <div style={{color: j === 1 ? "#FF6B6B" : "#4ECDC4", fontSize: "14px", marginBottom: "4px"}}>
                    {j === 1 ? "🔴" : "🔵"} {names[j]}
                  </div>
                  <div style={{color: "white", fontSize: "40px", fontWeight: "bold"}}>{myScore}</div>
                  <div style={{color: "rgba(255,255,255,0.4)", fontSize: "12px"}}>points totaux</div>
                </div>
              );
            })}
          </div>

          <button onClick={() => {
            setTotalScores({ 1: 0, 2: 0 });
            setUnlockedUntil(0);
            setNamesSet(false);
            setScreen("map");
          }} style={btnPrimary}>
            Nouvelle partie 🔄
          </button>
        </div>
      </div>
    );
  }

  // ===== RÉSULTAT =====
  const s1 = scores[1];
  const s2 = scores[2];
  const winner = s1 > s2 ? names[1] : s2 > s1 ? names[2] : null;
  const isEgalite = s1 === s2;

  return (
    <div style={appStyle}>
      <style>{css}</style>
      <div style={{...cardStyle, textAlign: "center"}}>
        <div style={{fontSize: "64px", marginBottom: "16px"}}>
          {isEgalite ? "🤝" : "🏆"}
        </div>
        <h2 style={{color: "white", fontSize: "28px", marginBottom: "8px"}}>
          {isEgalite ? "Égalité !" : `${winner} gagne cette île !`}
        </h2>
        <p style={{color: "rgba(255,255,255,0.4)", marginBottom: "20px", fontSize: "13px"}}>
          Score total → 🔴 {names[1]}: {totalScores[1]}pts | 🔵 {names[2]}: {totalScores[2]}pts
        </p>

        <div style={{display: "flex", gap: "16px", justifyContent: "center", margin: "20px 0"}}>
          {[1, 2].map(j => {
            const myScore = j === 1 ? s1 : s2;
            const otherScore = j === 1 ? s2 : s1;
            return (
              <div key={j} style={{
                padding: "20px 28px", borderRadius: "16px",
                background: myScore > otherScore ? "rgba(255,215,0,0.15)" : "rgba(255,255,255,0.05)",
                border: myScore > otherScore ? "1px solid gold" : "1px solid rgba(255,255,255,0.1)"
              }}>
                <div style={{color: j === 1 ? "#FF6B6B" : "#4ECDC4", fontSize: "13px", marginBottom: "4px"}}>
                  {j === 1 ? "🔴" : "🔵"} {names[j]}
                </div>
                <div style={{color: "white", fontSize: "32px", fontWeight: "bold"}}>{myScore}</div>
                <div style={{color: "rgba(255,255,255,0.4)", fontSize: "12px"}}>cette île</div>
              </div>
            );
          })}
        </div>

        <div style={{display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap"}}>
          {unlockedUntil >= THEMES.length ? (
            <button onClick={() => setScreen("victory")}
              style={{...btnPrimary, background: "linear-gradient(90deg, gold, orange)"}}>
              🏆 Classement final !
            </button>
          ) : (
            <button onClick={() => setScreen("map")} style={btnPrimary}>
              🗺️ Prochaine île !
            </button>
          )}
          <button onClick={() => startGame(theme)} style={btnSecondary}>Rejouer 🔄</button>
        </div>
      </div>
    </div>
  );
}

const themeEmoji = {
  "Culture Générale": "🌍", "Sport": "⚽", "Histoire": "📜",
  "Géographie": "🗺️", "Informatique / Tech": "💻",
  "Cinema / Séries": "🎬", "Musique": "🎵"
};

const btnPrimary = {
  background: "linear-gradient(90deg, #4ECDC4, #44A08D)",
  border: "none", borderRadius: "14px", padding: "14px 24px",
  color: "white", fontSize: "15px", fontWeight: "bold", cursor: "pointer"
};

const btnSecondary = {
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.2)",
  borderRadius: "14px", padding: "14px 24px",
  color: "white", fontSize: "15px", cursor: "pointer"
};

const css = `
  @keyframes fadeIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-8px)} 75%{transform:translateX(8px)} }
  @keyframes burst { 0%{opacity:1;transform:translateY(0) scale(1)} 100%{opacity:0;transform:translateY(-80px) scale(0)} }
  button:hover { filter: brightness(1.15); transform: scale(1.03); }
  input::placeholder { color: rgba(255,255,255,0.3); }
`;