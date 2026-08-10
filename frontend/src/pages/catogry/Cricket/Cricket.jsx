import SportPage from "../SportPage";
import "./Cricket.css";

export default function Cricket() {
  return (
    <SportPage
      sport="Cricket"
      eyebrow="AISI • CRICKET"
      image="https://cf-images.assettype.com/outlookindia/2025-03-09/ek4wx47i/India-win-Champions-Trophy-2025-ap-photo.jpg?w=800&auto=format%2Ccompress&fit=max&format=webp&dpr=1.0"
      overview="Follow teams, players, matches, rankings, leagues and everything happening in the world of Indian cricket."
      stats={[
        ["10+", "World medals"],
        ["2", "Olympic medals"],
        ["5", "Major events"],
        ["1000s", "Young shuttlers"],
      ]}
      features={[
        ["Top Teams", "Discover India’s premier cricket squads and national sides."],
        ["Major Tournaments", "Explore domestic and international competitions and fixtures."],
        ["Player Profiles", "See the stories, stats and careers shaping modern cricket."],
      ]}
      history="From regional beginnings to international domination, Indian cricket has built a powerful legacy of talent, passion and memorable achievements."
      india="Indian cricket blends fierce tradition, modern professionalism and world-class competition to remain one of the nation's most beloved sports."
    />
  );
}
