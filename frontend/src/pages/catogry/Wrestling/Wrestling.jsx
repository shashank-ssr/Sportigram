import SportPage from "../SportPage";
import "./Wrestling.css";

export default function Wrestling() {
  return <SportPage sport="Wrestling" eyebrow="AISI • WRESTLING" image="https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1600&q=85" overview="Explore India’s wrestling tradition, from akharas and local dangals to world championships and Olympic podiums." stats={[["7", "Olympic medals"], ["2", "Styles"], ["50+", "Weight categories"], ["100s", "Historic akharas"]]} features={[['Indian Wrestlers','Meet the athletes carrying a storied legacy.'], ['Major Events','Follow the World Championships, Asian Games and Olympics.'], ['Akhara Culture','Discover the training tradition behind India’s grapplers.']]} history="Wrestling is woven into India’s sporting culture, where traditional akharas have produced generations of internationally successful competitors." india="Discipline, strength and deep-rooted community support make Indian wrestling one of the country’s most recognisable sporting stories." />;
}
