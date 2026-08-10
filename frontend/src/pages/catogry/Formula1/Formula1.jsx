import SportPage from "../SportPage";
import "./Formula1.css";

export default function Formula1() {
  return <SportPage sport="Formula 1" eyebrow="AISI • FORMULA 1" image="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1600&q=85" overview="Experience Formula 1 through the speed, strategy and engineering that make every Grand Prix a global spectacle." stats={[["20", "Grand Prix events"], ["10", "Teams"], ["24", "Drivers"], ["1", "World champion"]]} features={[['Drivers','Follow the racers competing at the limit.'], ['Constructors','Explore the teams and technology behind the grid.'], ['Grand Prix','Track the circuits, strategy and race weekends.']]} history="Formula 1 has evolved from post-war racing into a world championship defined by relentless innovation, iconic drivers and passionate fans." india="India’s Formula 1 audience connects with the sport’s precision and spectacle, including the lasting legacy of the Indian Grand Prix." />;
}
