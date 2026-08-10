import SportPage from "../SportPage";
import "./MotoGP.css";

export default function MotoGP() {
  return <SportPage sport="MotoGP" eyebrow="AISI • MOTOGP" image="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=85" overview="Feel the intensity of MotoGP—elite riders, fearless racing and engineering pushed to the edge of performance." stats={[["22", "Riders"], ["11", "Teams"], ["20", "Race weekends"], ["3", "Race classes"]]} features={[['Riders','Meet the stars of two-wheeled racing.'], ['Factories & Teams','Explore the machines and crews behind every lap.'], ['Grand Prix','Follow the calendar’s fastest circuits.']]} history="MotoGP has grown into motorcycle racing’s premier championship, combining daring riders with highly advanced machinery." india="India’s motorcycle culture gives MotoGP a natural audience eager to follow speed, innovation and international racing drama." />;
}
