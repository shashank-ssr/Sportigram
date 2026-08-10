import SportPage from "../SportPage";
import "./Football.css";

export default function Football() {
  return (
    <SportPage
      sport="Football"
      eyebrow="AISI • FOOTBALL"
      image="https://images.indianexpress.com/2023/07/Indian-football-team.jpg?w=1024"
      overview="Explore teams, players, leagues, matches, rankings, achievements and everything about football."
      stats={[
        ["30+", "National teams"],
        ["4", "Major leagues"],
        ["10", "Championship rounds"],
        ["100s", "Clubs"]
      ]}
      features={[
        ["Top Clubs", "Learn about India’s proudest football clubs and their stories."],
        ["League Systems", "See how national leagues and tournaments come together."],
        ["Player Pathways", "Discover talent routes from academy to professional level."],
      ]}
      history="Football in India has grown from grassroots passion to national competition, building new pathways for players and fans across the country."
      india="Indian football combines emerging talent, spirited fandom and growing infrastructure to make every season more exciting." 
    />
  );
}
