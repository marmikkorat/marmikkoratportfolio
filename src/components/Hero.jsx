import { profile } from "../data/portfolioData";
import Notebook from "./Notebook";

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-text">
        <img
          className="hero-photo"
          src={profile.photo}
          alt={profile.name}
          width="662"
          height="933"
          fetchPriority="high"
        />
        <h1>{profile.headline}</h1>
        <p className="lead">{profile.intro}</p>

        <div className="actions">
          <a className="button" href="#projects">See projects</a>
          <a className="button button-quiet" href={profile.resume} target="_blank" rel="noreferrer">
            Resume (PDF)
          </a>
        </div>
      </div>

      <Notebook />
    </section>
  );
}

export default Hero;
