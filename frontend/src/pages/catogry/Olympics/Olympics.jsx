import SportPage from "../SportPage";
import "./Olympics.css";

export default function Olympics() {
  return <SportPage sport="Olympic Games" eyebrow="AISI • OLYMPIC GAMES" image="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1600&q=85" overview="Celebrate India’s Olympic journey, from trailblazing champions to the next generation of athletes." stats={[["41", "Olympic medals"], ["8", "Sports represented"], ["1,000+", "Athletes inspired"], ["1920", "India’s debut"]]} features={[['Indian Athletes','Meet the champions who have carried India’s colours onto the Olympic stage.'], ['Olympic Sports','Explore the disciplines where Indian athletes compete and excel.'], ['Medal Moments','Revisit performances that brought pride to a billion fans.']]} history="India first appeared at the Olympic Games in 1900 and has built a remarkable legacy through hockey, individual brilliance and growing excellence across many disciplines." india="India’s Olympic story is one of resilience and ambition, with athletes expanding the country’s medal horizon at every Games." />;
}
