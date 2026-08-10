import SportPage from "../SportPage";
import "./Athletics.css";

export default function Athletics() {
  return <SportPage sport="Athletics" eyebrow="AISI • ATHLETICS" image="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1600&q=85" overview="Follow Indian athletics across track, field and road—where record-breaking performances are reshaping global expectations." stats={[["2", "Olympic medals"], ["40+", "Events"], ["4", "Athletic disciplines"], ["1000s", "Competitors"]]} features={[['Indian Athletes','Meet the runners, jumpers and throwers leading the way.'], ['Track & Field','Explore the events that test speed, strength and endurance.'], ['Record Book','Celebrate national records and landmark performances.']]} history="Indian athletics has evolved rapidly through world-class performances in javelin, track, jumps and distance events." india="A new wave of Indian athletes is proving that consistent preparation can turn national promise into global achievement." />;
}
