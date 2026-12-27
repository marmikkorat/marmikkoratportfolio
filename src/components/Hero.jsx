import { profile } from "../data/portfolioData";

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-text">
        <h1>{profile.headline}</h1>
        <p className="lead">{profile.intro}</p>

        <div className="actions">
          <a className="button" href={`mailto:${profile.email}`}>Email me</a>
          <a className="button button-quiet" href={profile.resume} target="_blank" rel="noreferrer">
            Resume (PDF)
          </a>
        </div>
      </div>

      <img
        className="hero-photo"
        src={profile.photo}
        alt={profile.name}
        width="662"
        height="933"
        fetchPriority="high"
      />
    </section>
  );
}

export default Hero;
