import SportPage from "../SportPage";
import "./Badminton.css";

export default function Badminton() {
  return <SportPage sport="Badminton" eyebrow="AISI • BADMINTON" image="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1600&q=85" overview="Follow India’s fast-paced badminton story: elite shuttlers, iconic tournaments and an ever-growing grassroots movement." stats={[["10+", "World medals"], ["2", "Olympic medals"], ["5", "Major events"], ["1000s", "Young shuttlers"]]} features={[['Top Shuttlers','Discover India’s singles and doubles stars.'], ['Major Tournaments','Follow the BWF circuit, Super Series and championships.'], ['Training Centres','See how academies are developing India’s next champions.']]} history="From Prakash Padukone’s pathbreaking success to a new generation of global medal contenders, badminton has become one of India’s most exciting individual sports." india="Indian badminton combines fearless attacking play with disciplined preparation, making every major draw a stage for new possibilities." />;
}
