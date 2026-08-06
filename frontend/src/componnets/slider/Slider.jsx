import "./slider.css";
import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const items = [
  {
    title: "Teams",
    desc: "Explore complete squads, captains, coaches and rankings.",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200",
  },
  {
    title: "Achievements",
    desc: "World Cups, Olympic medals and historic victories.",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200",
  },
  {
    title: "Sports",
    desc: "Cricket, Football, Hockey, Tennis and 40+ sports.",
    image:
      "https://images.unsplash.com/photo-1508098682722-e99c643e7485?w=1200",
  },
  {
    title: "Academies",
    desc: "Best coaching centres and sports academies.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200",
  },
  {
    title: "History",
    desc: "Relive India's greatest sporting moments.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200",
  },
  {
    title: "Stadiums",
    desc: "Explore India's iconic sports venues.",
    image:
      "https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=1200",
  },
];

function Slider() {
  const left = () => {
    document
      .getElementById("exploreSlider")
      .scrollBy({
        left: -420,
        behavior: "smooth",
      });
  };

  const right = () => {
    document
      .getElementById("exploreSlider")
      .scrollBy({
        left: 420,
        behavior: "smooth",
      });
  };

  return (
    <section className="explore">

      <div className="explore-top">

        <h2>Explore Sportigram</h2>

        <div>

          <button onClick={left}>
            <FaChevronLeft />
          </button>

          <button onClick={right}>
            <FaChevronRight />
          </button>

        </div>

      </div>

      <div
        className="explore-slider"
        id="exploreSlider"
      >

        {items.map((item, index) => (

          <div
            className="explore-card"
            key={index}
          >

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="overlay">

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Slider;