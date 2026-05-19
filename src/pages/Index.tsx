import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/icon";

const BRAIN_IMG = "https://cdn.ezst.app/projects/05ff9fff-8a50-43cc-b5be-84235488e500/files/2985f0c8-b492-4008-a9d8-bedf3364ab58.jpg";
const TEEN_IMG = "https://cdn.ezst.app/projects/05ff9fff-8a50-43cc-b5be-84235488e500/files/b7c61286-a10f-4060-85d4-7b24f7175400.jpg";
const INFOGRAPHIC_IMG = "https://cdn.ezst.app/projects/05ff9fff-8a50-43cc-b5be-84235488e500/files/d8d78acb-cb2f-4989-af2e-e8d26ca6e2aa.jpg";

const stats = [
  { number: "3h24", label: "Temps moyen en ligne par jour chez les 13-17 ans", color: "var(--neon-cyan)" },
  { number: "72%", label: "Des ados vérifient leurs réseaux avant même de se lever", color: "var(--neon-purple)" },
  { number: "40%", label: "Augmentation des troubles anxieux liés aux réseaux sociaux", color: "var(--neon-pink)" },
  { number: "2x", label: "Plus de risque de dépression chez les utilisateurs intensifs", color: "var(--neon-yellow)" },
];

const effects = [
  {
    icon: "Brain",
    title: "Dopamine & Récompense",
    desc: "Chaque like, commentaire ou notification déclenche une libération de dopamine — le même mécanisme que les jeux d'argent. Le cerveau adolescent, encore en développement, est particulièrement vulnérable à cette boucle addictive.",
    color: "var(--neon-cyan)",
    borderClass: "glow-border-cyan",
  },
  {
    icon: "Moon",
    title: "Sommeil Perturbé",
    desc: "La lumière bleue des écrans bloque la mélatonine. Les adolescents qui utilisent leur téléphone après 22h dorment en moyenne 1h de moins, impactant directement leur concentration et leur humeur.",
    color: "var(--neon-purple)",
    borderClass: "glow-border-purple",
  },
  {
    icon: "Eye",
    title: "Image Corporelle",
    desc: "L'exposition constante aux filtres et aux corps retouchés crée des standards inatteignables. 1 fille sur 3 déclare se sentir moins belle après avoir consulté Instagram.",
    color: "var(--neon-pink)",
    borderClass: "glow-border-pink",
  },
  {
    icon: "Zap",
    title: "Attention Fragmentée",
    desc: "Le scroll infini entraîne le cerveau à chercher constamment une nouvelle stimulation. La durée moyenne d'attention des jeunes a chuté de 12 secondes (2000) à 8 secondes (2024).",
    color: "var(--neon-yellow)",
    borderClass: "glow-border-cyan",
  },
  {
    icon: "Heart",
    title: "Comparaison Sociale",
    desc: "Les algorithmes amplifient les contenus parfaits et idéalisés. Cette comparaison permanente alimente l'anxiété sociale et le sentiment d'inadéquation chez 68% des jeunes interrogés.",
    color: "var(--neon-cyan)",
    borderClass: "glow-border-purple",
  },
  {
    icon: "Shield",
    title: "Cyberharcèlement",
    desc: "1 jeune sur 5 a été victime de harcèlement en ligne. Les effets psychologiques — dépression, isolement, anxiété — persistent bien au-delà de l'incident.",
    color: "var(--neon-purple)",
    borderClass: "glow-border-pink",
  },
];

const tips = [
  { icon: "Clock", title: "Limite d'écran", desc: "Fixez une limite journalière de 90 min max pour les réseaux sociaux. La plupart des appareils ont des outils de contrôle intégrés.", color: "var(--neon-cyan)" },
  { icon: "Moon", title: "Zone sans téléphone", desc: "La chambre à coucher = zone sans écran. Rechargez le téléphone dans une autre pièce 1h avant le coucher.", color: "var(--neon-purple)" },
  { icon: "MessageCircle", title: "Parlez-en ouvertement", desc: "Discutez sans jugement de ce que votre enfant voit en ligne. La communication ouverte est la meilleure protection.", color: "var(--neon-pink)" },
  { icon: "Users", title: "Activités IRL", desc: "Encouragez les activités en dehors des écrans : sport, créativité, sorties. Chaque heure offline renforce le cerveau.", color: "var(--neon-yellow)" },
  { icon: "Eye", title: "Esprit critique", desc: "Apprenez aux jeunes à identifier les filtres, le contenu sponsorisé et la mise en scène. Le doute sain protège.", color: "var(--neon-cyan)" },
  { icon: "Smile", title: "Bienveillance digitale", desc: "Pratiquez et enseignez la bienveillance en ligne. Un commentaire positif peut changer une journée.", color: "var(--neon-purple)" },
];

const timeline = [
  { age: "8-10 ans", event: "Premier contact avec les réseaux sociaux", color: "var(--neon-cyan)" },
  { age: "11-12 ans", event: "Création du premier compte (souvent TikTok ou Snapchat)", color: "var(--neon-purple)" },
  { age: "13-14 ans", event: "Pic d'utilisation — jusqu'à 5h/jour observées", color: "var(--neon-pink)" },
  { age: "15-17 ans", event: "Apparition des premiers symptômes d'anxiété liés aux réseaux", color: "var(--neon-yellow)" },
  { age: "18+ ans", event: "Impact durable sur l'estime de soi et les relations sociales", color: "var(--neon-cyan)" },
];

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ background: "var(--dark-bg)", minHeight: "100vh", color: "white", fontFamily: "'Outfit', sans-serif" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 2rem",
        background: scrolled ? "rgba(7,10,18,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--dark-border)" : "none",
        transition: "all 0.3s",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "70px" }}>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.5rem", letterSpacing: "0.08em" }}>
            <span className="neon-text-cyan">CERVEAUX</span>
            <span style={{ color: "rgba(255,255,255,0.4)", marginLeft: "4px" }}>CONNECTÉS</span>
          </div>
          <div style={{ display: "flex", gap: "2rem" }} className="hidden md:flex">
            {[
              { label: "Impacts", id: "impacts" },
              { label: "Statistiques", id: "stats" },
              { label: "Chronologie", id: "timeline" },
              { label: "Conseils", id: "conseils" },
              { label: "Contact", id: "contact" },
            ].map(({ label, id }) => (
              <button key={id} onClick={() => scrollTo(id)} className="nav-link" style={{ background: "none", border: "none", cursor: "pointer" }}>
                {label}
              </button>
            ))}
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: "white", display: "flex", alignItems: "center" }} className="md:hidden">
            <Icon name={menuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>
        {menuOpen && (
          <div style={{ background: "rgba(7,10,18,0.98)", borderTop: "1px solid var(--dark-border)", padding: "1rem 2rem 1.5rem" }}>
            {[
              { label: "Impacts", id: "impacts" },
              { label: "Statistiques", id: "stats" },
              { label: "Chronologie", id: "timeline" },
              { label: "Conseils", id: "conseils" },
              { label: "Contact", id: "contact" },
            ].map(({ label, id }) => (
              <button key={id} onClick={() => scrollTo(id)} className="nav-link" style={{ display: "block", background: "none", border: "none", cursor: "pointer", padding: "10px 0", width: "100%", textAlign: "left" }}>
                {label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: "70px" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(${BRAIN_IMG})`,
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.15, filter: "blur(2px)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(135deg, rgba(7,10,18,0.95) 40%, rgba(191,0,255,0.15) 100%)",
        }} />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "200px",
          background: "linear-gradient(to top, var(--dark-bg), transparent)",
        }} />
        <div style={{
          position: "absolute", top: "20%", right: "10%",
          width: "300px", height: "300px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,245,255,0.08) 0%, transparent 70%)",
          animation: "float 6s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "20%", left: "5%",
          width: "200px", height: "200px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(191,0,255,0.1) 0%, transparent 70%)",
          animation: "float 8s ease-in-out infinite reverse",
        }} />

        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "800px" }}>
            <div className="section-tag" style={{ background: "rgba(0,245,255,0.1)", color: "var(--neon-cyan)", border: "1px solid rgba(0,245,255,0.3)" }}>
              Recherche scientifique • 2024
            </div>
            <h1 style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: "clamp(3.5rem, 10vw, 8rem)",
              lineHeight: 0.95,
              letterSpacing: "0.02em",
              marginBottom: "2rem",
              marginTop: "16px",
            }}>
              <span style={{ display: "block", color: "white" }}>MÉDIAS</span>
              <span style={{ display: "block" }} className="gradient-text">SOCIAUX</span>
              <span style={{ display: "block", color: "white" }}>&amp; LE CERVEAU</span>
            </h1>
            <p style={{
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              maxWidth: "600px",
            }}>
              Comment les plateformes numériques reconfigurent le cerveau des jeunes — et ce que nous pouvons faire ensemble pour protéger les générations de demain.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button className="btn-solid" onClick={() => scrollTo("impacts")}>Découvrir les impacts</button>
              <button className="btn-neon" onClick={() => scrollTo("conseils")}>Agir maintenant</button>
            </div>
          </div>
        </div>

        <div style={{
          position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
          color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", letterSpacing: "0.1em",
        }}>
          <span>DÉFILER</span>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(0,245,255,0.5), transparent)", animation: "blink 2s ease-in-out infinite" }} />
        </div>
      </section>

      {/* TICKER */}
      <div style={{ background: "var(--neon-cyan)", padding: "12px 0", overflow: "hidden" }} className="ticker-track">
        <div className="ticker-inner">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "3rem", paddingRight: "3rem" }}>
              {["3h24 par jour", "72% vérifient avant de se lever", "1 sur 5 harcelé", "40% plus anxieux", "8 secondes d'attention", "1 fille sur 3 complexée"].map((item, j) => (
                <span key={j} style={{
                  color: "var(--dark-bg)", fontWeight: "700", fontSize: "0.875rem",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  display: "flex", alignItems: "center", gap: "12px",
                }}>
                  <span style={{ opacity: 0.5 }}>◆</span>{item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* INTRO SPLIT */}
      <section style={{ padding: "100px 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "60px", alignItems: "center" }}>
          <div>
            <div className="section-tag" style={{ background: "rgba(191,0,255,0.1)", color: "var(--neon-purple)", border: "1px solid rgba(191,0,255,0.3)" }}>
              Le constat
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1, marginBottom: "1.5rem", marginTop: "8px" }}>
              UNE RÉVOLUTION<br /><span className="neon-text-purple">SILENCIEUSE</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              En moins de 15 ans, les médias sociaux sont devenus l'environnement principal dans lequel grandissent nos enfants. TikTok, Instagram, Snapchat, YouTube — ces plateformes conçues par des équipes d'ingénieurs pour maximiser l'engagement ont un impact profond et documenté sur le développement du cerveau adolescent.
            </p>
            <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.8 }}>
              Le cerveau humain n'est pleinement formé qu'à 25 ans. Durant cette période critique, chaque habitude numérique laisse une empreinte durable sur les circuits neuronaux.
            </p>
          </div>
          <div style={{ position: "relative" }}>
            <img src={TEEN_IMG} alt="Adolescent et smartphone" style={{
              width: "100%", height: "450px", objectFit: "cover",
              borderRadius: "16px", filter: "brightness(0.85) contrast(1.1)",
            }} />
            <div style={{
              position: "absolute", inset: 0, borderRadius: "16px",
              background: "linear-gradient(135deg, rgba(0,245,255,0.1), rgba(191,0,255,0.1))",
            }} />
            <div className="glow-border-cyan" style={{
              position: "absolute", bottom: "-20px", right: "-20px",
              background: "var(--dark-card)", borderRadius: "12px", padding: "20px 24px",
            }}>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2.5rem", color: "var(--neon-cyan)", lineHeight: 1 }}>95%</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem", marginTop: "4px" }}>des 13-17 ans<br />ont un smartphone</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="stats" ref={statsRef} style={{ padding: "80px 2rem", background: "linear-gradient(180deg, transparent, rgba(0,245,255,0.03), transparent)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div className="section-tag" style={{ background: "rgba(255,0,128,0.1)", color: "var(--neon-pink)", border: "1px solid rgba(255,0,128,0.3)" }}>
              Chiffres clés
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2.5rem, 5vw, 4rem)", marginTop: "8px" }}>
              LES <span className="neon-text-pink">DONNÉES</span> QUI FONT RÉFLÉCHIR
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px" }}>
            {stats.map((stat, i) => (
              <div key={i} className="glass-card" style={{ padding: "36px 28px", textAlign: "center" }}>
                <div className="animate-number-glow" style={{
                  fontFamily: "'Bebas Neue', cursive", fontSize: "5rem", lineHeight: 1,
                  color: stat.color, marginBottom: "12px", animationDelay: `${i * 0.2}s`,
                }}>
                  {stat.number}
                </div>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EFFECTS */}
      <section id="impacts" style={{ padding: "100px 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div className="section-tag" style={{ background: "rgba(0,245,255,0.1)", color: "var(--neon-cyan)", border: "1px solid rgba(0,245,255,0.3)" }}>
              Science & cerveau
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2.5rem, 5vw, 4rem)", marginTop: "8px" }}>
              6 IMPACTS <span className="neon-text-cyan">DOCUMENTÉS</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "12px", maxWidth: "500px", margin: "12px auto 0" }}>
              Basés sur des études publiées dans des revues scientifiques peer-reviewed
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
            {effects.map((effect, i) => (
              <div key={i} className={`glass-card ${effect.borderClass}`} style={{ padding: "32px" }}>
                <div style={{
                  width: "52px", height: "52px", borderRadius: "12px",
                  background: `${effect.color}18`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "20px", border: `1px solid ${effect.color}40`,
                }}>
                  <Icon name={effect.icon} size={24} style={{ color: effect.color }} />
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "12px", color: effect.color }}>
                  {effect.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, fontSize: "0.9rem" }}>
                  {effect.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section id="timeline" style={{ padding: "100px 2rem", background: "rgba(13,17,32,0.5)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div className="section-tag" style={{ background: "rgba(255,214,0,0.1)", color: "var(--neon-yellow)", border: "1px solid rgba(255,214,0,0.3)" }}>
              Évolution
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2.5rem, 5vw, 4rem)", marginTop: "8px" }}>
              LA <span className="neon-text-cyan">CHRONOLOGIE</span> D'UNE DÉPENDANCE
            </h2>
          </div>
          <div style={{ position: "relative", paddingLeft: "40px" }}>
            <div style={{
              position: "absolute", left: "6px", top: 0, bottom: 0, width: "2px",
              background: "linear-gradient(to bottom, var(--neon-cyan), var(--neon-purple), var(--neon-pink), var(--neon-yellow), var(--neon-cyan))",
            }} />
            {timeline.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "24px", marginBottom: "40px", position: "relative" }}>
                <div style={{
                  position: "absolute", left: "-40px", top: "4px",
                  width: "14px", height: "14px", borderRadius: "50%", flexShrink: 0,
                  background: item.color, boxShadow: `0 0 10px ${item.color}`,
                }} />
                <div>
                  <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", color: item.color, letterSpacing: "0.05em", marginBottom: "6px" }}>
                    {item.age}
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
                    {item.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE BREAK */}
      <section style={{ position: "relative", height: "400px", overflow: "hidden" }}>
        <img src={INFOGRAPHIC_IMG} alt="Cerveau et médias sociaux" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.3 }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, var(--dark-bg), rgba(7,10,18,0.5), var(--dark-bg))",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{ textAlign: "center", padding: "0 2rem" }}>
            <p style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: "clamp(1.5rem, 4vw, 3rem)",
              lineHeight: 1.3, maxWidth: "800px",
            }}>
              <span className="neon-text-cyan">"</span>
              Le cerveau adolescent n'est pas un cerveau adulte en miniature — c'est un organe en pleine construction, bien plus vulnérable aux influences numériques.
              <span className="neon-text-cyan">"</span>
            </p>
            <p style={{ color: "rgba(255,255,255,0.4)", marginTop: "16px", fontSize: "0.875rem" }}>
              — Neuroscientifique spécialisé en développement cognitif
            </p>
          </div>
        </div>
      </section>

      {/* TIPS */}
      <section id="conseils" style={{ padding: "100px 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "60px", alignItems: "start" }}>
          <div>
            <div className="section-tag" style={{ background: "rgba(0,245,255,0.1)", color: "var(--neon-cyan)", border: "1px solid rgba(0,245,255,0.3)" }}>
              Agir concrètement
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1, marginBottom: "1.5rem", marginTop: "8px" }}>
              6 CONSEILS<br /><span className="neon-text-purple">PRATIQUES</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.8, marginBottom: "2rem" }}>
              Des actions simples, testées et recommandées par des pédopsychiatres et des experts en addictologie numérique.
            </p>
            <button className="btn-solid" onClick={() => scrollTo("contact")}>
              Rejoindre la communauté
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {tips.map((tip, i) => (
              <div key={i} className="tip-card" style={{ borderLeftColor: tip.color }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "8px",
                    background: `${tip.color}18`, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    border: `1px solid ${tip.color}40`,
                  }}>
                    <Icon name={tip.icon} size={18} style={{ color: tip.color }} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: "700", fontSize: "1rem", marginBottom: "6px", color: tip.color }}>
                      {tip.title}
                    </h4>
                    <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                      {tip.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRESS BARS */}
      <section style={{ padding: "80px 2rem", background: "rgba(13,17,32,0.5)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              QUELS <span className="neon-text-pink">RÉSEAUX</span> SONT LES PLUS UTILISÉS ?
            </h2>
          </div>
          {[
            { name: "YouTube", pct: 94, color: "var(--neon-purple)" },
            { name: "TikTok", pct: 87, color: "var(--neon-cyan)" },
            { name: "Instagram", pct: 76, color: "var(--neon-pink)" },
            { name: "Snapchat", pct: 68, color: "var(--neon-yellow)" },
            { name: "WhatsApp / Messenger", pct: 55, color: "var(--neon-cyan)" },
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: "28px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontWeight: "600", fontSize: "0.95rem" }}>{item.name}</span>
                <span style={{ color: item.color, fontWeight: "700" }}>{item.pct}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{
                  width: `${item.pct}%`,
                  background: `linear-gradient(90deg, ${item.color}, ${item.color}88)`,
                  boxShadow: `0 0 10px ${item.color}60`,
                }} />
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", marginTop: "4px" }}>
                Chez les 13-17 ans (France, 2024)
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" style={{ padding: "100px 2rem", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at center, rgba(0,245,255,0.05) 0%, transparent 60%)",
        }} />
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div className="section-tag" style={{ background: "rgba(0,245,255,0.1)", color: "var(--neon-cyan)", border: "1px solid rgba(0,245,255,0.3)" }}>
            Ensemble
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.95, margin: "16px 0 24px" }}>
            AGISSONS<br /><span className="gradient-text">MAINTENANT</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            Parents, enseignants, soignants — rejoignez notre communauté pour partager des ressources, des témoignages et des solutions concrètes.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-solid">S'inscrire à la newsletter</button>
            <button className="btn-neon">Partager ce site</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid var(--dark-border)", padding: "40px 2rem",
        color: "rgba(255,255,255,0.3)", fontSize: "0.875rem",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", letterSpacing: "0.08em" }}>
            <span className="neon-text-cyan">CERVEAUX</span> <span style={{ color: "rgba(255,255,255,0.2)" }}>CONNECTÉS</span>
          </div>
          <p style={{ textAlign: "center" }}>
            Site éducatif • Sources : INSERM, OMS, Harvard Medical School, Fondation de France
          </p>
          <p>© 2024 — Tous droits réservés</p>
        </div>
      </footer>
    </div>
  );
}