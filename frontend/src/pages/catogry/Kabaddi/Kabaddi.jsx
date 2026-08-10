import SportPage from "../SportPage";
import "./Kabaddi.css";

export default function Kabaddi() {
  return <SportPage sport="Kabaddi" eyebrow="AISI • KABADDI" image="https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=1600&q=85" overview="Discover kabaddi, India’s home-grown sport of strength, speed and smart raids—now watched by fans across the world." stats={[["7", "Players per side"], ["2", "Halves"], ["12", "Pro League teams"], ["1", "Raid at a time"]]} features={[['Indian Players','Meet the raiders and defenders who electrify the mat.'], ['Teams & Leagues','Explore the Pro Kabaddi League and national competition.'], ['Major Tournaments','Follow international kabaddi and championship action.']]} history="Kabaddi has travelled from local grounds to televised arenas while keeping the strategic heart and community spirit of the traditional game." india="India remains kabaddi’s heartbeat, producing standout athletes and an audience that understands every breathless raid." />;
}
