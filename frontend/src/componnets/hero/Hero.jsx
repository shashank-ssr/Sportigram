import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="tag">
          🇮🇳 India's Biggest Sports Platform
        </span>

        <h1>
          Discover Every
          <span> Sport.</span>
        </h1>

        <p>
          Explore Indian Sports like never before.
          Learn about Teams, Players, Coaches,
          History, Records, Academies, Trophies,
          Rankings and much more.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Explore Sports
          </button>

          <button className="secondary-btn">
            Live Matches
          </button>

        </div>

        <div className="hero-stats">

          <div>
            <h2>40+</h2>
            <span>Sports</span>
          </div>

          <div>
            <h2>500+</h2>
            <span>Players</span>
          </div>

          <div>
            <h2>100+</h2>
            <span>Teams</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;