import SportPage from "../SportPage";
import "./Archery.css";

export default function Archery() {
  return <SportPage sport="Archery" eyebrow="AISI • ARCHERY" image="https://images.unsplash.com/photo-1517893605933-44a4d9f4a7f5?auto=format&fit=crop&w=1600&q=85" overview="Explore Indian archery, where composure, accuracy and centuries of tradition meet on the international target line." stats={[["3", "Bow styles"], ["70m", "Olympic distance"], ["2", "National teams"], ["10", "Target rings"]]} features={[['Indian Archers','Meet the athletes aiming for international glory.'], ['Archery Formats','Explore recurve, compound and traditional disciplines.'], ['Major Events','Follow World Cups, Asian Games and championships.']]} history="India’s long connection with the bow has found a modern expression through world-class archers and a growing competitive system." india="Indian archery rewards quiet focus and repeatable precision—qualities that have produced regular international medal contenders." />;
}
