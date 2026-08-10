import SportPage from "../SportPage";
import "./Basketball.css";

export default function Basketball() {
  return <SportPage sport="Basketball" eyebrow="AISI • BASKETBALL" image="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=85" overview="Step into Indian basketball—dynamic athletes, competitive leagues and a passionate community growing across the country." stats={[["3x3", "Global format"], ["2", "National leagues"], ["28", "States competing"], ["5", "Players per side"]]} features={[['National Teams','Meet India’s men’s and women’s basketball squads.'], ['Leagues & Events','Explore professional and college competition.'], ['Rising Talent','Discover players bringing pace and power to the court.']]} history="Basketball in India has grown from school courts to national championships and international 3x3 stages, creating new routes for talented athletes." india="Indian basketball is building a bold identity through athleticism, community courts and increasingly visible elite competition." />;
}
