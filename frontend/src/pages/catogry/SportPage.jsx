import "./SportPage.css";

export default function SportPage({
  sport,
  eyebrow,
  image,
  overview,
  stats = [],
  features = [],
  history,
  india,
}) {
  return (
    <main className="public-sport-page" id="top">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="public-sport-hero">
        <img
          src={image}
          alt={`${sport} in action`}
        />

        <div className="public-sport-hero__shade" />

        <div className="public-sport-hero__content">
          <span>{eyebrow}</span>

          <h1>{sport} in India</h1>

          <p>
            {overview ||
              `Explore everything about ${sport} in India.`}
          </p>
        </div>
      </section>

      {/* =====================================================
          OVERVIEW
      ===================================================== */}

      <section className="public-sport-overview">

        <div className="public-sport-heading">
          <span>OVERVIEW</span>

          <h2>About {sport}</h2>

          <p>
            {overview ||
              `Learn about ${sport}, its history, governing bodies and development in India.`}
          </p>
        </div>

        <aside>

          {features.map((feature, index) => {
            /*
              Supports:
              {
                label: "Governing Body",
                value: "BCCI"
              }

              Also supports the old:
              ["Governing Body", "BCCI"]
            */

            const label = Array.isArray(feature)
              ? feature[0]
              : feature?.label;

            const value = Array.isArray(feature)
              ? feature[1]
              : feature?.value;

            return (
              <div key={label || index}>
                <b>{label}</b>

                <span>
                  {value || "Information will appear here"}
                </span>
              </div>
            );
          })}

        </aside>

      </section>

      {/* =====================================================
          AT A GLANCE
      ===================================================== */}

      <section className="public-sport-section public-sport-section--soft">

        <div className="public-sport-heading">
          <span>AT A GLANCE</span>

          <h2>{sport} by the numbers</h2>
        </div>

        <div className="public-sport-stats">

          {stats.map((stat, index) => {
            const number = Array.isArray(stat)
              ? stat[0]
              : stat?.number;

            const label = Array.isArray(stat)
              ? stat[1]
              : stat?.label;

            return (
              <article key={label || index}>
                <strong>{number}</strong>

                <span>{label}</span>
              </article>
            );
          })}

        </div>

      </section>

      {/* =====================================================
          EXPLORE
      ===================================================== */}

      <section className="public-sport-section">

        <div className="public-sport-heading">

          <span>EXPLORE</span>

          <h2>Inside {sport}</h2>

          <p>
            Dedicated sections are ready to display
            information added through All Sports India
            administration.
          </p>

        </div>

        <div className="public-sport-cards">

          {features.map((feature, index) => {

            const title = Array.isArray(feature)
              ? feature[0]
              : feature?.label;

            const description = Array.isArray(feature)
              ? feature[1]
              : feature?.value;

            return (
              <article key={title || index}>

                <div className="public-sport-card__mark">
                  {(title || "?").charAt(0)}
                </div>

                <h3>{title}</h3>

                <p>
                  {description ||
                    "Information will appear here."}
                </p>

              </article>
            );
          })}

        </div>

      </section>

      {/* =====================================================
          HISTORY
      ===================================================== */}

      <section className="public-sport-section public-sport-section--soft">

        <div className="public-sport-history">

          <div>

            <span>HISTORY</span>

            <h2>The story of {sport}</h2>

            <p>
              {history ||
                `Explore the history and evolution of ${sport}.`}
            </p>

          </div>

          <div className="public-sport-timeline">

            <p>
              <b>Foundation</b>

              <span>
                Roots, traditions and the early competitive era.
              </span>
            </p>

            <p>
              <b>Growth</b>

              <span>
                New generations, professional stages and
                wider participation.
              </span>
            </p>

            <p>
              <b>Today</b>

              <span>
                Indian talent competing confidently on the
                global stage.
              </span>
            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          INDIA SPOTLIGHT
      ===================================================== */}

      <section
        id="india"
        className="public-sport-india"
      >

        <span>INDIA SPOTLIGHT</span>

        <h2>India in {sport}</h2>

        <p>
          {india ||
            `Indian athletes and teams have played an important role in the growth of ${sport}.`}
        </p>

      </section>

    </main>
  );
}