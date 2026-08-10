import SportPage from "../SportPage";
import "./Boxing.css";

export default function Boxing() {
  return <SportPage sport="Boxing" eyebrow="AISI • BOXING" image="https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1600&q=85" overview="Enter the world of Indian boxing—courageous fighters, major championships and a tradition of punching above its weight." stats={[["3", "Olympic medals"], ["20+", "World medals"], ["13", "Weight classes"], ["2", "National teams"]]} features={[['Indian Boxers','Discover the fighters making their mark.'], ['Championships','Follow Olympic, World and Asian competition.'], ['Training Pathways','Explore the camps and programmes building champions.']]} history="Indian boxing’s rise has been powered by determined athletes who turned regional promise into medals on the world stage." india="Every Indian boxer brings a distinctive mix of grit, speed and tactical intelligence to the ring." />;
}
