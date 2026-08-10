import SportPage from "../SportPage";
import "./Hockey.css";

export default function Hockey() {
  return <SportPage sport="Hockey" eyebrow="AISI • HOCKEY" image="https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=1600&q=85" overview="Explore the sport that gave India its earliest global sporting identity and continues to inspire a new generation." stats={[["8", "Olympic golds"], ["2", "World Cup medals"], ["2", "National teams"], ["1928", "First Olympic gold"]]} features={[['Indian Teams','Follow the men’s and women’s squads in action.'], ['Major Competitions','Track World Cups, Asian Games and the FIH Pro League.'], ['Hockey Legends','Celebrate the players who shaped the game.']]} history="India’s hockey legacy includes a historic run of Olympic success and a modern revival powered by skilful, determined teams." india="With proud tradition and ambitious youth programmes, Indian hockey remains a compelling blend of heritage and forward momentum." />;
}
